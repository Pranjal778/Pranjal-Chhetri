import React from 'react';
import { cn } from './Button'; // reuse cn utility

export const Card = ({ className, children, ...props }) => {
  return (
    <div 
      className={cn(
        "bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
