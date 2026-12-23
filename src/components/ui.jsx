// Small shared building blocks used across pages.

export function Eyebrow({ children, light = false, className = '' }) {
  return <p className={`t-label ${light ? 'text-white' : 'text-sage'} ${className}`}>{children}</p>;
}

// Eyebrow + two-line serif heading. `lines` lets us match the Figma line breaks on desktop.
export function SectionHeading({ eyebrow, lines, as: Tag = 'h2', align = 'left', light = false, className = '' }) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : '';
  return (
    <div className={`flex flex-col gap-5 ${alignCls} ${className}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <Tag className={`t-h2 ${light ? 'text-white' : 'text-ink'}`}>
        {lines.map((l, i) => (
          <span key={i}>
            {l}
            {i < lines.length - 1 && <br className="hidden md:inline" />}
            {i < lines.length - 1 && <span className="md:hidden"> </span>}
          </span>
        ))}
      </Tag>
    </div>
  );
}

export function Divider({ className = '' }) {
  return <hr className={`border-0 h-px bg-line ${className}`} />;
}

export function Photo({ src, alt, className = '', rounded = 'rounded-[20px]', loading = 'lazy' }) {
  return <img src={src} alt={alt} loading={loading} decoding="async" className={`object-cover ${rounded} ${className}`} />;
}

// Thin diagonal arrow used on Explore Ace buttons
export function ArrowIcon({ className = '' }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="M3 15L15 3M7 3h8v8" />
    </svg>
  );
}
