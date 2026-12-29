import { nav } from '../data/site.js';

// Dark footer from the About Us redesign (Dec 2026): brand + blurb on the left, page links on the right.
// Dropdown groups (e.g. Locations) link to their first page.
const links = nav.map((n) => ({ label: n.label, href: n.href ?? n.children[0].href }));

export default function FooterSimple() {
  return (
    <footer className="bg-forest text-white">
      <div className="container-x pb-8 pt-10 md:pt-12">
        <div className="grid gap-8 md:grid-cols-2 md:gap-14">
          <div className="flex flex-col gap-4">
            <p className="font-serif text-[26px] leading-[34px] md:text-[32px] md:leading-[40px]">Ace Senior Living</p>
            <p className="max-w-[470px] font-sans text-[16px] leading-[25px] md:text-[18px] md:leading-[27px]">
              A welcoming retirement community in Port Sydney, Muskoka, where seniors can enjoy independence, companionship and dependable care.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex max-w-[340px] flex-wrap gap-x-4 gap-y-1 font-sans text-[16px] leading-[24px] md:text-[18px] md:leading-[26px]">
              {links.map((l) => (
                <li key={l.label}><a href={l.href} className="hover:underline underline-offset-4">{l.label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
        <hr className="my-6 h-px border-0 bg-white/30 md:mt-10" />
        <p className="font-sans text-[13px] text-white/90 md:text-[14px]">
          <span className="md:hidden">© 2026 Ace Senior Living.</span>
          <span className="hidden md:inline">Copyright © 2026 Ace Senior Living. All Rights Reserved.</span>
        </p>
      </div>
    </footer>
  );
}
