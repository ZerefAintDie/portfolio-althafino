"use client";

import { TECH_LOGOS } from "../../lib/techlogos";

export function TechLogo({
  slug,
  size = 40,
  className = "",
}: {
  slug: keyof typeof TECH_LOGOS;
  size?: number;
  className?: string;
}) {
  const svg = TECH_LOGOS[slug];
  if (!svg) return null;

  return (
    <span
      role="img"
      aria-label={slug}
      className={`inline-flex items-center justify-center [&>svg]:w-full [&>svg]:h-full ${className}`}
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}