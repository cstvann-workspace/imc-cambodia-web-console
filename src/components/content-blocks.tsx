import Link from "next/link";
import type { ContentBlock } from "@/content/pages";
import { getSitemapEntries } from "@/content/pages";
import { Photo } from "@/components/photo";
import { RegisterForm } from "@/components/register-form";
import { getPageImage } from "@/lib/images";
import { courses } from "@/lib/site";

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-8">
      {blocks.map((block, index) => {
        if (block.type === "p") {
          return (
            <p key={index} className="max-w-2xl text-[1.05rem] leading-8 text-ink-soft">
              <RichText text={block.text} />
            </p>
          );
        }

        if (block.type === "h2") {
          return (
            <h2 key={index} className="font-display pt-4 text-3xl tracking-tight text-ink">
              {block.text}
            </h2>
          );
        }

        if (block.type === "h3") {
          return (
            <h3 key={index} className="font-display text-2xl text-ink">
              {block.text}
            </h3>
          );
        }

        if (block.type === "ul") {
          return (
            <ul key={index} className="max-w-2xl space-y-3 text-[1.05rem] leading-8 text-ink-soft">
              {block.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  <span>
                    <RichText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "ol") {
          return (
            <ol key={index} className="max-w-2xl space-y-3 text-[1.05rem] leading-8 text-ink-soft">
              {block.items.map((item, itemIndex) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-0.5 w-6 shrink-0 font-display text-lg text-gold">
                    {String(itemIndex + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          );
        }

        if (block.type === "callout") {
          return (
            <aside
              key={index}
              className="max-w-2xl rounded-3xl border border-sage/15 bg-sage-mist/60 px-6 py-5"
            >
              <p className="text-sm font-medium tracking-wide text-sage uppercase">
                {block.title}
              </p>
              <p className="mt-2 leading-7 text-ink">
                <RichText text={block.text} />
              </p>
            </aside>
          );
        }

        if (block.type === "quote") {
          return (
            <blockquote key={index} className="max-w-2xl border-l-2 border-gold pl-5">
              <p className="font-display text-2xl leading-9 text-ink">{block.text}</p>
              {block.cite ? (
                <cite className="mt-3 block text-sm text-ink-soft not-italic">{block.cite}</cite>
              ) : null}
            </blockquote>
          );
        }

        if (block.type === "schedule") {
          return (
            <div key={index} className="max-w-xl overflow-hidden rounded-3xl border border-line bg-paper-3">
              {block.rows.map((row) => (
                <div
                  key={row.time}
                  className="grid grid-cols-[5.5rem_1fr] items-baseline gap-4 border-b border-line px-5 py-3 last:border-b-0"
                >
                  <span className="font-display text-lg text-sage">{row.time}</span>
                  <span className="text-ink">{row.label}</span>
                </div>
              ))}
            </div>
          );
        }

        if (block.type === "faq") {
          return (
            <div key={index} className="max-w-2xl space-y-3">
              {block.items.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-3xl border border-line bg-paper-3 px-5 py-4"
                >
                  <summary className="cursor-pointer list-none font-medium text-ink marker:content-none">
                    <span className="flex items-start justify-between gap-4">
                      {item.q}
                      <span className="mt-0.5 text-gold transition group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  <p className="mt-3 max-w-xl leading-7 text-ink-soft">{item.a}</p>
                </details>
              ))}
            </div>
          );
        }

        if (block.type === "cards") {
          return (
            <div key={index} className="grid gap-3 sm:grid-cols-2">
              {block.items.map((item) => {
                const image = getPageImage(item.href.replace(/^\//, ""));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group overflow-hidden rounded-3xl border border-line bg-paper-3 transition hover:border-sage/30"
                  >
                    <Photo
                      src={image.src}
                      alt=""
                      className="aspect-[16/10]"
                      sizes="(min-width: 640px) 40vw, 100vw"
                    />
                    <div className="p-5">
                      <p className="font-display text-xl text-ink group-hover:text-sage">
                        {item.title}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-ink-soft">{item.text}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          );
        }

        if (block.type === "courses") {
          return (
            <div key={index} className="space-y-3">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="flex flex-col gap-3 rounded-3xl border border-line bg-paper-3 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-display text-2xl text-ink">
                      {course.start} – {course.end}
                    </p>
                    <p className="mt-1 text-sm text-ink-soft">{course.note}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-sage-mist px-3 py-1 text-xs tracking-wide text-sage uppercase">
                      {course.status}
                    </span>
                    <Link
                      href="/join/register"
                      className="rounded-full bg-sage px-4 py-2 text-sm text-paper-3 transition hover:bg-sage-deep"
                    >
                      Register
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          );
        }

        if (block.type === "register") {
          return <RegisterForm key={index} />;
        }

        if (block.type === "sitemap") {
          const entries = getSitemapEntries();
          return (
            <ul key={index} className="columns-1 gap-x-12 sm:columns-2">
              {entries.map((entry) => (
                <li key={`${entry.href}-${entry.label}`} className="mb-2 break-inside-avoid">
                  <Link
                    href={entry.href}
                    className="text-ink-soft transition hover:text-sage"
                  >
                    {entry.label}
                  </Link>
                </li>
              ))}
            </ul>
          );
        }

        return null;
      })}
    </div>
  );
}
