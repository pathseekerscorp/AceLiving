import { useState } from 'react';
import { nav } from '../data/site.js';

// Transparent header that sits over the hero / page banner.
// Hydrated on the client only for the mobile menu toggle.
export default function Header({ current = '/' }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="container-site flex items-center justify-between pt-6">
        <a href="/" className="font-serif text-[20px] font-bold leading-[23px] text-white" aria-label="Ace Senior Living, homepage">
          Ace Senior<br />Living
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-[30px]">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={current === item.href ? 'page' : undefined}
                  className="t-label text-white decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="/contact/#tour" className="btn-dark hidden w-[190px] lg:inline-flex">Book A Visit Now</a>

        <button
          type="button"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white lg:hidden"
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

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="container-site mt-4 lg:hidden">
          <ul className="flex flex-col gap-1 rounded-[20px] bg-white p-4 shadow-xl">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} aria-current={current === item.href ? 'page' : undefined} className="block rounded-xl px-4 py-3 t-label text-ink hover:bg-cream aria-[current=page]:text-sage">
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a href="/contact/#tour" className="btn-sage w-full">Book A Visit Now</a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
