import React, { useEffect } from "react";
import { BaseComponentProps, getVariantClasses, sizeClasses } from "../system/variants";

interface ModalProps extends BaseComponentProps {
  open: boolean;
  onClose: () => void;
  title?: string;
}

export const Modal: React.FC<ModalProps & React.HTMLAttributes<HTMLDivElement>> = ({
  open,
  onClose,
  title,
  variant = "neutral",
  size = "md",
  children,
  className = "",
  ...rest
}) => {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  const variantClass = getVariantClasses(variant, false, true);
  const sizeStyle = sizeClasses[size];

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center ${className}`} aria-modal="true" role="dialog" {...rest}>
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />
      <div className={`relative z-10 w-full max-w-lg rounded-lg ${variantClass} ${sizeStyle.padding} shadow-xl`}>
        <div className="flex items-start justify-between">
          <h3 className={`text-lg font-semibold ${sizeStyle.text}`}>{title}</h3>
          <button onClick={onClose} aria-label="Cerrar" className="ml-4 focus-ring">✕</button>
        </div>
        <div className="mt-3">
          {children}
        </div>
      </div>
    </div>
  );
};
