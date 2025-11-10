export type Variant = 'neutral' | 'success' | 'warning' | 'danger' | 'info'
export type Size = 'sm' | 'md' | 'lg'

interface VariantStyles {
  bg: string
  border: string
  text: string
  hover: string
  focus: string
}

export const variantClasses: Record<Variant, VariantStyles> = {
  neutral: {
    bg: 'bg-gray-100',
    border: 'border-gray-200',
    text: 'text-gray-800',
    hover: 'hover:bg-gray-200',
    focus: 'focus:ring-gray-500',
  },
  success: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-800',
    hover: 'hover:bg-green-100',
    focus: 'focus:ring-green-500',
  },
  warning: {
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    text: 'text-yellow-800',
    hover: 'hover:bg-yellow-100',
    focus: 'focus:ring-yellow-500',
  },
  danger: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-800',
    hover: 'hover:bg-red-100',
    focus: 'focus:ring-red-500',
  },
  info: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-800',
    hover: 'hover:bg-blue-100',
    focus: 'focus:ring-blue-500',
  },
}

interface SizeStyles {
  padding: string
  text: string
  height: string
  square: string
}

export const sizeClasses: Record<Size, SizeStyles> = {
  sm: {
    padding: 'px-2 py-1',
    text: 'text-sm',
    height: 'h-8',
    square: 'w-8',
  },
  md: {
    padding: 'px-3 py-2',
    text: 'text-base',
    height: 'h-10',
    square: 'w-10',
  },
  lg: {
    padding: 'px-4 py-3',
    text: 'text-lg',
    height: 'h-12',
    square: 'w-12',
  },
}

// Utility function to combine variant classes
export const getVariantClasses = (variant: Variant, includeHover = true, includeFocus = true) => {
  const v = variantClasses[variant]
  return `${v.bg} ${v.text} ${v.border} ${includeHover ? v.hover : ''} ${includeFocus ? v.focus : ''}`
}

// Base component interface for common props
export interface BaseComponentProps {
  variant?: Variant
  size?: Size
  className?: string
}