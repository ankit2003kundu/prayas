import React, { useMemo, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Button from "../ui/Button";

const navLinkBase =
  "text-sm tracking-wide text-[var(--ink2)] hover:text-[var(--ink)] focus-visible:outline-none";

function NavItem({ to, children, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `${navLinkBase} ${isActive ? "text-[var(--ink)]" : ""}`
      }
    >
      <span className="relative inline-block">
        {children}
        <span className="mt-1 block h-[1px] w-full bg-black/10" />
      </span>
    </NavLink>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = useMemo(
    () => [
      { to: "/about", label: "About" },
      { to: "/programs", label: "Programs" },
      { to: "/impact", label: "Impact" },
      { to: "/team", label: "Team" },
      { to: "/gallery", label: "Gallery" },
      { to: "/contact", label: "Contact" },
    ],
    []
  );

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[color:var(--bg)]/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="group inline-flex items-center gap-2">
          <span className="h-9 w-9 rounded-xl bg-[var(--surface)] shadow-ink ink-border" />
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wide text-[var(--ink)]">
              PRAYAS
            </div>
            <div className="text-[11px] tracking-wider text-[var(--ink2)]">
              NGO • OFF-WHITE / INK UI
            </div>
          </div>
        </Link>

        {/* Desktop */}
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <NavItem key={l.to} to={l.to}>
              {l.label}
            </NavItem>
          ))}

          <Button to="/donate" accent="emerald" size="sm">
            Donate
          </Button>
        </nav>

        {/* Mobile */}
        <div className="md:hidden">
          <button
            type="button"
            className="ink-border rounded-xl bg-[var(--surface)] p-2 shadow-ink"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      {open && (
        <div className="border-t border-black/10 bg-[var(--surface)] md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4">
            {links.map((l) => (
              <NavItem key={l.to} to={l.to} onClick={() => setOpen(false)}>
                {l.label}
              </NavItem>
            ))}
            <Button
              to="/donate"
              accent="emerald"
              onClick={() => setOpen(false)}
            >
              Donate
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
