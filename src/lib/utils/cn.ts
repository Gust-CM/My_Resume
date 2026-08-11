import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * `cn` — classname utility.
 *
 * Combines `clsx` (conditional class composition) with `tailwind-merge`
 * (intelligent Tailwind conflict resolution). Used everywhere components
 * accept a `className` override.
 *
 * @example
 *   cn('px-2 py-1', isActive && 'bg-accent', className)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
