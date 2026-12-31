import { business } from '../data/site.js';

const explore = [
  { label: 'Our Services', href: '/services/' },
  { label: 'Pricing Plans', href: '/#pricing' },
  { label: 'Life At Ace', href: '/life-at-ace/' },
  { label: 'About Us', href: '/about/' },
  { label: 'Contact Us', href: '/contact/' },
];

export default function Footer() {
  return (
    <footer className="bg-sage text-white">
      <div className="container-site flex flex-col gap-14 py-[110px] pb-[83px]">
        {/* Newsletter */}
        <div className="flex flex-col gap-10 xl:flex-row xl:gap-[100px]">
          <div className="flex flex-col gap-5 xl:w-[540px]">
            <p className="t-label">Welcome to Ace Senior Living</p>
            <h2 className="t-h2">Community Stories<br />Worth Sharing</h2>
          </div>
          <form name="newsletter" method="POST" data-netlify="true" action="/thank-you/" className="flex flex-col gap-4 xl:w-[640px] xl:pt-16">
            <input type="hidden" name="form-name" value="newsletter" />
            <div className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input id="newsletter-email" name="email" type="email" required placeholder="Enter Your E-mail" autoComplete="email" className="field sm:flex-1 xl:w-[480px]" />
              <button type="submit" className="btn-sage w-full shrink-0 border border-white/40 sm:w-[148px]">Subscribe</button>
            </div>
            <p className="t-small">Stay Connected With Life At Ace Senior Living</p>
          </form>
        </div>

        <hr className="h-px border-0 bg-line" />

        {/* Navigation */}
        <div className="flex flex-col gap-10 md:flex-row md:justify-between md:gap-[50px]">
          <div className="flex flex-col gap-6 md:w-[480px]">
            <p className="font-serif text-[20px] font-bold leading-[23px] pt-3">Ace Senior Living</p>
            <p className="t-small max-w-[400px]">
              A welcoming retirement community in Port Sydney, inspired by Huntsville. Personalized support, meaningful relationships, and quality living help every resident feel at home.
            </p>
            <p className="t-small">
              {business.social.map((s, i) => (
                <span key={s.label}>
                  <a href={s.href} className="hover:underline">{s.label}</a>
                  {i < business.social.length - 1 && ' | '}
                </span>
              ))}
            </p>
          </div>
          <FooterLinks title="Explore" links={explore} />
        </div>

        <hr className="h-px border-0 bg-line" />

        <div className="flex flex-col gap-2 t-small md:flex-row md:justify-between">
          <p>Copyright © 2026 Ace Senior Living. All Rights Reserved.</p>
          <p>Comfort. Connection. A Place To Call Home.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }) {
  return (
    <div className="flex flex-col gap-3 xl:w-[160px]">
      <h3 className="t-h4">{title}</h3>
      <ul className="flex flex-col gap-3">
        {links.map((l) => (
          <li key={l.label}><a href={l.href} className="t-small hover:underline">{l.label}</a></li>
        ))}
      </ul>
    </div>
  );
}
