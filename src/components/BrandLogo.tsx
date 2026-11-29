import Link from "next/link";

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
        <div className="w-9 h-9 rounded-[3px] bg-[#D9222A] flex items-center justify-center p-1.5 shadow-sm">
          <svg viewBox="0 0 44 44" fill="none" className="w-full h-full">
            <path
              d="M10 8H23C29.6 8 35 13.4 35 20V24C35 30.6 29.6 36 23 36H10V8Z"
              fill="white"
            />
            <path
              d="M16 14H22C25.3 14 28 16.7 28 20V24C28 27.3 25.3 30 22 30H16V14Z"
              fill="#D9222A"
            />
            <circle cx="21" cy="22" r="2.2" fill="white" />
          </svg>
        </div>
      </Link>
    );
  }

  if (layout === "horizontal") {
    return (
      <Link href="/" className={`inline-flex items-center gap-3 select-none ${className}`}>
        <span
          className={`font-sans font-black text-xl tracking-[0.08em] ${
            isLight ? "text-white" : "text-gray-950"
          }`}
        >
          DARKZONE
        </span>
        <div className="w-[1.5px] h-4 bg-[#D9222A]" />
        <span
          className={`font-sans text-[9px] font-bold tracking-[0.2em] uppercase ${
            isLight ? "text-gray-400" : "text-gray-500"
          }`}
        >
          Technologies Ltd.
        </span>
      </Link>
    );
  }

  // Primary: Iconic red emblem + Bold typographic wordmark
  return (
    <Link href="/" className={`inline-flex items-center gap-3 select-none group ${className}`}>
      {/* Precision Brand Red Emblem */}
      <div className="w-9 h-9 rounded-[3px] bg-[#D9222A] flex items-center justify-center p-1.5 shrink-0 shadow-sm transition-transform duration-200 group-hover:scale-105">
        <svg viewBox="0 0 44 44" fill="none" className="w-full h-full">
          <path
            d="M10 8H23C29.6 8 35 13.4 35 20V24C35 30.6 29.6 36 23 36H10V8Z"
            fill="white"
          />
          <path
            d="M16 14H22C25.3 14 28 16.7 28 20V24C28 27.3 25.3 30 22 30H16V14Z"
            fill="#D9222A"
          />
          <circle cx="21" cy="22" r="2.2" fill="white" />
        </svg>
      </div>

      {/* Typographic Identity */}
      <div className="flex flex-col">
        <span
          className={`font-sans font-black text-xl tracking-[0.08em] leading-none ${
            isLight ? "text-white" : "text-gray-950"
          }`}
        >
          DARKZONE
        </span>
        {showSubtitle && (
          <span
            className={`font-sans text-[9px] font-bold tracking-[0.24em] uppercase mt-0.5 ${
              isLight ? "text-gray-400" : "text-gray-500"
            }`}
          >
            Technologies Ltd.
          </span>
        )}
      </div>
    </Link>
  );
}
