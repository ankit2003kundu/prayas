import React from "react";

export default function RootHydrateFallback() {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-6xl items-center px-4 py-10">
      <div className="ink-border w-full rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink">
        <div className="h-6 w-56 animate-pulse rounded bg-black/10" />
        <div className="mt-4 h-4 w-3/4 animate-pulse rounded bg-black/10" />
        <div className="mt-2 h-4 w-2/3 animate-pulse rounded bg-black/10" />
        <div className="mt-2 h-4 w-1/2 animate-pulse rounded bg-black/10" />
      </div>
    </div>
  );
}

