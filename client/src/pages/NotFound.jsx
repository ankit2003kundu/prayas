import React from "react";
import Button from "../components/ui/Button";

export function Component() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="ink-border rounded-[var(--radius)] bg-[var(--surface)] p-8 shadow-ink">
        <h1 className="text-2xl font-semibold">404</h1>
        <p className="mt-3 text-sm text-[var(--ink2)]">Page not found.</p>
        <div className="mt-6">
          <Button to="/" accent="indigo">
            Go Home
          </Button>
        </div>
      </div>
    </div>
  );
}
