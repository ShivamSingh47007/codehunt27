// Realistic CodeHunt 2027 data. Every page and API route renders from this file
// whenever MONGODB_URI is unset or the database is unreachable.
// All names, venues, contacts and prize figures are original to CodeHunt 2027 -
// edit them freely (or seed MongoDB with `npm run seed`).

export const DEFAULT_RACE_DATE = '2027-03-20T09:00:00+05:30';
export const DEFAULT_UNSTOP_URL = 'https://unstop.com';

export const eventInfo = {
  name: 'CodeHunt 2027',
  tagline: 'Lights out. Code on.',
  subtitle: 'The 36-hour Grand Prix of competitive programming, product building and problem solving.',
  season: '2027 Season',
  venue: 'Apex Innovation Arena - Main Campus Circuit',
  city: 'Hybrid: on-campus pit lane + online grid',
  raceDate: DEFAULT_RACE_DATE,
  registrationStatus: 'open',
  teamSize: '1 - 4 racers',
  entryFee: 'Free entry',
  unstopClicks: 1284,
  trackTemp: 32,
  sector: "CODEHUNT '27",
};

export const announcements = [
  { id: 'a1', flag: 'green', title: 'Registrations are green-flagged', body: 'Grid slots are open on Unstop. Secure your seat before the pit lane closes.' },
  { id: 'a2', flag: 'yellow', title: 'Problem set preview', body: 'Free Practice sample problems drop one week before lights out.' },
  { id: 'a3', flag: 'blue', title: 'Mentor pit crew confirmed', body: 'Industry engineers will staff the pit wall during the Sprint Shootout.' },
];

export const tracks = [
  {
    slug: 'aero-frontend',
    code: 'T01',
    name: 'Aerodynamics & Frontend',
    circuit: 'Silverline Ring',
    domain: 'Frontend & UI Engineering',
    description:
      'Shape airflow, not boxes: build blazing-fast, accessible and delightful interfaces under a hard performance budget. Judges score Lighthouse numbers, motion craft and real-world usability.',
    difficulty: 'Medium',
    difficultyLevel: 3,
    teamSize: '1 - 3',
    prizePool: 'INR 40,000',
    laps: 3,
    stack: ['React', 'CSS & Motion', 'Accessibility', 'Web Performance'],
    accent: '#E10600',
    order: 1,
  },
  {
    slug: 'telemetry-ai',
    code: 'T02',
    name: 'Telemetry & AI',
    circuit: 'Nightfall Circuit',
    domain: 'AI, ML & Data Science',
    description:
      'Turn raw lap data into race-winning strategy. Predict tyre degradation, optimise pit windows and ship a model that explains itself - accuracy and reasoning both count.',
    difficulty: 'Hard',
    difficultyLevel: 4,
    teamSize: '2 - 4',
    prizePool: 'INR 60,000',
    laps: 4,
    stack: ['Python', 'Machine Learning', 'Data Analysis', 'LLM Tooling'],
    accent: '#A855F7',
    order: 2,
  },
  {
    slug: 'powertrain-backend',
    code: 'T03',
    name: 'Powertrain & Backend',
    circuit: 'Hammerstraight Speedway',
    domain: 'Backend, Systems & DSA',
    description:
      'Raw horsepower: algorithms, concurrency and scalable services. Solve timed algorithmic rounds, then harden an API that has to survive a simulated race-day traffic spike.',
    difficulty: 'Hard',
    difficultyLevel: 4,
    teamSize: '1 - 3',
    prizePool: 'INR 50,000',
    laps: 4,
    stack: ['Algorithms', 'Databases', 'APIs', 'Systems Design'],
    accent: '#00D2BE',
    order: 3,
  },
  {
    slug: 'full-constructor',
    code: 'T04',
    name: 'Full Constructor Stack',
    circuit: 'Grand Constructors Park',
    domain: 'Full-Stack Product Build',
    description:
      'Build the whole car. From database to dashboard, ship a working product in 36 hours and pitch it to the stewards. Scope control and polish beat feature sprawl.',
    difficulty: 'Extreme',
    difficultyLevel: 5,
    teamSize: '3 - 4',
    prizePool: 'INR 75,000',
    laps: 5,
    stack: ['Full-Stack', 'Product Design', 'DevOps', 'Pitching'],
    accent: '#FFD700',
    order: 4,
  },
];

