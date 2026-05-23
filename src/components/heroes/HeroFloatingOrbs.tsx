"use client";

import { motion } from "framer-motion";

type Variant = "primary" | "solutions" | "contact";

type Props = {
  variant?: Variant;
  className?: string;
};

const configs: Record<
  Variant,
  { blobs: { className: string; duration: number; delay: number }[] }
> = {
  primary: {
    blobs: [
      {
        className:
          "absolute -right-24 top-16 h-72 w-72 rounded-full bg-zentise-blue/[0.07] blur-3xl",
        duration: 22,
        delay: 0,
      },
      {
        className:
          "absolute -left-20 bottom-4 h-64 w-64 rounded-full bg-zentise-red/[0.06] blur-3xl",
        duration: 18,
        delay: 2,
      },
      {
        className:
          "absolute right-1/4 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-zentise-blue/[0.04] blur-2xl",
        duration: 26,
        delay: 1,
      },
    ],
  },
  solutions: {
    blobs: [
      {
        className:
          "absolute right-0 top-1/3 h-96 w-96 translate-x-1/4 rounded-full bg-zentise-blue/[0.08] blur-3xl",
        duration: 24,
        delay: 0,
      },
      {
        className:
          "absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-zentise-red/[0.05] blur-3xl",
        duration: 20,
        delay: 3,
      },
      {
        className:
          "absolute left-1/3 top-10 h-40 w-40 rounded-full bg-zentise-blue/[0.05] blur-2xl",
        duration: 16,
        delay: 1,
      },
    ],
  },
  contact: {
    blobs: [
      {
        className:
          "absolute left-0 top-1/2 h-80 w-80 -translate-x-1/3 rounded-full bg-zentise-red/[0.07] blur-3xl",
        duration: 21,
        delay: 0,
      },
      {
        className:
          "absolute -right-16 bottom-10 h-64 w-64 rounded-full bg-zentise-blue/[0.06] blur-3xl",
        duration: 19,
        delay: 2.5,
      },
      {
        className:
          "absolute right-1/3 top-8 h-44 w-44 rounded-full bg-zentise-red/[0.04] blur-2xl",
        duration: 17,
        delay: 1,
      },
    ],
  },
};

function MovingBlob({
  className,
  duration,
  delay,
  seed,
}: {
  className: string;
  duration: number;
  delay: number;
  seed: number;
}) {
  const phase = seed * 0.7;
  return (
    <motion.div
      className={`pointer-events-none ${className}`}
      aria-hidden
      initial={false}
      animate={{
        x: [0, 28 + phase, -22, 12, 0],
        y: [0, -32 - phase, 18, -8, 0],
        scale: [1, 1.06, 0.94, 1.03, 1],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}

export function HeroFloatingOrbs({ variant = "primary", className = "" }: Props) {
  const { blobs } = configs[variant];
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {blobs.map((b, i) => (
        <MovingBlob
          key={`${variant}-${i}`}
          className={b.className}
          duration={b.duration}
          delay={b.delay}
          seed={i * 3}
        />
      ))}
    </div>
  );
}
