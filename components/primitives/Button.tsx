import React from "react"
import { Variant, Size, getVariantClasses, sizeClasses, BaseComponentProps } from "../system/variants"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, BaseComponentProps {
  variant?: Variant
  size?: Size
  fullWidth?: boolean
  isLoading?: boolean
}

export const Button: React.FC<ButtonProps> = ({
  variant = "neutral",
  size = "md",
  fullWidth = false,
  isLoading = false,
  className = "",
  children,
  disabled,
  ...rest
}) => {
  const variantClass = getVariantClasses(variant)
  const sizeStyle = sizeClasses[size]

  return (
    <button
      className={`
        ${variantClass}
        ${sizeStyle.padding} ${sizeStyle.text}
        rounded-lg border transition-colors
        focus:outline-none focus:ring-2 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      disabled={disabled || isLoading}
      {...rest}
    >
      <span className="flex items-center justify-center gap-2">
        {isLoading && (
          <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
        )}
        {children}
      </span>
    </button>
  )
};
