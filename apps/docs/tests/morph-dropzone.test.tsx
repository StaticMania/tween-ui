import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import MorphDropzone, { formatFileSize } from '@/registry/tweenui/morph-dropzone';

vi.mock('@number-flow/react', () => ({
  default: ({ value, suffix }: { value: number; suffix?: string }) => (
    <span>
      {value}
      {suffix}
    </span>
  ),
}));

const setReducedMotion = (reduce: boolean) => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query.includes('reduce') ? reduce : false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })) as unknown as typeof window.matchMedia;
};

const pick = (container: HTMLElement, files: File[]) => {
  const input = container.querySelector('input[type="file"]');
  if (!input) throw new Error('missing input');
  fireEvent.change(input, { target: { files } });
};

const file = (name: string, size: number, type: string) =>
  new File([new Uint8Array(size)], name, { type });

describe('Morph Dropzone', () => {
  beforeEach(() => setReducedMotion(true));

  it('formats file sizes', () => {
    expect(formatFileSize(512)).toBe('512 B');
    expect(formatFileSize(2_516_582)).toBe('2.4 MB');
  });

  it('renders a labelled drop area with a browse button', () => {
    render(<MorphDropzone />);
    expect(screen.getByRole('group', { name: 'Add files' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'browse' })).toBeInTheDocument();
  });

  it('ignores the stray click of a double-click that closed the picker', () => {
    const { container } = render(<MorphDropzone />);
    const input = container.querySelector('input[type="file"]');
    if (!(input instanceof HTMLInputElement)) throw new Error('missing input');
    const open = vi.spyOn(input, 'click').mockImplementation(() => {});
    const browse = screen.getByRole('button', { name: 'browse' });
    fireEvent.click(browse);
    expect(open).toHaveBeenCalledTimes(1);
    pick(container, [file('a.pdf', 1, 'application/pdf')]);
    fireEvent.click(browse);
    expect(open).toHaveBeenCalledTimes(1);
  });

  it('marks files as uploaded without an upload handler', () => {
    const { container } = render(<MorphDropzone />);
    pick(container, [file('notes.pdf', 10, 'application/pdf')]);
    expect(screen.getByText('notes.pdf')).toBeInTheDocument();
    expect(screen.getByText('Uploaded')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('1 file added');
  });

  it('rejects files over the size limit and of the wrong type', () => {
    const { container } = render(<MorphDropzone accept=".pdf" maxSize={100} />);
    pick(container, [file('big.pdf', 200, 'application/pdf'), file('photo.txt', 10, 'text/plain')]);
    expect(screen.getByText('Larger than 100 B')).toBeInTheDocument();
    expect(screen.getByText('File type not allowed')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Retry/ })).toBeNull();
  });

  it('reports progress, then failure with a retry', async () => {
    let report: (percent: number) => void = () => {};
    let fail: (error: Error) => void = () => {};
    const onUpload = vi.fn(
      (_item, { onProgress }: { onProgress: (percent: number) => void }) =>
        new Promise<void>((_resolve, reject) => {
          report = onProgress;
          fail = reject;
        })
    );
    const { container } = render(<MorphDropzone onUpload={onUpload} />);
    pick(container, [file('clip.mov', 10, 'video/quicktime')]);
    expect(screen.getByRole('progressbar', { name: 'Uploading clip.mov' })).toBeInTheDocument();
    act(() => report(40));
    expect(screen.getByText('40%')).toBeInTheDocument();
    await act(async () => fail(new Error('Connection lost')));
    expect(screen.getByText('Connection lost')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Retry clip.mov' }));
    expect(onUpload).toHaveBeenCalledTimes(2);
  });

  it('removes a row, aborts its upload and moves focus', () => {
    let signal: AbortSignal | undefined;
    const onUpload = vi.fn((_item, context: { signal: AbortSignal }) => {
      signal = context.signal;
      return new Promise<void>(() => {});
    });
    const { container } = render(<MorphDropzone onUpload={onUpload} />);
    pick(container, [file('a.pdf', 10, 'application/pdf')]);
    fireEvent.click(screen.getByRole('button', { name: 'Remove a.pdf' }));
    expect(screen.queryByText('a.pdf')).toBeNull();
    expect(signal?.aborted).toBe(true);
    expect(screen.getByRole('button', { name: 'browse' })).toHaveFocus();
  });

  it('caps the number of files', () => {
    const { container } = render(<MorphDropzone maxFiles={1} />);
    pick(container, [file('a.pdf', 1, 'application/pdf'), file('b.pdf', 1, 'application/pdf')]);
    expect(screen.getByText('a.pdf')).toBeInTheDocument();
    expect(screen.queryByText('b.pdf')).toBeNull();
    expect(screen.getByRole('status')).toHaveTextContent('1 over the limit of 1');
  });
});