export const schedule = [
  {
    id: 's1',
    code: 'FP1',
    session: 'Free Practice',
    kind: 'practice',
    startsAt: '2027-03-20T09:00:00+05:30',
    endsAt: '2027-03-20T12:00:00+05:30',
    durationLabel: '3 hours',
    format: 'Unscored warm-up set. Learn the judge, the platform and the pace.',
    location: 'Online + Pit Lane Lab',
    order: 1,
  },
  {
    id: 's2',
    code: 'Q',
    session: 'Qualifying',
    kind: 'qualifying',
    startsAt: '2027-03-20T13:00:00+05:30',
    endsAt: '2027-03-20T16:00:00+05:30',
    durationLabel: '3 hours',
    format: 'Individually timed DSA rounds. The fastest correct solutions set the starting grid.',
    location: 'Online (Unstop proctored)',
    order: 2,
  },
  {
    id: 's3',
    code: 'SS',
    session: 'Sprint Shootout',
    kind: 'sprint',
    startsAt: '2027-03-21T09:00:00+05:30',
    endsAt: '2027-03-21T12:00:00+05:30',
    durationLabel: '3 hours',
    format: 'Track-specific sprint. Teams ship a focused prototype; the top 8 per track advance.',
    location: 'On-campus Pit Lane + Online',
    order: 3,
  },
  {
    id: 's4',
    code: 'GP',
    session: 'Grand Prix Finals',
    kind: 'race',
    startsAt: '2027-03-21T14:00:00+05:30',
    endsAt: '2027-03-21T20:00:00+05:30',
    durationLabel: '6 hours',
    format: 'Final build and live demo to the stewards, followed by the podium ceremony.',
    location: 'Main Arena Podium',
    order: 4,
  },
];

export const archetypes = [
  {
    id: 'speedster',
    name: 'The Speedster',
    role: 'Frontend / UI Racer',
    number: '07',
    image: '/assets/images/driver-speedster.jpg',
    blurb: 'You live for frame rates and first impressions. Pixel-perfect, buttery-smooth, ruthless about performance.',
    stats: { pace: 96, strategy: 62, reliability: 78, engineering: 70 },
    color: '#E10600',
  },
  {
    id: 'strategist',
    name: 'The Strategist',
    role: 'AI & Algorithms',
    number: '14',
    image: '/assets/images/driver-strategist.jpg',
    blurb: 'You read the race three laps ahead. Models, heuristics and clean maths turn data into decisions.',
    stats: { pace: 70, strategy: 98, reliability: 80, engineering: 76 },
    color: '#A855F7',
  },
  {
    id: 'engineer',
    name: 'The Pit Engineer',
    role: 'Backend & Systems',
    number: '23',
    image: '/assets/images/driver-engineer.jpg',
    blurb: 'Two-second stops, zero downtime. You keep the whole machine fast, observable and unbreakable.',
    stats: { pace: 72, strategy: 74, reliability: 97, engineering: 95 },
    color: '#00D2BE',
  },
  {
    id: 'constructor',
    name: 'The Full-Stack Constructor',
    role: 'Full-Stack All-Rounder',
    number: '44',
    image: '/assets/images/driver-constructor.jpg',
    blurb: 'You build the entire car. Database to dashboard, you ship complete products and pitch them too.',
    stats: { pace: 84, strategy: 86, reliability: 88, engineering: 90 },
    color: '#FFD700',
  },
];

export const prizes = [
  {
    position: 1,
    label: 'P1 - Grand Prix Winner',
    amount: 'INR 1,00,000',
    perks: ['Winner trophy', 'Internship fast-track interviews', 'Premium dev-tool credits', 'Winner certificate'],
  },
  {
    position: 2,
    label: 'P2 - Runner Up',
    amount: 'INR 60,000',
    perks: ['Runner-up trophy', 'Mentorship session with industry engineers', 'Dev-tool credits', 'Certificate'],
  },
  {
    position: 3,
    label: 'P3 - Second Runner Up',
    amount: 'INR 35,000',
    perks: ['Podium trophy', 'Swag kit', 'Certificate'],
  },
];

