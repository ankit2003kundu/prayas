import React from "react";

export default function UnknownPill({ label = "UNKNOWN" }) {
  return (
    <span className="inline-flex items-center rounded-lg border border-black/15 bg-white px-2 py-1 text-[11px] font-medium tracking-wide text-[var(--ink2)]">
      {label}
    </span>
  );
}
