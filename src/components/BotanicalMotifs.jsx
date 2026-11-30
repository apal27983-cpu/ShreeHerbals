/**
 * Delicate inline SVG botanical motifs & dividers matching Shree Herbals palette.
 */
export function BotanicalSprig({ className = "w-8 h-8 text-[#87947A]" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 54V12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M32 42C24 41 18 35 16 28C23 28 29 33 32 42Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M32 34C40 33 46 27 48 20C41 20 35 25 32 34Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M32 23C26 21 22 16 21 10C27 11 31 16 32 23Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="9" r="2" fill="#B89A62" />
    </svg>
  );
}

export function BotanicalDivider({ className = "" }) {
  return (
    <div
      className={`flex items-center justify-center gap-4 my-2 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-[#B89A62]/45" />
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#87947A]"
      >
        <path
          d="M12 21V5M12 15C8.5 14.5 6 12 5.5 8.5C9 8.5 11.5 11 12 15ZM12 11C15.5 10.5 18 8 18.5 4.5C15 4.5 12.5 7 12 11Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="h-px w-12 bg-[#B89A62]/45" />
    </div>
  );
}

export function BotanicalCornerCorner({ className = "" }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 168C32 110 78 58 164 22"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeDasharray="3 5"
      />
      <path
        d="M52 108C34 102 22 86 20 68C38 72 50 86 52 108Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M90 70C82 52 86 34 98 22C108 36 106 54 90 70Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M78 82C96 86 114 78 126 64C112 56 92 64 78 82Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}