export const rounds = [
  { code: 'R1', name: 'Free Practice', blurb: 'Warm up on sample problems with no pressure and no scoring.' },
  { code: 'R2', name: 'Qualifying', blurb: 'Timed algorithmic rounds decide your grid position.' },
  { code: 'R3', name: 'Sprint Shootout', blurb: 'A focused track-specific build against the clock.' },
  { code: 'R4', name: 'Grand Prix Finals', blurb: 'Ship, demo and defend your build in front of the stewards.' },
];

export const faqs = [
  {
    id: 'f1',
    flag: 'green',
    question: 'Who can participate in CodeHunt 2027?',
    answer:
      'Any college student with a passion for building and problem solving. Beginners are welcome - Free Practice is designed to get you up to speed - and experienced racers will find plenty of headroom.',
  },
  {
    id: 'f2',
    flag: 'green',
    question: 'How do I register?',
    answer:
      'Every registration button on this site sends you to the official CodeHunt 2027 page on Unstop. Registration, team formation and updates all live there. There are no accounts to create on this website.',
  },
  {
    id: 'f3',
    flag: 'yellow',
    question: 'What is the team size?',
    answer:
      'Teams can have 1 to 4 racers depending on the track. Each track card lists its allowed team size. Teams can be formed on Unstop during registration.',
  },
  {
    id: 'f4',
    flag: 'green',
    question: 'Is there a registration fee?',
    answer: 'No. Entry to CodeHunt 2027 is free. Only your talent is required on the grid.',
  },
  {
    id: 'f5',
    flag: 'blue',
    question: 'Is the event online or on campus?',
    answer:
      'It is hybrid. Qualifying is fully online and proctored through Unstop. The Sprint Shootout and Grand Prix Finals run in the on-campus pit lane, with an online grid for remote finalists.',
  },
  {
    id: 'f6',
    flag: 'yellow',
    question: 'Which programming languages and tools are allowed?',
    answer:
      'Use whatever gets you to the chequered flag. DSA rounds support the major competitive languages; build rounds allow any framework or library with a compatible open-source license. Full rules are published on Unstop.',
  },
  {
    id: 'f7',
    flag: 'green',
    question: 'How are winners decided?',
    answer:
      'Qualifying points set the grid, the Sprint Shootout shortlists finalists per track, and a panel of stewards scores the Grand Prix demos on correctness, craft, creativity and communication.',
  },
];

export const sponsors = [
  { id: 'sp1', name: 'Apex Dynamics', tier: 'Title Partner' },
  { id: 'sp2', name: 'Redline Cloud', tier: 'Powertrain Partner' },
  { id: 'sp3', name: 'Pitstop Labs', tier: 'Pit Crew Partner' },
  { id: 'sp4', name: 'Vector Tyres Co.', tier: 'Tyre Partner' },
  { id: 'sp5', name: 'Slipstream Media', tier: 'Media Partner' },
];

export const organizers = [
  { id: 'o1', role: 'Race Director', focus: 'Event vision, partners & stewards', badge: 'RD' },
  { id: 'o2', role: 'Chief Technical Steward', focus: 'Problem sets, judging & fairness', badge: 'CT' },
  { id: 'o3', role: 'Team Principal - Operations', focus: 'Logistics, venue & volunteers', badge: 'TP' },
  { id: 'o4', role: 'Communications Lead', focus: 'Social, press & participant support', badge: 'CL' },
];

export const contactTopics = [
  'General question',
  'Registration help',
  'Sponsorship & partnerships',
  'Problem statement doubts',
  'Press & media',
  'Volunteering',
];

export const contactInfo = {
  // Set NEXT_PUBLIC_CONTACT_EMAIL at build time to the official club inbox.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'pitwall@codehunt2027.example',
  note: 'Replace with the official club inbox before launch.',
  responseTime: 'Pit wall replies within 24 hours.',
};

export const liveTelemetry = {
  unstopClicks: eventInfo.unstopClicks,
  trackTemp: eventInfo.trackTemp,
  sector: eventInfo.sector,
};
