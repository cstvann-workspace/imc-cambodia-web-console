import Link from "next/link";
import { Photo } from "@/components/photo";
import { homeImages } from "@/lib/images";
import { site } from "@/lib/site";
import { upcomingCourse } from "@/content/pages";

const highlights = [
  {
    title: "About IMC",
    text: "A Cambodian home for a lineage that began in Yangon.",
    href: "/about",
    image: homeImages.about,
  },
  {
    title: "The practice",
    text: "Ānāpāna, then Vipassanā. A ten-day training anyone can begin.",
    href: "/practice",
    image: homeImages.practice,
  },
  {
    title: "How a course works",
    text: "Guidelines, a clear timetable, silence, and a steady kitchen.",
    href: "/retreat",
    image: homeImages.retreat,
  },
  {
    title: "Join us",
    text: "See dates, the venue, and a short registration form.",
    href: "/join",
    image: homeImages.join,
  },
];

export default function HomePage() {
  return (
    <div>
      <section className="relative isolate min-h-[28rem] overflow-hidden sm:min-h-[34rem] lg:min-h-[38rem]">
        <Photo
          src={homeImages.hero.src}
          alt={homeImages.hero.alt}
          priority
          className="absolute inset-0"
          imageClassName="object-[center_62%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/25 to-ink/10" />
        <div className="relative mx-auto flex min-h-[28rem] max-w-6xl flex-col justify-end px-4 py-10 sm:min-h-[34rem] sm:px-6 sm:py-14 lg:min-h-[38rem] lg:px-8">
          <p className="text-sm tracking-[0.2em] text-gold uppercase">Cambodia</p>
          <h1 className="font-display mt-3 max-w-xl text-4xl leading-[1.08] text-paper-3 sm:text-6xl">
            A quiet place to learn Vipassanā.
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-paper-3/85 sm:text-lg sm:leading-8">
            {site.fullName} offers ten-day residential courses in the tradition of
            Sayagyi U Ba Khin and Mother Sayamagyi.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/join"
              className="rounded-full bg-paper-3 px-5 py-3 text-sm font-medium text-ink transition hover:bg-paper"
            >
              See upcoming courses
            </Link>
            <Link
              href="/practice"
              className="rounded-full border border-paper-3/40 px-5 py-3 text-sm text-paper-3 transition hover:bg-paper-3/10"
            >
              How the practice works
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <section className="overflow-hidden rounded-[1.75rem] border border-line bg-paper-3 sm:rounded-[2rem]">
          <div className="grid md:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <p className="text-sm tracking-[0.16em] text-gold uppercase">Next course</p>
              <h2 className="font-display mt-2 text-3xl text-ink sm:text-4xl">
                {upcomingCourse.start} – {upcomingCourse.end}
              </h2>
              <p className="mt-2 max-w-lg text-ink-soft">{upcomingCourse.note}</p>
              <Link
                href="/join/register"
                className="mt-6 self-start rounded-full bg-sage px-5 py-3 text-sm text-paper-3 transition hover:bg-sage-deep"
              >
                Register for this course
              </Link>
            </div>
            <Photo
              src={homeImages.sit.src}
              alt={homeImages.sit.alt}
              className="aspect-[16/10] md:aspect-auto md:min-h-full"
              sizes="(min-width: 768px) 40vw, 100vw"
            />
          </div>
        </section>

        <section className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-3">
          {[
            {
              title: "Sit",
              text: "A closed ten-day container. Early hours, simple food, an uncluttered hall.",
              image: homeImages.sit,
            },
            {
              title: "See",
              text: "Breath first, then the changing body. Nothing to believe. Something to observe.",
              image: homeImages.see,
            },
            {
              title: "Return",
              text: "Mettā on the last morning, then Phnom Penh again — with a little more space.",
              image: homeImages.comingHome,
            },
          ].map((item) => (
            <div
              key={item.title}
              className="overflow-hidden rounded-[1.5rem] border border-line bg-paper-3"
            >
              <Photo
                src={item.image.src}
                alt={item.image.alt}
                className="aspect-[5/4]"
                sizes="(min-width: 640px) 30vw, 100vw"
              />
              <div className="p-5">
                <h2 className="font-display text-3xl text-ink">{item.title}</h2>
                <p className="mt-2 leading-7 text-ink-soft">{item.text}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-12 sm:mt-16">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">Find your way around</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            A short menu at the top. The same sections as other International Meditation Centres,
            written for Cambodia.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group overflow-hidden rounded-[1.5rem] border border-line bg-paper-3 transition hover:border-sage/30"
              >
                <Photo
                  src={item.image.src}
                  alt={item.image.alt}
                  className="aspect-[16/9]"
                  sizes="(min-width: 640px) 45vw, 100vw"
                />
                <div className="p-5">
                  <h3 className="font-display text-2xl text-ink group-hover:text-sage">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-7 text-ink-soft">{item.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
