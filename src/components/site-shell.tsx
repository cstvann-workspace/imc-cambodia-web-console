"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AngkorWatWatermark } from "@/components/angkor-wat";
import { Logo } from "@/components/logo";
import {
  isActivePath,
  isGroupActive,
  navigation,
  type NavGroup,
} from "@/lib/navigation";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

function Brand() {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-2.5">
      <Logo />
      <span className="leading-tight">
        <span className="block font-display text-xl text-ink sm:text-[1.35rem]">
          {site.name}
        </span>
        <span className="block text-[11px] tracking-[0.16em] text-ink-soft uppercase">
          Phnom Penh
        </span>
      </span>
    </Link>
  );
}

function Chevron({ open, locked }: { open?: boolean; locked?: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={cn(
        "h-3 w-3 shrink-0 text-ink-soft transition",
        open && "rotate-180",
        !locked && !open && "group-hover:rotate-180",
      )}
      aria-hidden="true"
    >
      <path
        d="M2.5 4.5 6 8l3.5-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DesktopMenu({ pathname }: { pathname: string }) {
  return (
    <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
      {navigation.map((group, index) => (
        <DesktopItem
          key={group.label}
          group={group}
          pathname={pathname}
          alignEnd={index >= 4}
        />
      ))}
    </nav>
  );
}

function DesktopItem({
  group,
  pathname,
  alignEnd,
}: {
  group: NavGroup;
  pathname: string;
  alignEnd: boolean;
}) {
  const active = isGroupActive(pathname, group);
  const [open, setOpen] = useState(false);
  const [locked, setLocked] = useState(false);

  function closeAfterClick() {
    setOpen(false);
    setLocked(true);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }

  const shown = open && !locked;

  return (
    <div
      className="group relative"
      data-locked={locked ? "true" : "false"}
      onMouseLeave={() => {
        setLocked(false);
        setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <Link
        href={group.href}
        className={cn(
          "inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm transition",
          active ? "bg-sage-mist text-sage-deep" : "text-ink-soft hover:bg-paper-2 hover:text-ink",
        )}
        aria-expanded={shown}
        aria-haspopup="true"
        onClick={closeAfterClick}
        onFocus={() => {
          if (!locked) setOpen(true);
        }}
      >
        {group.label}
        <Chevron open={shown} locked={locked} />
      </Link>
      <div
        className={cn(
          "site-nav-dropdown absolute top-full z-50 pt-2 transition",
          alignEnd ? "right-0" : "left-0",
          locked || shown
            ? shown
              ? "visible opacity-100"
              : "invisible pointer-events-none opacity-0"
            : "invisible opacity-0 group-hover:visible group-hover:opacity-100",
        )}
      >
        <ul className="min-w-52 rounded-2xl border border-line bg-paper-3 p-2 shadow-lg">
          {group.items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "block rounded-xl px-3 py-2 text-sm transition",
                  isActivePath(pathname, item.href)
                    ? "bg-sage text-paper-3"
                    : "text-ink-soft hover:bg-paper hover:text-ink",
                )}
                onClick={closeAfterClick}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MobileMenu({
  open,
  pathname,
}: {
  open: boolean;
  pathname: string;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-x-0 top-[3.75rem] bottom-0 z-40 lg:hidden">
      <div
        id="mobile-nav"
        className="h-full overflow-y-auto bg-paper-3 px-4 pb-10 pt-2"
      >
        {navigation.map((group) => (
          <div key={group.label} className="border-b border-line py-3">
            <Link
              href={group.href}
              className="block px-3 text-[11px] tracking-[0.16em] text-ink-soft uppercase"
            >
              {group.label}
            </Link>
            <ul className="mt-1">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "block rounded-xl px-3 py-2.5 text-[15px]",
                      isActivePath(pathname, item.href)
                        ? "bg-sage text-paper-3"
                        : "text-ink hover:bg-paper",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="relative isolate flex min-h-dvh flex-col">
      <AngkorWatWatermark />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-sage focus:px-4 focus:py-2 focus:text-paper-3"
      >
        Skip to content
      </a>

      <header className="relative sticky top-0 z-50 overflow-visible">
        <div
          className="pointer-events-none absolute inset-0 border-b border-line bg-paper/90 backdrop-blur"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex h-[3.75rem] max-w-6xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6 lg:h-16 lg:px-8">
          <Brand />
          <DesktopMenu pathname={pathname} />
          <button
            type="button"
            className="inline-flex items-center rounded-full border border-line px-3 py-2 text-sm text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>
      <MobileMenu open={open} pathname={pathname} />

      <main id="content" className="flex-1">
        {children}
      </main>

      <footer className="relative border-t border-line bg-paper-3">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <Brand />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-soft">
            <a className="hover:text-sage" href={`mailto:${site.contact.email}`}>
              {site.contact.email}
            </a>
            <a className="hover:text-sage" href={site.contact.phoneHref}>
              {site.contact.phone}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
