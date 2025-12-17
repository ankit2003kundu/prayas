import React, { Suspense } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

function PageSkeleton() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="ink-border rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink">
        <div className="h-6 w-56 animate-pulse rounded bg-black/10" />
        <div className="mt-4 h-4 w-3/4 animate-pulse rounded bg-black/10" />
        <div className="mt-2 h-4 w-2/3 animate-pulse rounded bg-black/10" />
        <div className="mt-2 h-4 w-1/2 animate-pulse rounded bg-black/10" />
      </div>
    </div>
  );
}

export default function RootLayout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[1000] focus:rounded-xl focus:bg-[var(--surface)] focus:px-4 focus:py-2 focus:text-[var(--ink)] focus:shadow-ink"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main" className="min-h-[70vh]">
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </main>

      <Footer />
      <ScrollRestoration />
    </>
  );
}
