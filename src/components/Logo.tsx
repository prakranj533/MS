"use client";

interface LogoProps {
  variant?: "light" | "dark";
  height?: number;
  className?: string;
}

export default function Logo({ variant = "dark", height = 36, className = "" }: LogoProps) {
  // When on dark/transparent backgrounds, use light logo if available
  // Fallback to same file — if you have a light variant, name it m-swasth-logo-light.png
  const src = variant === "light"
    ? "/images/m-swasth-logo-light.png"
    : "/images/m-swasth-logo.png";

  return (
    <img
      src={src}
      alt="M-Swasth"
      height={height}
      className={`object-contain w-auto ${className}`}
      style={{ height }}
      onError={(e) => {
        // Fallback: if image fails to load, don't show broken icon
        (e.target as HTMLImageElement).style.display = "none";
      }}
    />
  );
}
