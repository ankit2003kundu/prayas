import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-black/10">
      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="ink-border rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div>
              <div className="text-sm font-semibold tracking-wide">PRAYAS</div>
              <p className="mt-2 max-w-md text-sm text-[var(--ink2)]">
                Facts-only site. Missing info is shown as{" "}
                <span className="font-medium">UNKNOWN</span>.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link className="hover:underline" to="/policies/privacy">
                Privacy
              </Link>
              <Link className="hover:underline" to="/policies/terms">
                Terms
              </Link>
              <Link className="hover:underline" to="/policies/disclaimer">
                Disclaimer
              </Link>
            </div>
          </div>

          <div className="mt-6 text-xs tracking-wide text-[var(--ink2)]">
            © {new Date().getFullYear()} PRAYAS • Built with React + Vite •
            Frontend only
          </div>
        </div>
      </div>
    </footer>
  );
}
