type IconProps = {
  name: string;
  className?: string;
};

const paths: Record<string, React.ReactNode> = {
  teacher: (
    <>
      <path d="M12 3 2 8l10 5 10-5-10-5Z" />
      <path d="M6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5" />
      <path d="M22 8v6" />
    </>
  ),
  campus: (
    <>
      <path d="M3 21h18" />
      <path d="M5 21V8l7-5 7 5v13" />
      <path d="M9 21v-6h6v6" />
      <path d="M9 9h.01M15 9h.01M9 13h.01M15 13h.01" />
    </>
  ),
  culture: (
    <>
      <path d="M12 3v18" />
      <path d="M5 7c2 1.5 5 2 7 2s5-.5 7-2" />
      <path d="M7 21h10" />
      <path d="M5 7 4 4m15 3 1-3" />
    </>
  ),
  confidence: (
    <>
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
      <circle cx="12" cy="12" r="4.5" />
    </>
  ),
  certificate: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M7 8h10M7 11h6" />
      <circle cx="16.5" cy="16.5" r="2.5" />
      <path d="m15.5 18.5-1 3.5 2-1 2 1-1-3.5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2 4 5.5v5c0 5 3.5 9 8 11.5 4.5-2.5 8-6.5 8-11.5v-5L12 2Z" />
      <path d="m8.5 11.5 2.5 2.5 4.5-4.5" />
    </>
  ),
  camp: (
    <>
      <path d="m12 4 9 16H3l9-16Z" />
      <path d="m12 12 3.5 8h-7L12 12Z" />
    </>
  ),
  language: (
    <>
      <path d="M4 5h9M8.5 3v2M6 8.5C7 11 9.5 13.5 12 15" />
      <path d="M11.5 8.5C10.5 11 8 13.5 5.5 15" />
      <path d="m13 21 4.5-10L22 21M14.5 17.5h6" />
    </>
  ),
  trip: (
    <>
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5 0 1 .4 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.6 1.3.4l.5-.2c.4-.3.6-.7.5-1.3Z" />
    </>
  ),
  friends: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.5-3.5 3-5.5 6.5-5.5s6 2 6.5 5.5" />
      <path d="M16 5.5a3 3 0 0 1 0 5.5M18.5 14.5c1.8.8 2.8 2.3 3 4.5" />
    </>
  ),
  coordinator: (
    <>
      <circle cx="12" cy="7.5" r="3.5" />
      <path d="M5 20c.6-3.8 3.2-6 7-6s6.4 2.2 7 6" />
      <path d="M12 14v3M10.5 20h3" />
    </>
  ),
  lecture: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="1.5" />
      <path d="M7 8h6M7 11h4" />
      <path d="M8 20l4-4 4 4" />
    </>
  ),
  dorm: (
    <>
      <path d="M3 20V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14" />
      <path d="M2 20h20" />
      <path d="M6 12h12v8" />
      <path d="M6 16h12" />
    </>
  ),
  library: (
    <>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z" />
      <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
      <path d="M9 7h7" />
    </>
  ),
  canteen: (
    <>
      <path d="M5 3v7c0 1 .7 2 2 2s2-1 2-2V3" />
      <path d="M7 3v18" />
      <path d="M17 3c-1.5 1.5-2.5 4-2.5 6.5 0 1.5 1 2.5 2.5 2.5v9" />
    </>
  ),
  school: (
    <>
      <path d="M3 21h18M5 21V10l7-6 7 6v11" />
      <path d="M10 21v-5h4v5" />
    </>
  ),
  university: (
    <>
      <path d="M2 9 12 4l10 5-10 5L2 9Z" />
      <path d="M5 11.5V17c0 1.5 3 3 7 3s7-1.5 7-3v-5.5" />
    </>
  ),
  beginner: (
    <>
      <path d="M12 20c-4 0-7-3-7-7 0-5 4-9 9-9 1 3-1 5-3 6 3 0 5 2 5 5 0 3-2 5-4 5Z" />
      <path d="M9 13c0 3 1.5 5.5 3 7" />
    </>
  ),
  abroad: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 4 5.5 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.5-4-9s1.5-6.5 4-9Z" />
    </>
  ),
  parent: (
    <>
      <circle cx="9" cy="6.5" r="3" />
      <circle cx="17" cy="9" r="2.2" />
      <path d="M3 20c.4-3.5 2.6-5.5 6-5.5 2 0 3.6.7 4.7 1.9" />
      <path d="M13.5 20c.3-2.6 1.8-4 3.5-4s3.2 1.4 3.5 4" />
    </>
  ),
  group: (
    <>
      <circle cx="7.5" cy="8" r="3" />
      <circle cx="16.5" cy="8" r="3" />
      <path d="M2 20c.4-3.2 2.4-5 5.5-5s5.1 1.8 5.5 5" />
      <path d="M13.7 15.6c.8-.4 1.7-.6 2.8-.6 3.1 0 5.1 1.8 5.5 5" />
    </>
  ),
  briefing: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </>
  ),
  partner: (
    <>
      <path d="m12 6-3.5 3.5a2.1 2.1 0 0 0 3 3L14 10" />
      <path d="m7 5-4 4 4.5 4.5M17 5l4 4-5 5-2-1.5" />
      <path d="m9 16 2 2M11.5 18.5 13 20" />
    </>
  ),
  emergency: (
    <>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </>
  ),
  schedule: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" />
      <path d="m9 15 2 2 4-4" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21c4-4.5 7-8 7-11.5A7 7 0 0 0 5 9.5C5 13 8 16.5 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  plane: (
    <>
      <path d="M10.5 13.5 3 11l1.5-1.5L10 10l4-4.5c.6-.6 1.6-.6 2 0 .4.4.4 1.4 0 2L11.5 12l.5 5.5L10.5 19l-2.5-7.5" />
      <path d="m4 20 3-1" />
    </>
  ),
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  check: <path d="m4 12.5 5 5L20 6.5" />,
  spark: (
    <>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
    </>
  ),
};

export default function Icon({ name, className = "h-6 w-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {paths[name] ?? <circle cx="12" cy="12" r="9" />}
    </svg>
  );
}
