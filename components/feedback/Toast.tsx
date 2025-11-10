import React, { useEffect } from "react";
import { BaseComponentProps, getVariantClasses, sizeClasses } from "../system/variants";

interface ToastProps extends React.HTMLAttributes<HTMLDivElement>, BaseComponentProps {
  message: string;
  duration?: number;
  onClose?: () => void;
}

export const Toast: React.FC<ToastProps> = ({
  variant = "neutral",
  message,
  duration = 3000,
  onClose,
  size = "md",
  className = "",
  ...rest
}) => {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onClose?.();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const variantClass = getVariantClasses(variant, false, true);
  const sizeStyle = sizeClasses[size];

  return (
    <div
      role="alert"
      aria-live="polite"
      className={`fixed bottom-4 right-4 max-w-sm rounded-lg shadow-lg ${variantClass} border ${sizeStyle.padding} flex items-center justify-between ${className}`}
      {...rest}
    >
      <span>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-3 focus-ring p-1 rounded-full hover:bg-black/10"
          aria-label="Cerrar notificación"
        >
          ✕
        </button>
      )}
    </div>
  );
};
