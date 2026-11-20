"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { cn } from "cn";
import { useCartStore } from "@/features/orders/CartStore";

type CartButtonProps = {
  ariaLabel?: string;
  className?: string;
  onClick?: () => void;
  showBadge?: boolean;
  /** When provided, renders as a link instead of a button */
  href?: string;
};

export default function CartButton({
  ariaLabel,
  className,
  onClick,
  showBadge = false,
  href,
}: CartButtonProps) {
  const totalItems = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0),
  );

  const sharedClassName = cn(
    "relative inline-flex cursor-pointer items-center justify-center text-primary duration-300 hover:scale-105 hover:text-primary/70",
    className,
  );

  const sharedStyle = { width: 24, height: 24 };

  const content = (
    <>
      <ShoppingCart
        strokeWidth={2.2}
        style={{ width: 24, height: 24 }}
      />

      {showBadge && totalItems > 0 && (
        <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold leading-none text-primary-foreground">
          {totalItems > 99 ? "99+" : totalItems}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label={ariaLabel ?? "Open shopping cart"}
        className={sharedClassName}
        style={sharedStyle}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      aria-label={ariaLabel ?? "Open shopping cart"}
      onClick={onClick}
      className={sharedClassName}
      style={sharedStyle}
    >
      {content}
    </button>
  );
}
