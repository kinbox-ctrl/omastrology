/** All business details and page copy live here. Edit this file to change the site. */
export const SITE = {
  name: 'AGAMI',
  founder: 'Dr. Om Shandilya',
  guru: 'Dr. Om Shandilya (Apurva)',
  tagline: 'Vedic, Medical Astrology & Vastu',
  url: 'https://www.omastrology1973.com',
  phone: '+91 92787 14777',
  phone2: '+91 96259 03977',
  whatsapp: '919278714777',
  email: 'omastrology1973@gmail.com',
  address: 'B-238, Priyadarshini Vihar, Near Lovely Public School, Laxmi Nagar, New Delhi 110092',
  hours: [['Monday to Saturday', '8 AM – 10 PM'], ['Sunday', '9 AM – 8 PM']],
  facebook: 'https://www.facebook.com/Astrodromshandilya/',
  instagram: 'https://www.instagram.com/astroomshandilya/',
  ngo: 'https://www.mimfafoundation.org',
  /** Pages that stay on the existing PHP site. */
  shop: 'https://omastrology1973.com/shop/',
  blog: 'https://omastrology1973.com/blog.php',
  privacy: 'https://omastrology1973.com/privacy.php',
  terms: 'https://omastrology1973.com/terms.php',
  disclaimer: 'https://omastrology1973.com/disclaimer.php',
  analyticsId: 'G-97GYC0KNGR',
};

export const tel = (n = SITE.phone) => `tel:${n.replace(/\s/g, '')}`;
export const wa = (text = 'Namaste Guruji, I need a consultation.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export interface Problem {
  slug: string;
  title: string;
  hi: string;
  icon: string;
  line: string;
  intro: string;
  looks: string[];
  helps: string[];
}

export const PROBLEMS: Problem[] = [
  {
    slug: 'love-problem', title: 'Love & Relationship', hi: 'प्रेम', icon: 'heart',
    line: 'Fights, distance, broken trust',
    intro: 'Misunderstandings, silence and doubt are easier to work through once you can see what is driving them. Guruji reads both charts and suggests practical remedies.',
    looks: ['5th house of romance and the 7th house of partnership', 'Condition of Venus and the Moon', 'Current dasha of both partners'],
    helps: ['Relationship misunderstandings', 'Trust and communication issues', 'One-sided love', 'Family opposition to a partner'],
  },
  {
    slug: 'marriage-delay', title: 'Marriage Delay', hi: 'विवाह', icon: 'rings',
    line: 'Proposals that never complete',
    intro: 'When matches keep falling through at the last moment, a Vedic reading looks for the timing and the planetary pressure behind it.',
    looks: ['The 7th house and its lord', 'Manglik dosha and Kaal Sarp yoga', 'Strength of Jupiter and Venus', 'Saturn’s aspect and favourable marriage windows'],
    helps: ['Repeated rejected proposals', 'Kundli matching', 'Muhurat for engagement and wedding'],
  },
  {
    slug: 'love-marriage', title: 'Love Marriage', hi: 'प्रेम विवाह', icon: 'knot',
    line: 'Winning the family’s blessing',
    intro: 'Guidance for couples who want to marry with their families beside them: compatibility, timing and how to approach the conversation.',
    looks: ['Link between the 5th, 7th and 9th houses', 'Guna Milan and dosha compatibility', 'Periods that favour family agreement'],
    helps: ['Parents not agreeing', 'Inter-caste or inter-community matches', 'Choosing a wedding muhurat'],
  },
  {
    slug: 'ex-love-back', title: 'Ex Love Back', hi: 'पुनर्मिलन', icon: 'return',
    line: 'After a breakup or separation',
    intro: 'A calm, private reading of what caused the separation, whether the chart shows a chance of reunion, and what you can do now.',
    looks: ['Transits over the 7th house at the time of the break', 'Venus and Rahu influences', 'Upcoming windows for reconciliation'],
    helps: ['Recent breakup', 'Partner stopped talking', 'Separation between husband and wife'],
  },
  {
    slug: 'career-problem', title: 'Career & Job', hi: 'करियर', icon: 'compass',
    line: 'Stuck, passed over, unsure',
    intro: 'Find the direction your chart supports and the periods that favour a change, a promotion or a move abroad.',
    looks: ['10th house of profession and 6th house of service', 'Saturn, Sun and Mercury', 'Dasha timing for change'],
    helps: ['Job search and promotion', 'Choosing a field of study', 'Settling abroad', 'Workplace conflict'],
  },
  {
    slug: 'business-loss', title: 'Business Loss', hi: 'व्यापार', icon: 'chart',
    line: 'Losses, debt, blocked growth',
    intro: 'Review the chart and the premises together: partnership compatibility, timing of investments and Vastu of the workplace.',
    looks: ['2nd and 11th houses of income and gains', '7th house for partnerships', 'Vastu of the office, shop or factory'],
    helps: ['Recurring losses', 'Partnership disputes', 'Launch and investment timing'],
  },
  {
    slug: 'family-dispute', title: 'Family Disputes', hi: 'परिवार', icon: 'home',
    line: 'Tension that will not settle',
    intro: 'For homes where small things become arguments: understand each person’s pressure points and correct what the space may be adding.',
    looks: ['4th house of home and the Moon', 'Mars and Rahu influences', 'Vastu of the residence'],
    helps: ['In-law and marital conflict', 'Property disagreements', 'Parent and child tension'],
  },
  {
    slug: 'negative-energy', title: 'Negative Energy', hi: 'नकारात्मक ऊर्जा', icon: 'shield',
    line: 'Heaviness, fear, black magic concerns',
    intro: 'If home or mind feels weighed down, Guruji checks the chart and the space and recommends protective pujas and remedies.',
    looks: ['8th and 12th houses', 'Rahu, Ketu and Saturn periods', 'Vastu defects in the home'],
    helps: ['Unexplained restlessness', 'Black magic and nazar concerns', 'Protective puja guidance'],
  },
];

