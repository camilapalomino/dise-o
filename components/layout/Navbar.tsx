import React from "react";
import Link from "next/link";
import { BaseComponentProps, getVariantClasses, sizeClasses } from "../system/variants";

export const Navbar: React.FC<BaseComponentProps> = ({ variant = "neutral", size = "md" }) => {
  const [open, setOpen] = React.useState(false);
  const variantClass = getVariantClasses(variant, false, true);
  const sizeStyle = sizeClasses[size];

  return (
    <nav className={`w-full border-b px-4 py-3 ${variantClass}`}>
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className={`font-bold ${sizeStyle.text}`}>
          Brand
        </Link>
        <div className="hidden md:flex gap-4 items-center">
          <Link href="#">Features</Link>
          <Link href="#">Docs</Link>
          <Link href="#">Pricing</Link>
          <button className="focus-ring px-3 py-1 rounded">Sign in</button>
        </div>
        <div className="md:hidden">
          <button
            className="focus-ring"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div id="mobile-menu" className={`${open ? "block" : "hidden"} md:hidden mt-2`}>
        <div className="flex flex-col gap-2 px-2 pb-2">
          <Link href="#">Features</Link>
          <Link href="#">Docs</Link>
          <Link href="#">Pricing</Link>
          <button className="focus-ring px-3 py-1 rounded text-left">Sign in</button>
        </div>
      </div>
    </nav>
  );
};
