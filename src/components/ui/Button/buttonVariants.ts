import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-primary-50 text-neutral-100! focus:bg-primary-60 hover:bg-primary-50/90',
        outline: 'bg-background text-neutral-20 hover:bg-accent hover:text-accent-foreground',
        secondary: 'bg-neutral-95 focus:bg-neutral-97 text-neutral-20 hover:bg-neutral-95/80',
      },
      size: {
        default: 'h-12 px-4 py-[14px] text--label-small',
        sm: 'h-8 rounded-md px-3 text-xs',
        lg: 'h-10 rounded-md px-8',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);
