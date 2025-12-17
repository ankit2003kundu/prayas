import React from "react";
export function Component() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="ink-border rounded-[var(--radius)] bg-[var(--surface)] p-8 shadow-ink">
        <h1 className="text-2xl font-semibold">Donate</h1>
        <p className="mt-3 text-sm text-[var(--ink2)]">
          Donation details: <span className="font-medium">UNKNOWN</span>
        </p>
      </div>
    </div>
  );
}
