/** GoldenCalf 金牛 IP 标志 —— 几何化金牛头像。 */
export function GoldenCalfLogo({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="gc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe08a" />
          <stop offset="45%" stopColor="#e6b422" />
          <stop offset="100%" stopColor="#b8860b" />
        </linearGradient>
        <radialGradient id="gc-shine" cx="0.5" cy="0.35" r="0.7">
          <stop offset="0%" stopColor="#fff3cf" />
          <stop offset="100%" stopColor="#e6b422" />
        </radialGradient>
      </defs>
      {/* 牛角 */}
      <path
        d="M14 22 C6 16 6 8 9 6 C12 10 18 14 22 18 Z"
        fill="url(#gc-gold)"
        stroke="#9c6f08"
        strokeWidth="1.2"
      />
      <path
        d="M50 22 C58 16 58 8 55 6 C52 10 46 14 42 18 Z"
        fill="url(#gc-gold)"
        stroke="#9c6f08"
        strokeWidth="1.2"
      />
      {/* 牛脸 */}
      <path
        d="M32 14 C44 14 50 22 50 34 C50 47 42 56 32 56 C22 56 14 47 14 34 C14 22 20 14 32 14 Z"
        fill="url(#gc-shine)"
        stroke="#9c6f08"
        strokeWidth="1.4"
      />
      {/* 口鼻 */}
      <ellipse cx="32" cy="44" rx="11" ry="8" fill="#caa028" />
      <circle cx="27" cy="44" r="1.6" fill="#7a5606" />
      <circle cx="37" cy="44" r="1.6" fill="#7a5606" />
      {/* 眼睛 */}
      <circle cx="25" cy="32" r="2.6" fill="#3b2a06" />
      <circle cx="39" cy="32" r="2.6" fill="#3b2a06" />
      <circle cx="25.8" cy="31.2" r="0.9" fill="#fff" />
      <circle cx="39.8" cy="31.2" r="0.9" fill="#fff" />
      {/* 额前吉祥点 */}
      <circle cx="32" cy="24" r="2.2" fill="#c0392b" />
    </svg>
  );
}
