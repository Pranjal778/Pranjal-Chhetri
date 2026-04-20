import React from 'react';
import { cn } from './Button'; // reuse cn utility

export const Badge = ({ children, className, variant = 'default' }) => {
  const variants = {
    default: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
    outline: "border border-indigo-200 text-indigo-800 dark:border-indigo-800 dark:text-indigo-200",
  };

  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};
