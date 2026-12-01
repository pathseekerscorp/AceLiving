import { business } from '../data/site.js';

const explore = [
  { label: 'About Us', href: '/about/' },
  { label: 'Our Services', href: '/services/' },
  { label: 'Pricing Plans', href: '/#pricing' },
  { label: 'Why Choose Us', href: '/about/#why' },
  { label: 'Life At Ace', href: '/life-at-ace/' },
];
const care = [
  { label: 'Personal Care', href: '/services/' },
  { label: '24/7 Care', href: '/services/' },
  { label: 'Medication Support', href: '/services/' },
  { label: 'Schedule A Tour', href: '/contact/#tour' },
  { label: 'Contact Us', href: '/contact/' },
];
const gallery = [
  { src: '/images/care-1.png', alt: 'Caregiver supporting a resident' },
  { src: '/images/care-2.png', alt: 'Staff member with a resident' },
  { src: '/images/life-1.png', alt: 'Residents enjoying an activity' },
  { src: '/images/life-3.png', alt: 'Residents sharing a meal' },
  { src: '/images/life-2.png', alt: 'Residents staying active' },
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
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 xl:flex xl:gap-[50px]">
          <div className="col-span-2 flex flex-col gap-6 md:col-span-4 xl:w-[480px]">
            <p className="font-serif text-[20px] font-bold leading-[23px] pt-3">Ace Senior Living</p>
            <p className="t-small max-w-[400px]">
              A warm and supportive senior living community focused on comfort, care and meaningful connections. Here, every resident is valued, respected and at home.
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
          <FooterLinks title="Our Care" links={care} />
          <div className="col-span-2 flex flex-col gap-6 xl:w-[330px]">
            <h3 className="t-h4">Gallery</h3>
            <div className="grid w-[318px] max-w-full grid-cols-3 gap-3">
              {gallery.map((g) => (
                <img key={g.src} src={g.src} alt={g.alt} loading="lazy" className="h-16 w-full rounded object-cover" />
              ))}
            </div>
          </div>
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
