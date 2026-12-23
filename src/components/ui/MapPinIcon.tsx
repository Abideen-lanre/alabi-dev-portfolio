// Small map-pin icon used alongside the location line.
interface MapPinIconProps {
  className?: string;
}

export function MapPinIcon({ className = "h-3.5 w-3.5" }: MapPinIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M10 17s5-4.2 5-8.2a5 5 0 1 0-10 0C5 12.8 10 17 10 17Z" />
      <circle cx="10" cy="8.8" r="1.8" />
    </svg>
  );
}
