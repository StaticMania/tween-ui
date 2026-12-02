import type { ComponentPropsWithRef, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface RelayArrowButtonProps extends ComponentPropsWithRef<'button'> {
  children: ReactNode;
}

const Arrow = () => {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="square"
      aria-hidden="true"
      className="size-3.5"
    >
      <path d="M2 10h14.5M11 4l6 6-6 6" />
    </svg>
  );
};

const relay =
  'absolute inset-0 grid place-items-center translate-x-0 transition-[translate] duration-[675ms] ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none';

const RelayArrowButton = ({
  children,
  className,
  type = 'button',
  ...props
}: RelayArrowButtonProps) => {
  return (
    <button
      type={type}
      className={cn(
        'group inline-flex h-13 scale-100 cursor-pointer items-stretch rounded-full text-[#35221a] transition-[scale] duration-250 ease-[cubic-bezier(0.55,0.085,0.68,0.53)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[CanvasText] active:scale-[0.98] active:ease-[cubic-bezier(0.25,0.46,0.45,0.94)] disabled:pointer-events-none disabled:opacity-50',
        className
      )}
      {...props}
    >
      <span className="flex items-center rounded-full bg-[#e3c1ad] px-6 text-[15px] leading-none font-medium whitespace-nowrap">
        {children}
      </span>
      <span className="relative w-15.5 flex-none overflow-hidden rounded-full bg-[#35221a] text-[#fcf3ed]">
        <span
          className={cn(
            relay,
            'group-hover:translate-x-[calc(100%+12px)] group-focus-visible:translate-x-[calc(100%+12px)] motion-reduce:group-hover:translate-x-0 motion-reduce:group-focus-visible:translate-x-0'
          )}
        >
          <Arrow />
        </span>
        <span
          className={cn(
            relay,
            '-translate-x-[calc(100%+12px)] group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:hidden'
          )}
        >
          <Arrow />
        </span>
      </span>
    </button>
  );
};

export default RelayArrowButton;
