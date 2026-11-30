import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
      <p className="text-sm tracking-[0.18em] text-gold uppercase">404</p>
      <h1 className="font-display mt-3 text-4xl text-ink">This page is not on the path.</h1>
      <p className="mt-4 leading-7 text-ink-soft">
        The link may have moved. Start from home, or open the menu and choose a section.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-sage px-5 py-3 text-sm text-paper-3"
      >
        Back to home
      </Link>
    </div>
  );
}
