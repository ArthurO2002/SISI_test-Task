import * as React from 'react';

import { cn } from '@/lib/utils';
import type { InputProps } from '@/components/ui/Input/types';

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, Icon, type, ...props }, ref) => {
    return (
      <div className="relative flex w-full items-center">
        {Icon && (
          <div className="text-neutral-40 absolute left-3 flex items-center justify-center">
            <Icon size={20} className="text-neutral-20" />
          </div>
        )}
        <input
          type={type}
          className={cn(
            'border-neutral-90 file:text-foreground placeholder:text-neutral-40 focus-visible:ring-primary-70 flex h-12 w-full rounded-md border-2 bg-transparent py-1 text-base transition-colors outline-none file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-1 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
            Icon ? 'pr-3 pl-10' : 'px-3',
            className,
          )}
          ref={ref}
          {...props}
        />
      </div>
    );
  },
);
Input.displayName = 'Input';

export { Input };