export const SERVICES = [
  { id: 'kundli', icon: 'chart-diamond', title: 'Kundli Reading', text: 'A detailed birth-chart reading with dasha timing and guidance for the years ahead.' },
  { id: 'medical', icon: 'pulse', title: 'Medical Astrology', text: 'Planetary tendencies linked to health, and preventive guidance alongside your doctor’s care.' },
  { id: 'vastu', icon: 'home', title: 'Vastu Shastra', text: 'Corrections for homes, offices, shops and factories.' },
  { id: 'gemstone', icon: 'gem', title: 'Gemstone Guidance', text: 'Which stone suits your horoscope, and which to avoid.' },
  { id: 'palm', icon: 'hand', title: 'Palm Reading', text: 'Hasta Rekha reading as a companion to your birth chart.' },
  { id: 'numerology', icon: 'number', title: 'Numerology & Counselling', text: 'Name and number alignment with motivational life guidance.' },
  { id: 'vashikaran', icon: 'heart', title: 'Love Vashikaran', text: 'Traditional remedies for love and relationship concerns.' },
  { id: 'negative', icon: 'shield', title: 'Black Magic Removal', text: 'Puja and protective remedies against negative influences.' },
  { id: 'puja', icon: 'lamp', title: 'Puja Services', text: 'Vedic pujas and anushthan chosen according to your chart.' },
];

export const RASHI_INFO = [
  { en: 'Aries', hi: 'मेष', symbol: '♈', lord: 'Mangal', element: 'Fire', gem: 'Red Coral (Moonga)' },
  { en: 'Taurus', hi: 'वृषभ', symbol: '♉', lord: 'Shukra', element: 'Earth', gem: 'Diamond or Opal' },
  { en: 'Gemini', hi: 'मिथुन', symbol: '♊', lord: 'Budha', element: 'Air', gem: 'Emerald (Panna)' },
  { en: 'Cancer', hi: 'कर्क', symbol: '♋', lord: 'Chandra', element: 'Water', gem: 'Pearl (Moti)' },
  { en: 'Leo', hi: 'सिंह', symbol: '♌', lord: 'Surya', element: 'Fire', gem: 'Ruby (Manik)' },
  { en: 'Virgo', hi: 'कन्या', symbol: '♍', lord: 'Budha', element: 'Earth', gem: 'Emerald (Panna)' },
  { en: 'Libra', hi: 'तुला', symbol: '♎', lord: 'Shukra', element: 'Air', gem: 'Diamond or Opal' },
  { en: 'Scorpio', hi: 'वृश्चिक', symbol: '♏', lord: 'Mangal', element: 'Water', gem: 'Red Coral (Moonga)' },
  { en: 'Sagittarius', hi: 'धनु', symbol: '♐', lord: 'Guru', element: 'Fire', gem: 'Yellow Sapphire (Pukhraj)' },
  { en: 'Capricorn', hi: 'मकर', symbol: '♑', lord: 'Shani', element: 'Earth', gem: 'Blue Sapphire (Neelam)' },
  { en: 'Aquarius', hi: 'कुंभ', symbol: '♒', lord: 'Shani', element: 'Air', gem: 'Blue Sapphire (Neelam)' },
  { en: 'Pisces', hi: 'मीन', symbol: '♓', lord: 'Guru', element: 'Water', gem: 'Yellow Sapphire (Pukhraj)' },
];

/** Traditional themes of the Moon's transit, counted from your Moon sign (1st to 12th). */
export const MOON_TRANSIT = [
  'A comfortable, self-focused day. Good for looking after yourself.',
  'Watch spending and choose words gently.',
  'Courage runs high. A good day to start and to reach out.',
  'The mind may feel unsettled. Keep plans simple and close to home.',
  'Think before deciding. Give time to children and study.',
  'Favourable for clearing pending work and beating obstacles.',
  'Partnerships are warm. Good for meetings and company.',
  'Chandrashtama: go slowly and postpone big decisions.',
  'Mixed energy. Prayer, learning and elders help.',
  'Work moves forward. Put effort where it shows.',
  'Gains and good news are favoured. Connect with friends.',
  'Rest, reflect and keep an eye on expenses.',
];

export const FAQS = [
  ['Do you consult online?', 'Yes. Consultations are by phone, WhatsApp video call, or in person at the New Delhi centre, in Hindi or English.'],
  ['What do I need for a Kundli reading?', 'Your date of birth, time of birth and place of birth. If the time is unknown, Guruji can still guide you, with less precision.'],
  ['What is Medical Astrology?', 'A branch of Vedic astrology that studies how planets and houses relate to the body and health. It supports, and never replaces, care from a qualified doctor.'],
  ['Is my consultation private?', 'Yes. Your personal details and what you discuss are kept confidential.'],
  ['What does it cost?', 'The first 2 minutes are free. After that it is ₹30 per minute (regular ₹51).'],
];
