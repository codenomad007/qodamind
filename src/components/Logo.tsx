import Image from "next/image";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/logo2.png"
      alt=""
      width={468}
      height={504}
      className={`shrink-0 object-contain ${className}`}
      priority
      aria-hidden
    />
  );
}
