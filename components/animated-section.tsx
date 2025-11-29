"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { HTMLAttributes, ReactNode } from "react";

// Extract only the HTML attributes we commonly use to avoid conflicts with Framer Motion props
type SafeHTMLAttributes = Pick<
  HTMLAttributes<HTMLDivElement>,
  | 'className'
  | 'id'
  | 'style'
  | 'tabIndex'
  | 'role'
  | 'aria-label'
  | 'aria-labelledby'
  | 'aria-describedby'
  | 'onClick'
  | 'onMouseEnter'
  | 'onMouseLeave'
>;

interface AnimatedSectionProps extends SafeHTMLAttributes {
  children: ReactNode;
  delay?: number;
}

export function AnimatedSection({ 
  children, 
  delay = 0, 
  className,
  id,
  style,
  tabIndex,
  role,
  ['aria-label']: ariaLabel,
  ['aria-labelledby']: ariaLabelledBy,
  ['aria-describedby']: ariaDescribedBy,
  onClick,
  onMouseEnter,
  onMouseLeave
}: AnimatedSectionProps) {
  const htmlProps: HTMLMotionProps<'div'> = {
    className,
    id,
    style,
    tabIndex,
    role,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    'aria-describedby': ariaDescribedBy,
    onClick,
    onMouseEnter,
    onMouseLeave
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1], delay }}
      {...htmlProps}
    >
      {children}
    </motion.div>
  );
}