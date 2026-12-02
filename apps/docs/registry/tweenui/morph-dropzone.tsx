'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ClipboardEvent,
  type ComponentPropsWithoutRef,
  type DragEvent,
} from 'react';
import { useGSAP } from '@gsap/react';
import NumberFlow from '@number-flow/react';
import gsap from 'gsap';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { cn } from '@/lib/utils';

gsap.registerPlugin(useGSAP, MorphSVGPlugin);

export type DropzoneStatus = 'uploading' | 'done' | 'error';

export interface DropzoneItem {
  id: string;
  name: string;
  size: number;
  type?: string;
  status: DropzoneStatus;
  progress?: number;
  error?: string;
  retryable?: boolean;
  file?: File;
  preview?: string;
}

export interface DropzoneUploadContext {
  onProgress: (percent: number) => void;
  signal: AbortSignal;
}

export type DropzoneUpload = (item: DropzoneItem, context: DropzoneUploadContext) => Promise<void>;

export interface MorphDropzoneProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onDrop'> {
  label?: string;
  dropLabel?: string;
  description?: string;
  note?: string;
  browseLabel?: string;
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  maxSize?: number;
  defaultItems?: readonly DropzoneItem[];
  onUpload?: DropzoneUpload;
  onItemsChange?: (items: DropzoneItem[]) => void;
}

const UNITS = ['B', 'KB', 'MB', 'GB'] as const;

const UPLOAD_ICON = {
  body: 'M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3',
  stem: 'M12 4v11',
  head: 'M7.5 8.5 12 4l4.5 4.5',
} as const;

const DROP_ICON = {
  body: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5v5h5',
  stem: 'M12 11.5v6',
  head: 'M9 14.5h3h3',
} as const;

const ICON_PARTS = ['body', 'stem', 'head'] as const;

