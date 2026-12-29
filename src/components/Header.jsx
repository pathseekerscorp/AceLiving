import { useEffect, useRef, useState } from 'react';
import { nav as defaultNav } from '../data/site.js';
import { ArrowIcon } from './ui.jsx';

// Site header. Hydrated on the client for the mobile menu and dropdowns.
//   theme="dark"  (default) transparent, white text, sits over the hero / page banner
//   theme="light" white bar with a bottom border (Home in Muskoka, About Us); `bookHref` sets its "Book a Visit" link
// Nav items with `children` render as a dropdown (e.g. Locations > Home in Muskoka).
export default function Header({ current = '/', theme = 'dark', items = defaultNav, bookHref = '#tour' }) {
  const [open, setOpen] = useState(false);
  const light = theme === 'light';
  const container = light ? 'container-x' : 'container-site';
  const isActive = (item) => item.href === current || item.children?.some((c) => c.href === current);

  const linkCls = light
    ? 'border-b-2 border-transparent pb-1.5 font-sans text-[16px] text-ink hover:text-sage aria-[current=page]:border-sage aria-[current=page]:font-semibold aria-[current=page]:text-sage'
    : 't-label text-white decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline';

  return (
    <header className={light ? 'relative z-30 border-b border-line bg-white' : 'absolute inset-x-0 top-0 z-30'}>
      <div className={`${container} flex items-center justify-between gap-3 ${light ? 'py-4 md:py-5' : 'pt-6'}`}>
        <a href="/" className={`font-serif text-[20px] font-bold leading-[23px] md:text-[22px] md:leading-[26px] ${light ? 'text-sage' : 'text-white'}`} aria-label="Ace Senior Living, homepage">
          Ace Senior<br />Living
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-[30px]">
            {items.map((item) => (
              <li key={item.label} className="relative">
                {item.children ? (
                  <Dropdown item={item} active={isActive(item)} current={current} light={light} linkCls={linkCls} />
                ) : (
                  <a href={item.href} aria-current={isActive(item) ? 'page' : undefined} className={linkCls}>{item.label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {light ? (
            <a href={bookHref} className="btn-sage h-11 gap-3 px-5 text-[15px] md:h-14 md:gap-5 md:px-7 md:text-[16px]">
              Book a Visit <ArrowIcon />
            </a>
          ) : (
            <a href="/contact/#tour" className="btn-dark hidden w-[190px] lg:inline-flex">Book A Visit Now</a>
          )}

          <button
            type="button"
            className={`inline-flex items-center justify-center rounded-full lg:hidden ${light ? 'h-11 w-11 text-ink hover:bg-cream' : 'h-12 w-12 bg-ink text-white'}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M5 5l12 12M17 5L5 17" /> : <path d="M3 6h16M3 11h16M3 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className={`${container} lg:hidden ${light ? 'absolute inset-x-0 top-full pb-4' : 'mt-4'}`}>
          <ul className="flex flex-col gap-1 rounded-[20px] bg-white p-4 shadow-xl">
            {items.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <>
                    <p className="px-4 pb-1 pt-3 font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">{item.label}</p>
                    <ul>
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <a href={c.href} aria-current={current === c.href ? 'page' : undefined} className="block rounded-xl py-3 pl-8 pr-4 t-label text-ink hover:bg-cream aria-[current=page]:text-sage">{c.label}</a>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <a href={item.href} aria-current={current === item.href ? 'page' : undefined} className="block rounded-xl px-4 py-3 t-label text-ink hover:bg-cream aria-[current=page]:text-sage">
                    {item.label}
                  </a>
                )}
              </li>
            ))}
            {!light && (
              <li className="pt-2">
                <a href="/contact/#tour" className="btn-sage w-full">Book A Visit Now</a>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}

// Desktop dropdown: opens on hover, click or keyboard; closes on Escape or clicking outside.
function Dropdown({ item, active, current, light, linkCls }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const id = `menu-${item.label.toLowerCase().replace(/\W+/g, '-')}`;

  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <div ref={ref} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-current={active ? 'page' : undefined}
        onClick={() => setOpen(!open)}
        className={`inline-flex items-center gap-1.5 ${linkCls}`}
      >
        {item.label}
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className={`transition-transform ${open ? 'rotate-180' : ''}`}>
          <path d="M2.5 4.5L6 8l3.5-3.5" />
        </svg>
      </button>
      {/* pt-3 bridges the gap so the menu doesn't close while the mouse moves down */}
      <div id={id} hidden={!open} className="absolute left-1/2 top-full z-40 -translate-x-1/2 pt-3">
        <ul className={`min-w-[210px] rounded-xl bg-white p-2 shadow-xl ${light ? 'border border-line' : ''}`}>
          {item.children.map((c) => (
            <li key={c.href}>
              <a
                href={c.href}
                aria-current={current === c.href ? 'page' : undefined}
                className="block rounded-lg px-4 py-3 font-sans text-[16px] text-ink hover:bg-cream hover:text-sage aria-[current=page]:font-semibold aria-[current=page]:text-sage"
              >
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
