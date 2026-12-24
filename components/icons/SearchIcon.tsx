import type { IconProps } from "./types";

export function SearchIcon({
  size = 24,
  className,
  color = "currentColor",
}: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      className={className}
      viewBox="0 0 24 24"
      stroke={color}
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
    >
      <circle cx="10" cy="10" r="7" />
      <path d="m15 15 6 6" />
    </svg>
  );
}
