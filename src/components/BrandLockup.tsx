import Link from "next/link";
import { Logo } from "@/components/Logo";

type Props = {
  size?: "header" | "footer";
  className?: string;
};

export function BrandLockup({ size = "header", className = "" }: Props) {
  const isHeader = size === "header";
  return (
    <Link
      href="/"
      className={`flex items-center gap-2 font-semibold ${className}`}
    >
      <Logo className={isHeader ? "h-6 w-auto sm:h-7" : "h-5 w-auto"} />
      <span className="flex flex-col leading-tight">
        <span
          className={`tracking-tight ${isHeader ? "text-lg" : "text-base"}`}
        >
          <span className="text-qodamind-indigo dark:text-[var(--logo-ring)]">qoda</span>
          <span className="text-qodamind-violet dark:text-[var(--logo-accent)]">mind</span>
        </span>
        <span
          className={`font-normal tracking-wide text-neutral-600 dark:text-qodamind-violet-soft/70 ${
            isHeader ? "text-[9px] sm:text-[10px]" : "text-[8px] sm:text-[9px]"
          }`}
        >
          Mindful ideas. Intelligent solutions.
        </span>
      </span>
    </Link>
  );
}
