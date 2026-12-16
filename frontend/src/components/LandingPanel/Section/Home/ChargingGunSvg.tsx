export function ChargingGunSvg({ isCharging = false }: { isCharging?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full drop-shadow-[0_12px_18px_color-mix(in_srgb,_var(--color-foreground)_32%,_transparent)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gunBodyGrad" x1="18" y1="12" x2="90" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="color-mix(in srgb, var(--color-body) 85%, var(--color-line))" />
          <stop offset="45%" stopColor="var(--color-body)" />
          <stop offset="100%" stopColor="var(--color-foreground)" />
        </linearGradient>
        <linearGradient id="gunGripGrad" x1="14" y1="36" x2="54" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="color-mix(in srgb, var(--color-body) 85%, var(--color-line))" />
          <stop offset="100%" stopColor="var(--color-foreground)" />
        </linearGradient>
        <linearGradient id="gunNozzleGrad" x1="76" y1="18" x2="116" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--color-body)" />
          <stop offset="100%" stopColor="var(--color-foreground)" />
        </linearGradient>
      </defs>

      {/* Strain-relief cable boot at bottom-left handle base */}
      <path
        d="M20 74 L34 78 L30 92 L16 88 Z"
        fill="var(--color-foreground)"
        stroke="color-mix(in srgb, var(--color-body) 85%, var(--color-line))"
        strokeWidth="1"
      />
      <rect x="17" y="81" width="14" height="3" rx="1.5" transform="rotate(14 17 81)" fill="color-mix(in srgb, var(--color-body) 85%, var(--color-line))" />
      <rect x="15" y="86" width="14" height="3" rx="1.5" transform="rotate(14 15 86)" fill="color-mix(in srgb, var(--color-body) 85%, var(--color-line))" />

      {/* Ergonomic Grip Handle */}
      <path
        d="M36 32 C29 44, 22 60, 19 75 L35 79 C40 66, 47 52, 54 40 Z"
        fill="url(#gunGripGrad)"
        stroke="color-mix(in srgb, var(--color-body) 85%, var(--color-line))"
        strokeWidth="1"
      />

      {/* Inner Trigger / Release Latch */}
      <path
        d="M33 38 C29 47, 26 55, 24 63 L31 64 C34 56, 37 49, 41 42 Z"
        fill="var(--color-foreground)"
        stroke="var(--color-muted)"
        strokeWidth="0.8"
      />

      {/* Upper Housing / Head */}
      <path
        d="M34 26 C36 18, 45 14, 58 15 L84 18 C89 19, 92 24, 91 31 L88 43 C87 48, 82 51, 75 50 L44 45 C36 44, 32 35, 34 26 Z"
        fill="url(#gunBodyGrad)"
        stroke="var(--color-muted)"
        strokeWidth="1.1"
      />

      {/* Specular Ridge Highlight */}
      <path
        d="M42 21 C52 19, 68 20, 82 22"
        stroke="var(--color-line)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Top Release Button */}
      <rect x="52" y="12" width="16" height="5" rx="2.5" fill="var(--color-body)" stroke="var(--color-muted)" strokeWidth="0.8" />

      {/* CCS2 Insertion Nozzle Tip */}
      <path
        d="M87 21 L110 24 C114 25, 116 28, 115 33 L113 40 C112 44, 108 46, 104 45 L84 42 Z"
        fill="url(#gunNozzleGrad)"
        stroke="color-mix(in srgb, var(--color-body) 85%, var(--color-line))"
        strokeWidth="1"
      />
      {/* Nozzle Tip Metallic Collar */}
      <path
        d="M107 24.5 L112 25.2 L110 44.5 L105 43.8 Z"
        fill="var(--color-muted)"
        opacity="0.55"
      />

      {/* Status LED Strip on Gun Body */}
      <rect
        x="48"
        y="29"
        width="22"
        height="4"
        rx="2"
        fill={isCharging ? "var(--color-brand)" : "var(--color-muted)"}
        className="transition-colors duration-300"
      />
      {isCharging ? (
        <rect
          x="46"
          y="27"
          width="26"
          height="8"
          rx="4"
          fill="var(--color-brand)"
          opacity="0.35"
        />
      ) : null}
    </svg>
  );
}
