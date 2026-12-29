// Building blocks for the Home in Muskoka page (/locations/muskoka/).
import { ArrowIcon } from './ui.jsx';

// Set to false once the stock photos are swapped for real Ace photography.
export const SHOW_REFERENCE_LABELS = true;

export function SectionIntro({ eyebrow, title, text, align = 'center', light = false, as: Tag = 'h2' }) {
  const center = align === 'center';
  return (
    <div className={`flex flex-col gap-4 ${center ? 'md:mx-auto md:max-w-[760px] md:text-center' : ''}`}>
      <p className={`x-eyebrow ${light ? 'text-white' : ''}`}>{eyebrow}</p>
      <Tag className={`x-h2 ${light ? 'text-white' : ''}`}>{title}</Tag>
      {text && <p className={`x-body ${light ? 'text-white' : ''}`}>{text}</p>}
    </div>
  );
}

export function XButton({ href, children, variant = 'solid', className = '' }) {
  const base = 'inline-flex h-14 items-center justify-center gap-5 rounded-full px-[26px] font-sans text-[16px] font-semibold transition-colors whitespace-nowrap';
  const styles = variant === 'solid'
    ? 'bg-sage text-white hover:bg-[#46594a]'
    : 'border border-sage/60 bg-white text-ink hover:border-sage';
  return (
    <a href={href} className={`${base} ${styles} ${className}`}>
      {children} <ArrowIcon />
    </a>
  );
}

// Stock photo with the optional "Illustrative photography" label in the corner.
export function RefPhoto({ src, alt, className = '', rounded = 'rounded-xl', eager = false }) {
  return (
    <div className={`relative overflow-hidden ${rounded} ${className}`}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchpriority={eager ? 'high' : undefined} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      {SHOW_REFERENCE_LABELS && (
        <span className="absolute bottom-2.5 left-2.5 rounded bg-white/95 px-2 py-0.5 font-sans text-[11px] leading-[16px] text-ink">
          Illustrative photography · Ace website reference
        </span>
      )}
    </div>
  );
}

// Dashed box shown where the client still owes us a photo.
export function PendingPhoto({ label, className = '', rounded = 'rounded-lg' }) {
  return (
    <div role="img" aria-label={`${label} photo coming soon`} className={`flex items-center justify-center ${rounded} border border-dashed border-pending-line bg-pending px-4 text-center font-sans text-[15px] leading-[24px] text-sage md:text-[17px] md:leading-[26px] ${className}`}>
      <span>{label}<br />Client photo pending</span>
    </div>
  );
}

export function CheckList({ items }) {
  return (
    <ul className="flex flex-col">
      {items.map((it) => (
        <li key={it} className="flex gap-3 border-b border-line py-[11px] font-sans text-[16px] leading-[22px] text-ink">
          <span aria-hidden="true" className="font-semibold text-sage">✓</span>
          {it}
        </li>
      ))}
    </ul>
  );
}

// Divider-style accordion (native <details>, no JS needed).
export function XFaq({ items }) {
  return (
    <div className="mx-auto max-w-[950px]">
      {items.map((f, i) => (
        <details key={f.q} open={i === 0} className="group border-b border-border py-6">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-sans text-[17px] font-semibold leading-[24px] text-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="text-[22px] font-semibold leading-none text-sage group-open:hidden">+</span>
            <span aria-hidden="true" className="hidden text-[22px] font-semibold leading-none text-sage group-open:inline">−</span>
          </summary>
          <p className="mt-6 x-body">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
