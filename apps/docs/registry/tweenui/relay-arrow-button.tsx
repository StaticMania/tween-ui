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
        'group relative isolate inline-flex h-13 scale-100 cursor-pointer items-stretch rounded-full text-[#045f64] transition-[scale] duration-250 ease-[cubic-bezier(0.55,0.085,0.68,0.53)] focus-visible:ring-2 focus-visible:ring-[#045f64] focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.98] active:ease-[cubic-bezier(0.25,0.46,0.45,0.94)] disabled:pointer-events-none disabled:opacity-50 dark:ring-offset-[#12161F]',
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 -z-10 w-[calc(100%-3.875rem)] rounded-full bg-[#c6f56f] transition-[width] duration-[325ms] ease-[cubic-bezier(0.86,0,0.07,1)] group-hover:w-full group-focus-visible:w-full motion-reduce:transition-none"
      />
      <span className="flex items-center px-6 text-[15px] leading-none font-medium whitespace-nowrap">
        {children}
      </span>
      <span className="relative m-0 w-15.5 flex-none overflow-hidden rounded-full bg-[#045f64] text-[#c6f56f] transition-[margin] duration-[450ms] ease-[cubic-bezier(0.68,-0.55,0.265,1.55)] group-hover:my-1 group-hover:mr-1 group-hover:-ml-1 group-focus-visible:my-1 group-focus-visible:mr-1 group-focus-visible:-ml-1 motion-reduce:transition-none">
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
