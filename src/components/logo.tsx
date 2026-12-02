import Image from "next/image";
import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/images/logo.png"
      alt=""
      width={411}
      height={320}
      className={cn("h-9 w-auto shrink-0 sm:h-10", className)}
      priority
      unoptimized
    />
  );
}
