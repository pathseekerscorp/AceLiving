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
  { label: 'Homepage', href: '/' },
  { label: 'About Us', href: '/about/' },
  { label: 'Care', href: '/services/' },
  { label: 'Life At Ace', href: '/life-at-ace/' },
  // Dropdown: add future locations as more children
  { label: 'Locations', children: [
    { label: 'Home in Muskoka', href: '/locations/muskoka/' },
  ] },
  { label: 'Contact Us', href: '/contact/' },
];

// Service cards (copy from client content doc, Dec 2026).
// `homeIcon` = PNG icon on the Homepage card variant, `badge` = SVG icon on the About / Services variant.
export const services = [
  { title: 'Personal Care', text: 'Support with daily routines, personal hygiene, grooming, and everyday needs.', image: '/images/service-1.jpg', homeIcon: '/images/icon-care-1.png', badge: '/images/svc-1.svg' },
  { title: '24/7 Care', text: 'Attentive assistance and compassionate support throughout the day and night.', image: '/images/service-2.jpg', homeIcon: '/images/icon-care-2.png', badge: '/images/svc-2.svg' },
  { title: 'Medication Support', text: 'Support with medication routines and personalized care needs.', image: '/images/service-3.jpg', homeIcon: '/images/icon-care-3.png', badge: '/images/svc-3.svg' },
  { title: 'Wellness Checks', text: "Regular check-ins to support residents' comfort and well-being.", image: '/images/service-4.jpg', homeIcon: '/images/icon-care-4.png', badge: '/images/svc-4.svg' },
  { title: 'Health & Wellness', text: 'Programs for physical activity, mental stimulation, emotional wellness and social engagement.', image: '/images/service-5.jpg', badge: '/images/svc-5.svg' },
  { title: 'Daily Dining', text: 'Three chef-prepared meals each day, with snacks and refreshments to enjoy.', image: '/images/service-6.jpg', badge: '/images/svc-6.svg' },
];

export const servicesBottomLine = 'Thoughtful Care. Meaningful Connections. A Place to Call Home.';

// Full FAQ list — Life at Ace page
export const faqs = [
  { q: 'What types of living options does Ace Senior Living offer?', a: 'Ace Senior Living offers private and shared suite options, providing residents with a comfortable place to call home.' },
  { q: 'What types of care and support are available?', a: "We focus on personalized care and support based on each resident's individual needs, preferences and care requirements." },
  { q: 'Is support available 24 hours a day?', a: 'Yes. Ace Senior Living highlights 24/7 personalized support to help residents feel safe, comfortable and cared for.' },
  { q: 'How are individual care needs addressed?', a: "We recognize that every resident is unique. Individualized care plans help ensure support is tailored to each person's needs and preferences." },
  { q: 'Are there activities for residents?', a: 'Residents are encouraged to enjoy meaningful activities, build connections and take part in experiences that support an active and fulfilling lifestyle.' },
  { q: 'Are meals provided?', a: "Nutritious dining is part of the Ace Senior Living experience, with meals designed to support residents' health and wellbeing." },
  { q: 'Can residents maintain their independence?', a: 'Absolutely. Our approach encourages independence while providing personalized assistance and support whenever needed.' },
  { q: 'How does Ace Senior Living create a welcoming community?', a: 'We value compassion, respect and meaningful connections, creating an environment where residents feel valued and included.' },
  { q: "What happens if a resident's care needs change?", a: "Care is centred on each resident's individual requirements, allowing support to be considered according to their changing needs." },
  { q: 'How can I learn more or arrange a tour?', a: 'Contact our team to learn more about living options, care services and the Ace Senior Living experience.' },
];

// 5 FAQs shown on Homepage + Services
export const shortFaqs = [
  { q: 'What types of care do you provide?', a: "We offer personalized senior living support focused on residents' individual needs, comfort and everyday wellbeing." },
  { q: 'Is Ace Senior Living a long term or short term option?', a: 'Our living options are designed to accommodate different needs. Contact our team to learn more about available arrangements.' },
  { q: 'How do you create a personalized care plan?', a: "We take the time to understand each resident's preferences, routines and support requirements to provide thoughtful, individualized care." },
  { q: 'Are there social activities and programs?', a: 'We believe meaningful connections are an important part of everyday life. Our community encourages social interaction and shared experiences.' },
  { q: 'What does independent living look like?', a: 'Independent living means enjoying your own lifestyle while having access to support and assistance when needed.' },
];
