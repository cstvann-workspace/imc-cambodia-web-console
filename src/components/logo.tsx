import Image from "next/image";
import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/images/logo.png"
      alt="IMC Cambodia, Phnom Penh"
      width={1515}
      height={320}
      className={cn("h-9 w-auto sm:h-10", className)}
      priority
      unoptimized
    />
  );
}
