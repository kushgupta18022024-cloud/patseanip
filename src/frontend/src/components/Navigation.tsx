import { Button } from "@/components/ui/button";
import {
  defenseServices,
  patentServices,
  trademarkServices,
} from "@/data/services";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const CONSULTATION_URL =
  "https://us05web.zoom.us/j/9011324762?pwd=T0M5WGVKOTJBMno5Z21jcW44S09WUT09";

interface DropdownItem {
  label: string;
  href: string;
}
interface NavGroup {
  label: string;
  items: DropdownItem[];
}

const navGroups: NavGroup[] = [
  {
    label: "Patent Services",
    items: patentServices.map((s) => ({ label: s.title, href: s.slug })),
  },
  {
    label: "Trademark Services",
    items: trademarkServices.map((s) => ({ label: s.title, href: s.slug })),
  },
  {
    label: "Patent Defense",
    items: defenseServices.map((s) => ({ label: s.title, href: s.slug })),
  },
];

const staticLinks = [
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Awards", href: "/awards" },
  { label: "Contact", href: "/contact" },
];

function DropdownMenu({
  group,
  isMobile = false,
}: { group: NavGroup; isMobile?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  if (isMobile) {
    return (
      <div>
        <button
          type="button"
          className="flex items-center gap-1 w-full py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-smooth"
          onClick={() => setOpen(!open)}
        >
          {group.label}
          <ChevronDown
            className={`h-4 w-4 transition-smooth ${open ? "rotate-180" : ""}`}
          />
        </button>
        {open && (
          <div className="pl-4 border-l border-border/50 mt-1 space-y-1">
            {group.items.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="block py-1.5 text-sm text-muted-foreground hover:text-primary transition-smooth"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        className="flex items-center gap-1 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-smooth"
        onClick={() => setOpen(!open)}
        data-ocid="nav.dropdown_menu"
      >
        {group.label}
        <ChevronDown
          className={`h-4 w-4 transition-smooth ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1 w-72 bg-card border border-border rounded-lg shadow-xl z-50 py-2">
          {group.items.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="block px-4 py-2.5 text-sm text-foreground/80 hover:text-primary hover:bg-muted/50 transition-smooth"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const _location = useLocation();

  useEffect(() => setMobileOpen(false), []);

  return (
    <header
      className="sticky top-0 z-50 w-full bg-card border-b border-border shadow-sm"
      data-ocid="nav.panel"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0"
            data-ocid="nav.link"
          >
            <img
              src="/assets/images/patseanip-logo.png"
              alt="PatseanIP Logo"
              className="h-10 w-auto object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
            <span className="font-display text-lg font-bold text-primary hidden sm:block">
              PatseanIP
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navGroups.map((g) => (
              <DropdownMenu key={g.label} group={g} />
            ))}
            {staticLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-smooth"
                data-ocid={`nav.${l.label.toLowerCase()}.link`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-2">
            <a
              href={CONSULTATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="nav.book_consultation.button"
            >
              <Button
                size="sm"
                className="hidden sm:flex bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
              >
                Book Consultation
              </Button>
            </a>
            <button
              type="button"
              className="lg:hidden p-2 text-foreground hover:text-primary transition-smooth"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              data-ocid="nav.mobile_menu.toggle"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-card px-4 py-4 space-y-2">
          {navGroups.map((g) => (
            <DropdownMenu key={g.label} group={g} isMobile />
          ))}
          <div className="border-t border-border/50 pt-2 space-y-1">
            {staticLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className="block py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-smooth"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="pt-2">
            <a
              href={CONSULTATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                Book Consultation
              </Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
