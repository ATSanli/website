'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, elevated = false, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'bg-white rounded-xl overflow-hidden',
        elevated
          ? 'shadow-lg hover:shadow-2xl transition-shadow duration-300'
          : 'shadow-md hover:shadow-lg transition-shadow duration-300',
        className
      )}
      {...props}
    />
  )
);

Card.displayName = 'Card';

export default Card;
