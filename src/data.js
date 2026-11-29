// ============================================================
//  EDIT YOUR TESTIMONIALS HERE
//  1. Put your video files in the  public/videos/  folder
//  2. Set "video" to the file path, e.g. "/videos/client1.mp4"
//  3. (Optional) "poster" = thumbnail image, e.g. "/videos/client1.jpg"
//  Leave video: '' empty until the video is ready — the card shows "Coming soon".
// ============================================================

export const testimonials = [
  {
    id: 1,
    name: 'Client Name',
    role: 'Owner',
    business: 'Restaurant, Sukkur',
    service: 'Website + WhatsApp AI Assistant',
    quote: 'Orders now come straight to WhatsApp, and every customer gets an instant reply.',
    result: '+40% online orders',
    video: '', // e.g. '/videos/client1.mp4'
    poster: '',
  },
  {
    id: 2,
    name: 'Client Name',
    role: 'Director',
    business: 'Training Institute, Sukkur',
    service: 'Admissions Portal',
    quote: 'Registrations and fee records finally live in one dashboard instead of five registers.',
    result: '10 hrs saved weekly',
    video: '',
    poster: '',
  },
  {
    id: 3,
    name: 'Client Name',
    role: 'Manager',
    business: 'Clinic, Sukkur',
    service: 'Appointment System',
    quote: 'Patients book their own slots online, so the front desk is no longer overwhelmed.',
    result: '2x faster bookings',
    video: '',
    poster: '',
  },
  {
    id: 4,
    name: 'Client Name',
    role: 'Founder',
    business: 'Distributor, Sukkur',
    service: 'Digital Invoicing',
    quote: 'Invoices take minutes now, and nothing slips through the cracks anymore.',
    result: 'Zero lost invoices',
    video: '',
    poster: '',
  },
]

export const stats = [
  { value: 10, suffix: '+', label: 'Businesses served' },
  { value: 8, suffix: '', label: 'Digital services' },
  { value: 24, suffix: 'h', label: 'Average response time' },
  { value: 4, suffix: '', label: 'Founders, all hands-on' },
]

export const contact = {
  whatsapp: '923173542787', // your number with country code, without +
  email: 'hello@digistra.pk',
  city: 'Sukkur, Pakistan',
}

export const services = [
  { name: 'Websites', desc: 'Fast, professional business websites and landing pages that bring in leads.', icon: 'globe' },
  { name: 'AI Assistants', desc: 'Chatbots and agents that answer customers and capture leads around the clock.', icon: 'bot' },
  { name: 'Business Automation', desc: 'Workflows that remove repetitive manual work and connect your tools.', icon: 'zap' },
  { name: 'Digital Invoicing', desc: 'Generate, track and store invoices without paper registers.', icon: 'receipt' },
  { name: 'Dashboards', desc: 'See sales, stock and performance in one place, updated in real time.', icon: 'chart' },
  { name: 'Custom Web Apps', desc: 'Systems built around how your business actually works.', icon: 'layers' },
  { name: 'API Integrations', desc: 'Connect payment, messaging and business tools so data flows on its own.', icon: 'plug' },
  { name: 'Maintenance & Support', desc: 'Updates, fixes and a local team you can actually meet in person.', icon: 'shield' },
]

export const process = [
  { step: 'Discover', desc: 'We meet you (online or in person) and pin down the real business problem.' },
  { step: 'Propose', desc: 'You get a clear proposal with scope, timeline and a fixed price.' },
  { step: 'Build', desc: 'We design, develop and test, sharing progress with you along the way.' },
  { step: 'Launch', desc: 'We deploy, hand over, and train your team to use it.' },
  { step: 'Support', desc: 'We stay on for maintenance, improvements and whatever you need next.' },
]

// Add a photo by putting an image in public/team/ and setting photo: '/team/fahad.jpg'
export const team = [
  {
    name: 'Fahad',
    role: 'Operations & Marketing Lead',
    focus: ['Brand & content', 'Marketing', 'Project coordination'],
    photo: '',
  },
  {
    name: 'Hamza',
    role: 'Business & Sales Lead',
    focus: ['Client relationships', 'Proposals', 'Partnerships'],
    photo: '',
  },
  {
    name: 'Karan',
    role: 'AI & Automation Lead',
    focus: ['AI agents & chatbots', 'Automation workflows', 'APIs'],
    photo: '',
  },
  {
    name: 'Inamullah M.',
    role: 'Technical / Development Lead',
    focus: ['System architecture', 'Development', 'Quality control'],
    photo: '',
  },
]
