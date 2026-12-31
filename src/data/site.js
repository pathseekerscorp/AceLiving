// Single source of truth for business details. Values marked TODO are
// placeholders from the Figma file and must be confirmed with the client.
export const business = {
  name: 'Ace Senior Living',
  phone: '705-555-0100',
  phoneHref: 'tel:+17055550100',
  email: 'info@aceseniorliving.com',
  street: '62 South Mary Lake Rd',
  city: 'Port Sydney',
  region: 'ON',
  postal: 'P0B 1L0',
  country: 'CA',
  get address() {
    return `${this.street}, ${this.city}, ${this.region} ${this.postal}`;
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=62+South+Mary+Lake+Rd+Port+Sydney+ON+P0B+1L0',
  social: [
    { label: 'Instagram', href: '#' }, // TODO: real profile links
    { label: 'Facebook', href: '#' },
    { label: 'Youtube', href: '#' },
  ],
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about/' },
  { label: 'Care', href: '/services/' },
  { label: 'Life At Ace', href: '/life-at-ace/' },
  // Dropdown: add future locations as more children
  { label: 'Locations', children: [
    { label: 'Home in Muskoka', href: '/locations/muskoka/' },
  ] },
  { label: 'Contact Us', href: '/contact/' },
];

// Service cards (copy from the About Us zip, Dec 2026).
// `homeIcon` = PNG icon on the Homepage card variant, `badge` = SVG icon on the About / Services variant.
export const services = [
  { title: 'Personal Care', text: 'Support with bathing, dressing, grooming, mobility, and personal hygiene.', image: '/images/service-1.jpg', homeIcon: '/images/icon-care-1.png', badge: '/images/svc-1.svg' },
  { title: '24/7 Care', text: 'Experienced staff offer assistance, reassurance, and emergency support, day and night.', image: '/images/service-2.jpg', homeIcon: '/images/icon-care-2.png', badge: '/images/svc-2.svg' },
  { title: 'Medication Support', text: 'Safe medication reminders and administration support for health and wellness.', image: '/images/service-3.jpg', homeIcon: '/images/icon-care-3.png', badge: '/images/svc-3.svg' },
  { title: 'Wellness Checks', text: 'Health observations and communication with families and healthcare professionals.', image: '/images/service-4.jpg', homeIcon: '/images/icon-care-4.png', badge: '/images/svc-4.svg' },
  { title: 'Health & Wellness', text: 'Programs for physical activity, mental stimulation, emotional wellness, and social engagement.', image: '/images/service-5.jpg', badge: '/images/svc-5.svg' },
  { title: 'Daily Dining', text: 'Three chef-prepared meals each day, with snacks and refreshments to enjoy.', image: '/images/service-6.jpg', badge: '/images/svc-6.svg' },
];

// Full FAQ list — Life at Ace page
export const faqs = [
  { q: 'What types of suites are available?', a: 'We offer a range of comfortable private and shared suites designed to suit different preferences and lifestyles.' },
  { q: 'Are staff available 24 hours a day?', a: 'Yes. Professional staff are available 24/7 to provide support and assistance whenever needed.' },
  { q: 'Can couples live together?', a: 'Yes. We offer accommodation options that allow couples to continue living together.' },
  { q: 'Are meals included?', a: 'Yes. Residents enjoy 3 chef-prepared meals daily along with snacks and refreshments.' },
  { q: 'Can residents bring their own furniture?', a: 'Absolutely. Residents are encouraged to personalize their suites with their own furnishings and décor.' },
  { q: 'Are pets allowed?', a: 'Pet-friendly options may be available. Please speak with our team for details.' },
  { q: 'What if care requirements change?', a: 'As care needs evolve, we work closely with residents and families to adjust support services accordingly.' },
  { q: 'Are family and friends welcome to visit?', a: 'Yes. Families and guests are always welcome and encouraged to participate in community life.' },
  { q: 'Is transportation available?', a: 'Transportation assistance may be available for medical appointments, shopping, and community outings.' },
  { q: 'How do I schedule a tour?', a: 'You can contact us by phone, email, or through our website to arrange a personalized tour.' },
];

// The 4 FAQs shown on Homepage + Services
export const shortFaqs = [faqs[0], faqs[1], faqs[7], faqs[6]];
