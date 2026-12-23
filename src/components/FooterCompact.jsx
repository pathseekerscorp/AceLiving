// Slim footer used on the Home in Muskoka page (per mockup).
const links = [
  { label: 'About Us', href: '/about/' },
  { label: 'Home in Muskoka', href: '/locations/muskoka/' },
  { label: 'Contact Us', href: '/contact/' },
];

export default function FooterCompact() {
  return (
    <footer className="bg-forest text-white">
      <div className="container-x py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-3">
            <p className="font-serif text-[24px] leading-[30px]">Ace Senior Living</p>
            <p className="font-sans text-[15px] leading-[24px] text-white/90">Comfort. Connection. A place to call home.</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-4 gap-y-2 font-sans text-[15px]">
              {links.map((l) => (
                <li key={l.label}><a href={l.href} className="hover:underline">{l.label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
        <hr className="my-6 h-px border-0 bg-white/25" />
        <p className="font-sans text-[13px] text-white/90">© 2026 Ace Senior Living.</p>
      </div>
    </footer>
  );
}
