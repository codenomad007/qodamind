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
      className={`flex items-center gap-2.5 font-semibold text-neutral-900 dark:text-white ${className}`}
    >
      <Logo className={isHeader ? "h-9 w-9 shrink-0" : "h-8 w-8 shrink-0"} />
      <span className="flex flex-col leading-tight">
        <span className={isHeader ? "text-lg tracking-tight" : "text-base tracking-tight"}>
          qodamind
        </span>
        <span
          className={`font-normal tracking-wide text-neutral-600 dark:text-neutral-400 ${
            isHeader ? "text-[9px] sm:text-[10px]" : "text-[8px] sm:text-[9px]"
          }`}
        >
          Mindful ideas. Intelligent solutions.
        </span>
      </span>
    </Link>
  );
}
