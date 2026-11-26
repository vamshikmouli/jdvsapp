// Public website content (the home page at "/"). Edit facts here — the page reads
// everything from this file. Source: the school's existing site + the ERP itself.

export const SITE = {
  name: 'Jnana Deepika Vidhya Samsthe',
  place: 'Kyalanur',
  founded: 1990,
  tagline: 'Achieving Excellence Together',
  meaning: 'Lighting the lamp of knowledge',
  levels: 'Pre-KG to 10th Standard',
  medium: 'English medium',
  logo: '/icon-512.png',
  logoSmall: '/icon-192.png',
  address: ['Kyalanur, Kolar District', 'Karnataka 563157'],
  phone: '8296624116',
  phoneDisplay: '82966 24116',
  whatsapp: '916363060107',
  whatsappDisplay: '63630 60107',
  email: 'jdvsschool@gmail.com',
  hours: [
    { days: 'Monday – Friday', time: '9:40 AM – 4:00 PM' },
    { days: 'Saturday', time: '9:40 AM – 1:00 PM' },
  ],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jnana+Deepika+Vidhya+Samsthe+Kyalanur',
};

export const whatsappLink = (text = `Hello, I'd like to know about admissions at ${SITE.name}, ${SITE.place}.`) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { href: '#about', label: 'About' },
  { href: '#academics', label: 'Academics' },
  { href: '#facilities', label: 'Facilities' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#admissions', label: 'Admissions' },
  { href: '#contact', label: 'Contact' },
];

// School photos (web-optimised copies in public/site/, made from the originals on drive D).
export const PHOTOS = {
  hero: { src: '/site/hero-building.webp', alt: 'Our new school building, Jnana Deepika Vidhya Samsthe, Kyalanur' },
  // Top-section slideshow: the new building, then this high (drone-style) view of the campus.
  heroTop: { src: '/site/hero-campus-top.webp', alt: 'High view of the Jnana Deepika campus, school building and grounds' },
  about: { src: '/site/about-ground.webp', alt: 'Our campus garden, flagpole and grounds on a school event day', caption: 'Our campus garden and grounds' },
  facilities: [
    { src: '/site/computer-lab.webp', alt: 'Our computer lab, decorated with balloons on its opening day', caption: 'Computer lab' },
    { src: '/site/sports-ground.webp', alt: 'Our sports squad in team jerseys on the stands of the school ground', caption: 'Sports & playground' },
  ],
};

export const HIGHLIGHTS = [
  { icon: 'GraduationCap', title: 'Pre-KG to 10th', body: 'One campus, from first steps to the Class 10 board exams.' },
  { icon: 'BookOpen', title: 'English medium', body: 'Confident reading, writing and speaking from the early years.' },
  { icon: 'Trophy', title: 'Academics, sports & culture', body: 'Room for every child to learn, play, perform and lead.' },
  { icon: 'Smartphone', title: 'Parent app', body: 'Attendance, marks, fees and photos — right on your phone.' },
] as const;

export const WHY = [
  { icon: 'Users', title: 'Dedicated teachers', body: 'Experienced, caring teachers who know every child and keep parents in the loop.' },
  { icon: 'BookOpen', title: 'Quality education', body: 'Structured, activity-based learning with regular assessments and clear progress reports.' },
  { icon: 'Trees', title: 'Green campus', body: 'A clean, peaceful, green campus that children enjoy coming to every day.' },
  { icon: 'Trophy', title: 'Spacious playground', body: 'Plenty of open space to run, play and practise sports.' },
  { icon: 'ShieldCheck', title: 'CCTV surveillance', body: 'A CCTV-covered campus, so children are safe and families have peace of mind.' },
  { icon: 'Bus', title: 'Transport facility', body: 'School van service for children from nearby areas.' },
] as const;

export const ABOUT = {
  story:
    `Since ${SITE.founded}, ${SITE.name} has been a home of learning for families in and around ${SITE.place}. ` +
    'Our name means "the lamp of knowledge" — and lighting that lamp in every child is what we do: strong English-medium academics, ' +
    'good values, and plenty of room to play, perform and grow.',
  mission: 'To give every child a caring, disciplined and joyful place to learn — building strong foundations, confident communication and good character.',
  vision: 'Children who think clearly, speak confidently, act kindly, and carry the light of learning into their families and community.',
};

export const ACADEMICS = [
  {
    icon: 'Baby', stage: 'Pre-Primary', classes: 'Pre-KG · LKG · UKG',
    photo: { src: '/site/pre-primary.webp', alt: 'Pre-primary children learning together in the Montessori classroom' },
    points: ['Play-based, hands-on learning', 'Phonics, early reading and numbers', 'Rhymes, stories, art and music', 'Motor skills and good habits'],
  },
  {
    icon: 'School', stage: 'Primary', classes: 'Classes 1 – 5',
    photo: { src: '/site/primary.webp', alt: 'A primary class with their teacher in front of the blackboard' },
    points: ['Strong reading, writing and maths', 'Activity-based teaching', 'Abacus training', 'Regular assessments and report cards'],
  },
  {
    icon: 'GraduationCap', stage: 'High School', classes: 'Classes 6 – 10',
    photo: { src: '/site/high-school.webp', alt: 'High school students together at a school celebration' },
    points: ['Subject-focused teaching', 'Computer lab and library', 'Focused Class 10 board exam preparation', 'Sports, Scouts & Guides and cultural events'],
  },
] as const;

export const FACILITIES = [
  { icon: 'Monitor', title: 'Computer lab', body: 'Hands-on computer learning for every class.' },
  { icon: 'Library', title: 'Library', body: 'Books that build the reading habit early.' },
  { icon: 'Presentation', title: 'Smart classrooms', body: 'Visual, engaging lessons that stick.' },
  { icon: 'ShieldCheck', title: 'CCTV coverage', body: 'Safety across the campus.' },
  { icon: 'Bus', title: 'Transportation', body: 'Van service for nearby areas.' },
  { icon: 'Trees', title: 'Green campus', body: 'Clean, open and peaceful.' },
  { icon: 'Smartphone', title: 'Parent app & WhatsApp', body: 'Daily attendance, marks, fees and photos.' },
] as const;

export const ACTIVITIES = [
  { icon: 'Music', title: 'Annual Day', body: 'Dance, drama and music on stage — every child gets a moment to shine.' },
  { icon: 'Medal', title: 'Sports Day', body: 'Races, games and team spirit on our playground.' },
  { icon: 'Tent', title: 'Scouts & Guides', body: 'Discipline, service and outdoor skills.' },
  { icon: 'Calculator', title: 'Abacus training', body: 'Faster mental maths and sharper concentration.' },
] as const;

export const ADMISSION_STEPS = [
  'Collect and fill the application form',
  'Submit the required documents',
  'Entrance assessment (Class 2 and above)',
  'Parent and student interaction',
  'Admission confirmation and fee payment',
];

export const ADMISSION_DOCS = [
  'Birth certificate',
  'Transfer certificate (if applicable)',
  'Previous two years’ academic records',
  'Three passport-size photographs',
  'Address proof',
  'Aadhaar card copy',
];

export const AGE_ELIGIBILITY = [
  { cls: 'Pre-KG', age: '3+ years' },
  { cls: 'LKG', age: '4+ years' },
  { cls: 'UKG', age: '5+ years' },
  { cls: '1st Standard', age: '6+ years' },
];
