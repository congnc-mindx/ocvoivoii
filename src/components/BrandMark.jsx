// Logo con ốc của Ocvoivoii: vỏ đỏ ghế nhựa, xoắn phấn trắng, thân phấn vàng.
export default function BrandMark({ className = "h-9 w-9" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className={className}
      fill="none"
    >
      <path
        d="M4.5 26.5c-.6-2.6.8-4 3-4h16.8c2.6 0 4 1.6 3.6 4z"
        fill="#f6da6b"
      />
      <path
        d="M7 22.5 5.2 16.4M9.4 22.5l.4-6.3"
        stroke="#f6da6b"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="5" cy="15.8" r="1.3" fill="#f6da6b" />
      <circle cx="9.9" cy="15.6" r="1.3" fill="#f6da6b" />
      <circle cx="19" cy="14.5" r="8.5" fill="#d93a22" />
      <path
        d="M19 14.5a1.4 1.4 0 0 1 2.8 0 2.8 2.8 0 0 1-5.6 0 4.2 4.2 0 0 1 8.4 0 5.6 5.6 0 0 1-11.2 0"
        stroke="#f5f6ef"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Wordmark({ className = "" }) {
  return (
    <span
      className={`font-display text-[1.65rem] leading-none font-extrabold text-white ${className}`}
    >
      Ocvoivoii
    </span>
  );
}
