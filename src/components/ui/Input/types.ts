import * as React from 'react';
import type { LucideProps } from 'lucide-react';

export interface InputProps extends React.ComponentProps<'input'> {
  Icon?: React.ComponentType<LucideProps>;
}
