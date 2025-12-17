import React, { memo } from "react";
import { Link } from "react-router-dom";

// If you installed clsx + tailwind-merge, you can upgrade this later.
// Keeping it minimal here.
const ACCENT_MAP = {
  indigo: "var(--accent-indigo)",
  emerald: "var(--accent-emerald)",
  burgundy: "var(--accent-burgundy)",
  teal: "var(--accent-teal)",
};

function ButtonImpl({
  as = "button",
  to,
  href,
  onClick,
  children,
  className = "",
  accent = "indigo",
  size = "md",
  ...rest
}) {
  const Comp = to ? Link : href ? "a" : as;

  const sizeCls =
    size === "sm"
      ? "px-3 py-2 text-sm"
      : size === "lg"
      ? "px-5 py-3 text-base"
      : "px-4 py-2.5 text-sm";

  const accentVar = ACCENT_MAP[accent] || ACCENT_MAP.indigo;

  return (
    <Comp
      to={to}
      href={href}
      onClick={onClick}
      style={{ "--accent": accentVar }}
      className={[
        "inline-flex items-center justify-center gap-2",
        "rounded-xl",
        "bg-[var(--surface)] text-[var(--ink)]",
        "border border-black/15 shadow-ink",
        "transition-[transform,box-shadow,border-color,color] duration-200 ease-out",
        "hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]",
        "active:translate-y-[1px]",
        "motion-reduce:transition-none motion-reduce:active:translate-y-0",
        sizeCls,
        className,
      ].join(" ")}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export default memo(ButtonImpl);
