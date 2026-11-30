"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import {
  extraLinks,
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
      <Logo className="h-9 w-9 shrink-0 text-sage" />
      <span className="leading-tight">
        <span className="block font-display text-xl text-ink sm:text-[1.35rem]">
          {site.name}
        </span>
        <span className="hidden text-[11px] tracking-[0.16em] text-ink-soft uppercase sm:block">
          Phnom Penh
        </span>
      </span>
    </Link>
  );
}

function Chevron({ open }: { open?: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={cn("h-3 w-3 shrink-0 text-ink-soft transition", open && "rotate-180")}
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

  return (
    <div className="group relative">
      <Link
        href={group.href}
        className={cn(
          "inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm transition",
          active ? "bg-sage-mist text-sage-deep" : "text-ink-soft hover:bg-paper-2 hover:text-ink",
        )}
      >
        {group.label}
        <Chevron />
      </Link>
      <div
        className={cn(
          "invisible absolute top-full z-40 pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100",
          alignEnd ? "right-0" : "left-0",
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
        <Link
          href="/join/register"
          className="mt-5 flex items-center justify-center rounded-full bg-sage px-4 py-3 text-sm text-paper-3"
        >
          Register for a course
        </Link>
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
    <div className="flex min-h-dvh flex-col">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-sage focus:px-4 focus:py-2 focus:text-paper-3"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
        <div className="relative z-50 mx-auto flex h-[3.75rem] max-w-6xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6 lg:h-16 lg:px-8">
          <Brand />
          <DesktopMenu pathname={pathname} />
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/join/register"
              className="rounded-full bg-sage px-3 py-2 text-sm text-paper-3 transition hover:bg-sage-deep sm:px-4"
            >
              Register
            </Link>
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
        </div>
      </header>
      <MobileMenu open={open} pathname={pathname} />

      <main id="content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-line bg-paper-3">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div>
            <p className="font-display text-2xl text-ink sm:text-3xl">{site.fullName}</p>
            <p className="mt-2 max-w-md text-sm leading-6 text-ink-soft">{site.tagline}</p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-10">
            <div className="text-sm text-ink-soft">
              <a className="block hover:text-sage" href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>
              <a className="block hover:text-sage" href={site.contact.phoneHref}>
                {site.contact.phone}
              </a>
            </div>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink-soft">
              {navigation.map((group) => (
                <Link key={group.href} href={group.href} className="hover:text-sage">
                  {group.label}
                </Link>
              ))}
              {extraLinks.map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-sage">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
