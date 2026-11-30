import Image from "next/image";
import { cn } from "@/lib/cn";

export function AngkorWatIcon({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-block overflow-hidden rounded-md bg-paper-2 ring-1 ring-line/80",
        className,
      )}
    >
      <Image
        src="/images/angkor-mark.jpg"
        alt=""
        fill
        sizes="64px"
        priority
        className="object-cover object-[center_42%]"
      />
    </span>
  );
}

export function AngkorWatWatermark() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute top-[32%] right-[-6%] h-[min(62vh,34rem)] w-[min(92vw,46rem)] opacity-[0.2] mix-blend-multiply sm:right-[-1%] sm:top-[28%] sm:h-[min(72vh,40rem)] sm:w-[min(70vw,52rem)] sm:opacity-[0.28]"
        style={{
          maskImage:
            "linear-gradient(to left, black 42%, rgba(0,0,0,0.45) 72%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to left, black 42%, rgba(0,0,0,0.45) 72%, transparent 100%)",
        }}
      >
        <Image
          src="/images/angkor-wat.jpg"
          alt=""
          fill
          sizes="(min-width: 640px) 50vw, 90vw"
          className="object-cover object-[center_32%] grayscale"
        />
      </div>
    </div>
  );
}