export const formatFileSize = (bytes: number) => {
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < UNITS.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${unit === 0 ? value : value.toFixed(1)} ${UNITS[unit]}`;
};

const extensionOf = (name: string) => {
  const dot = name.lastIndexOf('.');
  return dot > 0 ? name.slice(dot + 1, dot + 5).toUpperCase() : 'FILE';
};

const matchesAccept = (file: File, accept?: string) => {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept
    .split(',')
    .map((token) => token.trim().toLowerCase())
    .filter(Boolean)
    .some((token) => {
      if (token.startsWith('.')) return name.endsWith(token);
      if (token.endsWith('/*')) return type.startsWith(token.slice(0, -1));
      return type === token;
    });
};

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const StatusText = ({ item }: { item: DropzoneItem }) => {
  if (item.status === 'done') return 'Uploaded';
  if (item.status === 'error') return item.error ?? 'Upload failed';
  return (
    <NumberFlow
      value={Math.round(item.progress ?? 0)}
      suffix="%"
      transformTiming={{ duration: 400, easing: 'ease-out' }}
      spinTiming={{ duration: 400, easing: 'ease-out' }}
    />
  );
};

const FileGlyph = ({ name }: { name: string }) => (
  <span className="relative grid size-full place-items-center">
    <svg
      viewBox="0 0 24 24"
      className="size-6 opacity-40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5" />
    </svg>
    <span className="absolute bottom-1 rounded-sm bg-(--dropzone-accent) px-1 text-[0.5rem] leading-3 font-semibold tracking-wide text-(--dropzone-on-accent)">
      {extensionOf(name)}
    </span>
  </span>
);

const MorphDropzone = ({
  label = 'Add files',
  dropLabel = 'Release to upload',
  description = 'Drag files here, paste them, or',
  note,
  browseLabel = 'browse',
  accept,
  multiple = true,
  maxFiles = 6,
  maxSize,
  defaultItems = [],
  onUpload,
  onItemsChange,
  className,
  ...props
}: MorphDropzoneProps) => {
  const id = useId();
  const labelId = `${id}-label`;
  const descriptionId = `${id}-description`;

  const rootRef = useRef<HTMLDivElement>(null);
  const zoneRef = useRef<HTMLDivElement>(null);
  const edgeRef = useRef<SVGRectElement>(null);
  const partRefs = useRef<Partial<Record<(typeof ICON_PARTS)[number], SVGPathElement | null>>>({});
  const inputRef = useRef<HTMLInputElement>(null);
  const pickerClosedAt = useRef(Number.NEGATIVE_INFINITY);
  const initialIds = useRef(new Set(defaultItems.map((item) => item.id)));
  const browseRef = useRef<HTMLButtonElement>(null);
  const rowRefs = useRef(new Map<string, HTMLLIElement>());
  const progressRefs = useRef(new Map<string, HTMLProgressElement>());
  const controllers = useRef(new Map<string, AbortController>());
  const objectUrls = useRef(new Map<string, string>());
  const seen = useRef(new Set(defaultItems.map((item) => item.id)));
  const removing = useRef(new Set<string>());
  const counter = useRef(0);
  const marchTween = useRef<gsap.core.Tween | null>(null);

  const [items, setItems] = useState<DropzoneItem[]>(() => [...defaultItems]);
  const [dragging, setDragging] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const itemsRef = useRef(items);
  itemsRef.current = items;

  const commit = (update: (current: DropzoneItem[]) => DropzoneItem[]) => {
    setItems((current) => {
      const next = update(current);
      onItemsChange?.(next);
      return next;
    });
  };

  const patch = (itemId: string, changes: Partial<DropzoneItem>) =>
    commit((current) =>
      current.map((item) => (item.id === itemId ? { ...item, ...changes } : item))
    );

  const startUpload = (item: DropzoneItem) => {
    if (!onUpload) {
      patch(item.id, { status: 'done', progress: 100 });
      return;
    }
    const controller = new AbortController();
    controllers.current.set(item.id, controller);
    patch(item.id, { status: 'uploading', progress: 0, error: undefined });
    onUpload(item, {
      signal: controller.signal,
      onProgress: (percent) => {
        if (!controller.signal.aborted)
          patch(item.id, { progress: Math.min(100, Math.max(0, percent)) });
      },
    })
      .then(() => {
        if (controller.signal.aborted) return;
        patch(item.id, { status: 'done', progress: 100 });
        setAnnouncement(`${item.name} uploaded`);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        const reason = error instanceof Error ? error.message : 'Upload failed';
        patch(item.id, { status: 'error', error: reason, retryable: true });
        setAnnouncement(`${item.name} failed: ${reason}`);
      })
      .finally(() => {
        if (controllers.current.get(item.id) === controller) controllers.current.delete(item.id);
      });
  };

  const addFiles = (files: readonly File[]) => {
    if (files.length === 0) return;
    const room = Math.max(0, maxFiles - itemsRef.current.length);
    const picked = (multiple ? files : files.slice(0, 1)).slice(0, room);
    if (picked.length === 0) {
      setAnnouncement(`You can add up to ${maxFiles} files`);
      return;
    }

    const created = picked.map((file): DropzoneItem => {
      counter.current += 1;
      const itemId = `${id}-${counter.current}`;
      const base = { id: itemId, name: file.name, size: file.size, type: file.type, file };
      if (!matchesAccept(file, accept))
        return { ...base, status: 'error', error: 'File type not allowed' };
      if (maxSize !== undefined && file.size > maxSize)
        return { ...base, status: 'error', error: `Larger than ${formatFileSize(maxSize)}` };
      if (!file.type.startsWith('image/')) return { ...base, status: 'uploading', progress: 0 };
      const preview = URL.createObjectURL(file);
      objectUrls.current.set(itemId, preview);
      return { ...base, status: 'uploading', progress: 0, preview };
    });

    commit((current) => [...current, ...created]);
    created.filter((item) => item.status === 'uploading').forEach(startUpload);

    const skipped = files.length - picked.length;
    const added = `${created.length} ${created.length === 1 ? 'file' : 'files'} added`;
    setAnnouncement(skipped > 0 ? `${added}, ${skipped} over the limit of ${maxFiles}` : added);
  };

  const removeItem = (item: DropzoneItem) => {
    if (removing.current.has(item.id)) return;
    removing.current.add(item.id);
    controllers.current.get(item.id)?.abort();
    controllers.current.delete(item.id);

    const list = itemsRef.current.filter((entry) => !removing.current.has(entry.id));
    const index = itemsRef.current.findIndex((entry) => entry.id === item.id);
    const neighbour = list[Math.min(index, list.length - 1)];

    const finish = () => {
      const url = objectUrls.current.get(item.id);
      if (url) URL.revokeObjectURL(url);
      objectUrls.current.delete(item.id);
      removing.current.delete(item.id);
      seen.current.delete(item.id);
      commit((current) => current.filter((entry) => entry.id !== item.id));
      setAnnouncement(`${item.name} removed`);
      const target = neighbour
        ? rowRefs.current.get(neighbour.id)?.querySelector<HTMLButtonElement>('[data-remove]')
        : browseRef.current;
      target?.focus();
    };

    const row = rowRefs.current.get(item.id);
    if (!row || prefersReducedMotion()) {
      finish();
      return;
    }
    gsap.to(row, {
      height: 0,
      opacity: 0,
      duration: 0.35,
      ease: 'power3.inOut',
      onComplete: finish,
    });
  };

  useEffect(() => {
    const urls = objectUrls.current;
    const running = controllers.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      running.forEach((controller) => controller.abort());
    };
  }, []);

  useGSAP(
    () => {
      const zone = zoneRef.current;
      const edge = edgeRef.current;
      if (!zone || !edge) return;
      const fit = () => {
        edge.setAttribute('width', String(Math.max(0, zone.clientWidth - 2)));
        edge.setAttribute('height', String(Math.max(0, zone.clientHeight - 2)));
      };
      fit();
      const observer = new ResizeObserver(fit);
      observer.observe(zone);
      return () => observer.disconnect();
    },
    { scope: rootRef }
  );

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      marchTween.current?.kill();
      marchTween.current = null;
      if (dragging && !reduce) {
        marchTween.current = gsap.fromTo(
          edgeRef.current,
          { attr: { 'stroke-dashoffset': 0 } },
          { attr: { 'stroke-dashoffset': -14 }, duration: 0.5, ease: 'none', repeat: -1 }
        );
      }
      const shape = dragging ? DROP_ICON : UPLOAD_ICON;
      ICON_PARTS.forEach((part) => {
        const path = partRefs.current[part];
        if (!path) return;
        if (reduce) {
          gsap.killTweensOf(path);
          path.setAttribute('d', shape[part]);
          return;
        }
        gsap.to(path, {
          morphSVG: { shape: shape[part], shapeIndex: 'auto' },
          duration: 0.5,
          ease: 'power3.inOut',
          overwrite: true,
        });
      });
    },
    { scope: rootRef, dependencies: [dragging] }
  );

  const idsKey = items.map((item) => item.id).join('|');

  useGSAP(
    () => {
      const fresh = itemsRef.current.filter((item) => !seen.current.has(item.id));
      fresh.forEach((item) => seen.current.add(item.id));
      if (fresh.length === 0 || prefersReducedMotion()) return;
      fresh.forEach((item, index) => {
        const row = rowRefs.current.get(item.id);
        if (!row) return;
        const delay = Math.min(index, 7) * 0.05;
        gsap.from(row, {
          height: 0,
          opacity: 0,
          duration: 0.45,
          delay,
          ease: 'power3.out',
          clearProps: 'height,opacity',
        });
        gsap.from(row.firstElementChild, {
          y: -10,
          duration: 0.45,
          delay,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      });
    },
    { scope: rootRef, dependencies: [idsKey] }
  );

  const finishRow = (
    row: HTMLElement,
    wrap: HTMLElement | null,
    bar: HTMLProgressElement | undefined
  ) => {
    const badge = row.querySelector('[data-badge]');
    const text = row.querySelector('[data-status-text]');
    const check = row.querySelector('[data-check]');
    gsap.set(badge, { scale: 0, opacity: 0 });
    gsap.set(text, { opacity: 0, y: 6 });
    gsap.set(check, { attr: { 'stroke-dashoffset': 1 } });
    const timeline = gsap.timeline();
    if (wrap && bar) {
      timeline
        .to(bar, { attr: { value: 100 }, duration: 0.3, ease: 'power2.out', overwrite: true })
        .to(wrap, {
          height: 0,
          paddingTop: 0,
          opacity: 0,
          duration: 0.4,
          ease: 'power3.inOut',
          onComplete: () => {
            wrap.dataset.settled = 'true';
          },
        });
    }
    const start = wrap && bar ? '<0.1' : 0;
    timeline
      .to(badge, { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.6)' }, start)
      .to(text, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }, '<')
      .to(check, { attr: { 'stroke-dashoffset': 0 }, duration: 0.35, ease: 'power2.out' }, '<0.15');
  };

  const progressKey = items
    .map((item) => `${item.id}:${item.status}:${item.progress ?? 0}`)
    .join('|');

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      itemsRef.current.forEach((item) => {
        const bar = progressRefs.current.get(item.id);
        if (bar && item.status === 'uploading') {
          gsap.to(bar, {
            attr: { value: item.progress ?? 0 },
            duration: reduce ? 0 : 0.4,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }
        const row = rowRefs.current.get(item.id);
        if (!row) return;
        if (item.status === 'done' && row.dataset.finished !== 'true') {
          row.dataset.finished = 'true';
          const wrap = row.querySelector<HTMLElement>('[data-bar]');
          if (reduce || initialIds.current.has(item.id)) {
            if (wrap) wrap.dataset.settled = 'true';
          } else {
            finishRow(row, wrap, bar);
          }
        }
        if (item.status !== 'done') delete row.dataset.finished;
        if (reduce) return;
        const card = row.firstElementChild;
        if (
          item.status === 'error' &&
          card instanceof HTMLElement &&
          card.dataset.shaken !== 'true'
        ) {
          card.dataset.shaken = 'true';
          gsap.fromTo(
            card,
            { x: 0 },
            { keyframes: { x: [-5, 5, -3, 3, 0] }, duration: 0.4, ease: 'power1.inOut' }
          );
        }
        if (item.status !== 'error' && card instanceof HTMLElement) delete card.dataset.shaken;
      });
    },
    { scope: rootRef, dependencies: [progressKey] }
  );

  const isFileDrag = (event: DragEvent) => event.dataTransfer.types.includes('Files');

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    if (!isFileDrag(event)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
    if (!dragging) setDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    const next = event.relatedTarget;
    if (next instanceof Node && event.currentTarget.contains(next)) return;
    setDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    if (!isFileDrag(event)) return;
    event.preventDefault();
    setDragging(false);
    addFiles(Array.from(event.dataTransfer.files));
  };

  const openPicker = () => {
    if (performance.now() - pickerClosedAt.current < 600) return;
    window.addEventListener(
      'focus',
      () => {
        pickerClosedAt.current = performance.now();
      },
      { once: true }
    );
    inputRef.current?.click();
  };

  const handlePaste = (event: ClipboardEvent<HTMLDivElement>) => {
    const files = Array.from(event.clipboardData.files);
    if (files.length === 0) return;
    event.preventDefault();
    addFiles(files);
  };

  return (
    <div
      ref={rootRef}
      data-morph-dropzone
      onPaste={handlePaste}
      className={cn(
        'w-full max-w-xl [--dropzone-accent:#045f64] [--dropzone-on-accent:#ffffff] dark:[--dropzone-accent:#c6f56f] dark:[--dropzone-on-accent:#12161f]',
        className
      )}
      {...props}
    >
      <div
        ref={zoneRef}
        role="group"
        aria-labelledby={labelId}
        aria-describedby={descriptionId}
        data-dragging={dragging || undefined}
        onDragEnter={handleDragOver}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className="group relative flex min-h-60 flex-col items-center justify-center rounded-2xl px-6 py-10 text-center transition-colors duration-300 data-dragging:bg-(--dropzone-accent)/6 motion-reduce:transition-none"
      >
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
          <rect
            ref={edgeRef}
            x="1"
            y="1"
            rx="15"
            fill="none"
            strokeWidth="1.5"
            strokeDasharray="8 6"
            className="stroke-current/25 transition-[stroke] duration-300 group-data-dragging:stroke-(--dropzone-accent) motion-reduce:transition-none"
          />
        </svg>

        <span
          aria-hidden="true"
          className="grid size-14 place-items-center rounded-2xl bg-current/5 text-current/70 transition-colors duration-300 group-data-dragging:bg-(--dropzone-accent) group-data-dragging:text-(--dropzone-on-accent) motion-reduce:transition-none"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-6 overflow-visible"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {ICON_PARTS.map((part) => (
              <path
                key={part}
                ref={(node) => {
                  partRefs.current[part] = node;
                }}
                d={UPLOAD_ICON[part]}
              />
            ))}
          </svg>
        </span>

        <p id={labelId} className="mt-4 text-sm font-medium">
          {dragging ? dropLabel : label}
        </p>
        <p id={descriptionId} className="mt-1 text-sm text-current/60">
          {description}{' '}
          <button
            ref={browseRef}
            type="button"
            onClick={openPicker}
            className="cursor-pointer font-medium text-(--dropzone-accent) underline-offset-4 after:absolute after:inset-0 after:rounded-2xl hover:underline focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-(--dropzone-accent)"
          >
            {browseLabel}
          </button>
        </p>
        {note && <p className="mt-3 text-xs text-current/50">{note}</p>}

        <input
          ref={inputRef}
          type="file"
          hidden
          accept={accept}
          multiple={multiple}
          onChange={(event) => {
            pickerClosedAt.current = performance.now();
            addFiles(Array.from(event.target.files ?? []));
            event.target.value = '';
          }}
        />
      </div>

      <p role="status" className="sr-only">
        {announcement}
      </p>

      {items.length > 0 && (
        <ul aria-label="Files" className="mt-3">
          {items.map((item) => (
            <li
              key={item.id}
              ref={(node) => {
                if (node) rowRefs.current.set(item.id, node);
                else rowRefs.current.delete(item.id);
              }}
              data-status={item.status}
              className="group/row overflow-hidden"
            >
              <div className="pb-2">
                <div className="flex items-center gap-3 rounded-xl border border-current/10 p-2 transition-colors duration-300 group-data-[status=error]/row:border-[#e5484d]/40 motion-reduce:transition-none">
                  <span className="size-10 shrink-0 overflow-hidden rounded-lg bg-current/5">
                    {item.preview ? (
                      <img src={item.preview} alt="" className="size-full object-cover" />
                    ) : (
                      <FileGlyph name={item.name} />
                    )}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium" title={item.name}>
                      {item.name}
                    </p>
                    <p className="mt-0.5 flex gap-1.5 text-xs text-current/55">
                      <span>{formatFileSize(item.size)}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        data-status-text
                        className="inline-block truncate tabular-nums group-data-[status=error]/row:text-[#e5484d]"
                      >
                        <StatusText item={item} />
                      </span>
                    </p>
                    {(item.status === 'uploading' ||
                      (item.status === 'done' &&
                        !initialIds.current.has(item.id) &&
                        !!onUpload)) && (
                      <div
                        data-bar
                        aria-hidden={item.status === 'done' || undefined}
                        className="overflow-hidden pt-1.5 data-settled:hidden"
                      >
                        <progress
                          ref={(node) => {
                            if (node) progressRefs.current.set(item.id, node);
                            else progressRefs.current.delete(item.id);
                          }}
                          max={100}
                          value={0}
                          aria-label={`Uploading ${item.name}`}
                          className="block h-1 w-full appearance-none overflow-clip rounded-full border-0 bg-current/10 [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-(--dropzone-accent) [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-(--dropzone-accent)"
                        />
                      </div>
                    )}
                  </div>

                  {item.status === 'done' && (
                    <span
                      data-badge
                      aria-hidden="true"
                      className="grid size-5 shrink-0 place-items-center rounded-full bg-(--dropzone-accent)"
                    >
                      <svg viewBox="0 0 16 16" className="size-3" fill="none">
                        <path
                          data-check
                          d="M3.5 8.5l3 3 6-7"
                          pathLength={1}
                          strokeDasharray="1"
                          stroke="var(--dropzone-on-accent)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  )}

                  {item.status === 'error' && item.retryable && (
                    <button
                      type="button"
                      onClick={() => startUpload(item)}
                      aria-label={`Retry ${item.name}`}
                      className="shrink-0 cursor-pointer rounded-lg px-2 py-1 text-xs font-medium text-(--dropzone-accent) hover:bg-current/5 focus-visible:outline-2 focus-visible:outline-(--dropzone-accent)"
                    >
                      Retry
                    </button>
                  )}

                  <button
                    type="button"
                    data-remove
                    onClick={() => removeItem(item)}
                    onKeyDown={(event) => {
                      if (event.key === 'Delete' || event.key === 'Backspace') removeItem(item);
                    }}
                    aria-label={`Remove ${item.name}`}
                    className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-lg opacity-50 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-(--dropzone-accent)"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="size-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MorphDropzone;
