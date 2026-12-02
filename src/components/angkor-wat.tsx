import Image from "next/image";

export function AngkorWatWatermark() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-y-0 right-0 w-full opacity-[0.18] mix-blend-multiply sm:w-[78%] sm:opacity-[0.24]"
        style={{
          maskImage:
            "radial-gradient(ellipse 90% 75% at 72% 55%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 32%, rgba(0,0,0,0.12) 58%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 75% at 72% 55%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 32%, rgba(0,0,0,0.12) 58%, transparent 78%)",
        }}
      >
        <Image
          src="/images/angkor-wat.jpg"
          alt=""
          fill
          sizes="80vw"
          className="object-cover object-[center_38%] grayscale"
        />
      </div>
    </div>
  );
}
