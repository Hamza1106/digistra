export const testimonials = [
  {
    id: 1,
    name: 'Khalil Ahmad',
    service: 'Business Management Software',
    summary: 'Khalil shares how he uses custom software to keep track of accounts and stock.',
    captions: [{ src: '/captions/1.en.vtt', lang: 'en', label: 'English translation' }],
    video: '/1.mp4',
    poster: '/posters/1.jpg',
  },
  {
    id: 2,
    name: 'Muhammad Faizan',
    role: 'Co-proprietor',
    business: 'Ubaid Cosmetics, Sukkur',
    service: 'Retail Accounts Software',
    summary: 'Ubaid Cosmetics moved its sales and accounts from handwritten notebooks to a system built for the shop.',
    captions: [{ src: '/captions/2.en.vtt', lang: 'en', label: 'English translation' }],
    video: '/2.mp4',
    poster: '/posters/2.jpg',
  },
  {
    id: 3,
    name: 'A client’s experience',
    summary: 'A client shares what they needed and how they felt about the work the team delivered.',
    video: '/3.mp4',
    poster: '/posters/3.jpg',
  },
  {
    id: 4,
    name: 'A founder’s website project',
    service: 'Website Development',
    summary: 'A founder describes how the team understood the website requirements and earned repeat work on client projects.',
    captions: [{ src: '/captions/4.en.vtt', lang: 'en', label: 'English translation' }],
    video: '/4.mp4',
    poster: '/posters/4.jpg',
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
