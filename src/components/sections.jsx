// Page sections. Several are shared between Homepage, About and Services,
// exactly as they repeat in the Figma file.
import { SectionHeading, Divider, Photo, Eyebrow } from './ui.jsx';
import { services, business } from '../data/site.js';

/* ---------- Inner page banner (About, Services, Contact, Life at Ace) ---------- */
export function PageBanner({ title, crumb }) {
  return (
    <section className="relative flex h-[336px] items-end justify-center overflow-hidden pb-[87px] text-white">
      <img src="/images/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" fetchpriority="high" />
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(20,33,23,0.82)] to-[rgba(83,107,85,0.87)]" />
      <div className="relative flex flex-col items-center gap-[22px] px-5 text-center">
        <h1 className="t-h1">{title}</h1>
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 rounded-[30px] bg-white/12 px-6 py-1 t-label text-[16px] md:text-[18px]">
            <li><a href="/" className="hover:underline">Homepage</a></li>
            <li aria-hidden="true">&gt;</li>
            <li aria-current="page">{crumb}</li>
          </ol>
        </nav>
      </div>
    </section>
  );
}

/* ---------- About intro (Homepage + About) ---------- */
// Homepage and About share this layout; copy and photos differ per page.
const ABOUT_HIGHLIGHTS = [
  { t: 'Personalized Support', d: 'Professional care available around the clock.' },
  { t: 'Independent Living', d: 'Comfort, confidence, and care when needed.' },
];
export function AboutIntro({ headingAs = 'h2', paragraphs, images, statNote, highlights = ABOUT_HIGHLIGHTS }) {
  return (
    <section className="container-site grid gap-12 lg:grid-cols-2 lg:gap-[50px]">
      <div className="relative mx-auto h-[460px] w-full max-w-[615px] sm:h-[576px]">
        <Photo src={images[0]} alt="Smiling senior resident with a caregiver" className="absolute right-0 top-0 h-[400px] w-[68%] sm:h-[500px] sm:w-[400px]" />
        <Photo src={images[1]} alt="Resident and caregiver sharing a moment" className="absolute bottom-0 left-0 h-[250px] w-[58%] sm:h-[315px] sm:w-[338px]" />
        <div className="absolute left-0 top-0 flex h-[150px] w-[200px] flex-col gap-6 rounded-[20px] bg-sage p-6 text-white">
          <span className="t-h3" aria-hidden="true">✧</span>
          <p className="t-h5">A Place To Feel<br />Truly At Home</p>
        </div>
      </div>
      <div className="flex flex-col gap-7">
        <SectionHeading as={headingAs} eyebrow="About Us" lines={['Every Senior Deserves', 'A Place To Call Home']} />
        {paragraphs.map((p) => <p key={p} className="t-body text-muted">{p}</p>)}
        <Divider />
        <div className="flex flex-col gap-8 sm:flex-row sm:gap-[30px]">
          <div className="flex shrink-0 flex-col gap-2 sm:w-[200px]">
            <p className="t-hero text-ink">24h</p>
            <p className="t-label">Support Every Day</p>
            {statNote && <p className="t-small text-muted">{statNote}</p>}
          </div>
          <div className="flex flex-col gap-[30px]">
            {highlights.map((h) => (
              <div key={h.t} className="flex flex-col gap-1.5">
                <h3 className="t-h5">{h.t}</h3>
                <p className="t-small text-muted">{h.d}</p>
              </div>
            ))}
          </div>
        </div>
        <Divider />
        <div className="flex flex-wrap items-center gap-[30px]">
          <a href="/about/" className="btn-sage w-[170px]">Read More&nbsp;&nbsp;→</a>
          <div className="flex items-center gap-[30px]">
            <Photo src="/images/care-team.jpg" alt="" rounded="rounded-full" className="h-[70px] w-[70px]" />
            <div className="flex flex-col gap-[3px]">
              <p className="t-h5">Our Care Team</p>
              <p className="t-small text-sage">Here For You</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Service cards ---------- */
// variant "home": white card + PNG icon (Homepage)
// variant "compact" / "large": grey card + SVG badge (About = compact, Services = large)
export function ServiceCard({ service, variant = 'home' }) {
  if (variant === 'home') {
    return (
      <article className="flex flex-col items-center gap-[18px] rounded-[20px] bg-white px-[18px] pb-9 pt-[18px] text-center xl:h-[500px]">
        <Photo src={service.image} alt="" rounded="rounded-[18px]" className="h-[190px] w-full" />
        <img src={service.homeIcon} alt="" className="h-[82px] w-16 object-contain" loading="lazy" />
        <h3 className="t-h4">{service.title}</h3>
        <p className="t-small text-muted">{service.text}</p>
      </article>
    );
  }
  const large = variant === 'large';
  return (
    <article className={`flex flex-col gap-4 rounded-[24px] bg-card p-5 text-center ${large ? 'xl:h-[542px]' : 'xl:h-[500px]'}`}>
      <div className={`relative w-full ${large ? 'h-[272px]' : 'h-[220px]'}`}>
        <Photo src={service.image} alt="" className={`w-full ${large ? 'h-[240px]' : 'h-[180px]'}`} />
        <div className={`absolute left-1/2 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full border-[5px] border-white bg-sage ${large ? 'top-[200px]' : 'top-[140px]'}`}>
          <img src={service.badge} alt="" width="40" height="40" />
        </div>
      </div>
      <h3 className={large ? 't-h3 leading-[35px]' : 'font-serif font-bold text-[22px] leading-[30px]'}>{service.title}</h3>
      <p className="font-sans text-[18px] leading-[24px] text-muted">{service.text}</p>
    </article>
  );
}

export function ServicesOverview({ variant = 'home' }) {
  const bg = 'bg-cream';
  return (
    <section className={`${bg} py-[100px] lg:py-[120px]`}>
      <div className="container-site flex flex-col items-center gap-[60px]">
        <div className="flex flex-col items-center gap-6">
          <SectionHeading align="center" eyebrow="Services & Care" lines={['Personalized Support', 'For Every Stage']} className="max-w-[680px]" />
        </div>
        <div className="grid w-full gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {services.slice(0, 4).map((s) => <ServiceCard key={s.title} service={s} variant={variant} />)}
        </div>
        <p className="w-full max-w-[620px] rounded-full bg-white p-4 text-center t-small text-ink">
          Support That Respects Your Independence,&nbsp; <a href="/services/" className="font-semibold text-sage underline underline-offset-4">View All Services</a>
        </p>
      </div>
    </section>
  );
}

/* ---------- Why choose us ---------- */
export function WhyChooseUs() {
  return (
    <section id="why" className="container-site grid gap-12 lg:grid-cols-2 lg:gap-[50px]">
      <Photo src="/images/why.jpg" alt="Resident and caregiver smiling together with flowers" className="h-[420px] w-full sm:h-[560px] lg:h-[700px]" />
      <div className="flex flex-col gap-7">
        <SectionHeading eyebrow="Why Choose Us" lines={['Compassionate Care,', 'Meaningful Connections']} />
        <p className="t-body text-muted">Inspired by Huntsville’s beauty and community, we bring personalized care, meaningful relationships, and quality living together.</p>
        <div className="flex flex-col gap-6 sm:flex-row">
          <div className="flex shrink-0 flex-col gap-3 rounded-[20px] bg-cream p-6 sm:w-[250px]">
            <p className="t-hero">24/7</p>
            <p className="t-h5">Professional Support</p>
            <Divider />
            <p className="t-h3 text-sage" aria-hidden="true">✦ ✦ ✦ ✦ ✦</p>
            <p className="t-small">Care When You Need It</p>
          </div>
          <div className="flex flex-col gap-6">
            <h3 className="t-h5">Personalized Care Plans</h3>
            <p className="t-body text-muted">Support shaped around your needs, preferences, and goals.</p>
            <Divider />
            <p className="t-label">Independence &amp; Dignity</p>
            <div className="h-2 w-full rounded bg-cream" aria-hidden="true">
              <div className="h-2 w-[98%] rounded bg-sage" />
            </div>
            <a href="/about/" className="btn-sage w-[160px]">Learn More</a>
          </div>
        </div>
        <Divider />
        <p className="t-small text-muted">
          Have questions about our senior care plans?&nbsp; <a href="/contact/#tour" className="font-semibold text-sage underline underline-offset-4">Schedule a Visit</a>
        </p>
      </div>
    </section>
  );
}

/* ---------- Our purpose: mission + vision cards ---------- */
export function Purpose() {
  const cards = [
    { title: 'Our Mission', sub: 'Care With Compassion', img: '/images/avatar-3.jpg', text: 'We are committed to delivering exceptional care that enriches the lives of seniors. Through compassionate support, personalized attention, and outstanding service, we create a welcoming community where every resident feels valued, respected, and at home.' },
    { title: 'Our Vision', sub: 'A True Sense Of Home', img: '/images/avatar-2.jpg', text: 'Inspired by Huntsville’s natural beauty and close-knit community, we created a welcoming retirement residence that supports independence and offers professional care when needed. We help residents live confidently, comfortably, and with purpose every day.' },
  ];
  return (
    <section className="bg-sage py-[100px] lg:py-[120px]">
      <div className="container-site flex flex-col items-center gap-14">
        <SectionHeading align="center" light eyebrow="Our Purpose" lines={['Care That Feels', 'Truly Like Home']} className="max-w-[740px]" />
        <div className="grid w-full gap-6 lg:grid-cols-2">
          {cards.map((c) => (
            <article key={c.title} className="flex flex-col items-center gap-6 rounded-[20px] bg-white p-8 text-center md:p-10">
              <p className="t-body">{c.text}</p>
              <Photo src={c.img} alt="" rounded="rounded-full" className="h-[70px] w-[70px]" />
              <h3 className="t-h5 text-sage">{c.title}</h3>
              <p className="t-small -mt-3 text-muted">{c.sub}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Values ---------- */
const VALUES_DEFAULT = [
  { t: 'Compassion & Respect', d: 'Kindness and empathy, with respect for each person’s choices and life story.' },
  { t: 'Excellence & Integrity', d: 'High standards of care, delivered with honesty and professionalism.' },
  { t: 'Community & Quality of Life', d: 'Meaningful relationships nurture belonging, joy, purpose, and wellness.' },
];
export function Values({
  values = VALUES_DEFAULT,
  intro,
  images = ['/images/values-photo-1.jpg', '/images/values-photo-2.jpg'],
  padNumbers = true,
}) {
  return (
    <section className="container-site grid gap-12 lg:grid-cols-2 lg:gap-[50px]">
      <div className="relative h-[460px] w-full max-w-[615px] sm:h-[550px]">
        <Photo src={images[0]} alt="Caregiver supporting a senior resident" className="absolute left-0 top-0 h-full w-[80%]" />
        <Photo src={images[1]} alt="Caregiver talking with a smiling resident" className="absolute bottom-5 right-0 h-[200px] w-[35%] border-4 border-white sm:h-[245px] sm:w-[215px]" />
      </div>
      <div className="flex flex-col gap-7">
        <SectionHeading eyebrow="Our Values" lines={['Values That Guide', 'Our Care Every Day']} />
        {intro && <p className="t-body text-muted">{intro}</p>}
        <ol className="flex flex-col gap-7">
          {values.map((v, i) => (
            <li key={v.t} className="flex gap-5">
              <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-sage t-h3 text-white">{padNumbers ? String(i + 1).padStart(2, '0') : i + 1}</span>
              <div className="flex flex-1 flex-col gap-2 rounded-[18px] bg-cream p-6">
                <h3 className="t-h5">{v.t}</h3>
                <p className="t-small">{v.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Pricing ---------- */
export function Pricing({ image = '/images/pricing-photo.jpg' }) {
  const plans = [
    { name: 'Private Suites', sub: 'Private Comfort & Personalized Support', items: ['Housekeeping & Laundry', '24/7 Professional Staff', 'Three Meals & Daily Snacks', 'Wellness Programs'] },
    { name: 'Shared Suites', sub: 'Comfortable Living & A Sense Of Community', items: ['Housekeeping & Laundry', 'Emergency Response Systems', 'Social & Recreation Programs', 'Building Maintenance'] },
  ];
  return (
    <section id="pricing" className="relative overflow-hidden bg-sage py-[100px] lg:py-[120px]">
      <img src={image} alt="" loading="lazy" className="absolute inset-y-0 right-0 hidden h-full w-[45%] object-cover lg:block" />
      <div className="container-site relative flex flex-col gap-14">
        <SectionHeading light eyebrow="Suites & Pricing" lines={['Personalized Living,', 'Pricing To Be Decided']} className="max-w-[750px]" />
        <div className="grid gap-5 md:grid-cols-2 lg:max-w-[832px]">
          {plans.map((p) => (
            <article key={p.name} className="flex flex-col gap-5 rounded-[24px] bg-white px-2.5 pb-2.5 pt-10">
              <div className="flex flex-col gap-[18px] p-5">
                <div className="flex items-start justify-between gap-2.5">
                  <h3 className="t-h4">{p.name}</h3>
                  <p className="t-label text-sage">Details Soon</p>
                </div>
                <p className="t-h2 text-sage">TBD</p>
                <p className="t-small text-muted">{p.sub}</p>
              </div>
              <div className="flex flex-col gap-5 rounded-[20px] bg-sage p-[26px] text-white">
                <h4 className="t-h5">Included Services :</h4>
                <ul className="flex flex-col gap-5">
                  {p.items.map((it) => <li key={it} className="t-small">✓ {it}</li>)}
                </ul>
                <a href="/contact/" className="btn-white w-full">Enquire About Pricing</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ (photo + accordion) ---------- */
export function FaqAccordion({ items, openFirst = true, className = '' }) {
  return (
    <div className={`flex flex-col gap-[18px] ${className}`}>
      {items.map((f, i) => (
        <details key={f.q} open={openFirst && i === 0} className="group rounded-lg bg-light p-6 [&[open]]:pb-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 t-label text-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="text-[22px] leading-none text-sage group-open:hidden">+</span>
            <span aria-hidden="true" className="hidden text-[22px] leading-none text-sage group-open:inline">−</span>
          </summary>
          <p className="mt-[18px] t-small text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqWithPhoto({
  items,
  image = '/images/faq-photo.jpg',
  imageAlt = 'Caregiver walking with a senior woman in a park',
  overlay = ['Have Any Question', 'To Ask?'],
  cta = { label: 'Send Email', href: `mailto:${business.email}` },
  eyebrow = 'FAQs',
}) {
  return (
    <section className="container-site grid gap-12 lg:grid-cols-[516px_1fr] lg:gap-[52px]">
      <div className="relative h-[480px] overflow-hidden rounded-[20px] lg:h-[610px]">
        <img src={image} alt={imageAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70" />
        <div className="absolute bottom-10 left-10 flex w-[280px] flex-col gap-5">
          <p className="t-h4 text-white">{overlay[0]}<br />{overlay[1]}</p>
          <a href={cta.href} className="btn-sage w-[230px]">{cta.label}&nbsp;&nbsp;→</a>
        </div>
      </div>
      <div className="flex flex-col gap-[18px]">
        <div className="flex flex-col gap-5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="t-h2">Clear Answers For Your Family’s Peace Of Mind</h2>
        </div>
        <FaqAccordion items={items} />
      </div>
    </section>
  );
}

/* ---------- Schedule a visit CTA ---------- */
export function ScheduleVisit({
  lines = ['Discover A Welcoming', 'Place To Call Home'],
  eyebrow = 'Welcome to Ace Senior Living',
  button = 'Schedule A Visit',
  image = '/images/care-2.jpg',
}) {
  return (
    <section className="relative overflow-hidden py-20 lg:py-[120px]">
      <img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-sage to-[rgba(34,34,34,0.8)]" />
      <div className="container-site relative">
        <div className="mx-auto flex max-w-[704px] flex-col items-center gap-6 rounded-[20px] border border-white/60 px-6 py-12 text-center text-white md:p-12">
          <p className="t-label">{eyebrow}</p>
          <h2 className="t-h2">{lines.map((l, i) => <span key={i}>{l}{i < lines.length - 1 && <br className="hidden md:inline" />}{i < lines.length - 1 && ' '}</span>)}</h2>
          <a href="/contact/#tour" className="btn-sage w-[210px]">{button}&nbsp;&nbsp;→</a>
        </div>
      </div>
    </section>
  );
}
