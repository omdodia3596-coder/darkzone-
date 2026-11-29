import Link from "next/link";
import Image from "next/image";

interface BrandLogoProps {
  className?: string;
  variant?: "dark" | "light"; // dark text for light bg, light text for dark bg
  layout?: "primary" | "horizontal" | "compact";
  showSubtitle?: boolean;
}

export default function BrandLogo({
  className = "",
  variant = "dark",
  layout = "primary",
  showSubtitle = true,
}: BrandLogoProps) {
  const isLight = variant === "light";

  if (layout === "compact") {
    return (
      <Link href="/" className={`inline-flex items-center select-none ${className}`} aria-label="DARKZONE Home">
        <Image
          src="/brand/darkzone-emblem.png"
          alt="DARKZONE"
          width={40}
          height={40}
          priority
          className="h-9 w-9 object-contain"
        />
      </Link>
    );
  }

  if (layout === "horizontal") {
    return (
      <Link href="/" className={`inline-flex items-center gap-3 select-none ${className}`}>
        <Image
          src="/brand/darkzone-logo.png"
          alt="DARKZONE TECHNOLOGIES LTD."
          width={180}
          height={40}
          priority
          className={`h-9 w-auto object-contain ${isLight ? "brightness-0 invert" : ""}`}
        />
      </Link>
    );
  }

  // Primary: High-resolution brand logo photo (red emblem + bold DARKZONE TECHNOLOGIES LTD. typography)
  return (
    <Link href="/" className={`inline-flex items-center select-none group ${className}`}>
      <Image
        src="/brand/darkzone-logo.png"
        alt="DARKZONE TECHNOLOGIES LTD."
        width={180}
        height={40}
        priority
        className={`h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] ${
          isLight ? "brightness-0 invert" : ""
        }`}
      />
    </Link>
  );
}
