import type { PageContent } from "@/content/pages";
import { ContentBlocks } from "@/components/content-blocks";
import { Photo } from "@/components/photo";
import { getPageImage } from "@/lib/images";

export function Article({
  page,
  slug,
}: {
  page: PageContent;
  slug: string;
}) {
  const image = getPageImage(slug);

  return (
    <article className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
      <Photo
        src={image.src}
        alt={image.alt}
        priority
        className="mb-8 aspect-[16/9] w-full rounded-[1.75rem] sm:mb-10 sm:aspect-[21/9] sm:rounded-[2rem]"
      />
      <div className="mx-auto max-w-3xl">
        <p className="text-sm tracking-[0.18em] text-gold uppercase">{page.kicker}</p>
        <h1 className="font-display mt-3 max-w-xl text-4xl leading-[1.15] tracking-tight text-ink sm:text-5xl">
          {page.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-soft">{page.lead}</p>
        <div className="mt-10">
          <ContentBlocks blocks={page.blocks} />
        </div>
      </div>
    </article>
  );
}
