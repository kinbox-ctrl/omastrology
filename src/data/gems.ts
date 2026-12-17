/** Navratna, as traditionally associated with the nine grahas. Edit text here; prices live in the shop. */
export type Cut = 'oval' | 'round' | 'step' | 'pearl' | 'dome' | 'eye' | 'hex' | 'seed';

export const GEMS: { id: string; name: string; hindi: string; graha: string; day: string; metal: string; finger: string; color: string; cut: Cut; line: string }[] = [
  { id: 'pearl', name: 'Pearl', hindi: 'मोती', graha: 'Chandra (Moon)', day: 'Monday', metal: 'Silver', finger: 'Little', color: '#eee6dc', cut: 'pearl', line: 'Worn for a calm mind, emotional balance and peace.' },
  { id: 'ruby', name: 'Ruby', hindi: 'माणिक', graha: 'Surya (Sun)', day: 'Sunday', metal: 'Gold', finger: 'Ring', color: '#c3103f', cut: 'oval', line: 'Worn for confidence, leadership and vitality.' },
  { id: 'coral', name: 'Red Coral', hindi: 'मूंगा', graha: 'Mangal (Mars)', day: 'Tuesday', metal: 'Gold or copper', finger: 'Ring', color: '#e0452c', cut: 'dome', line: 'Worn for courage, energy and determination.' },
  { id: 'emerald', name: 'Emerald', hindi: 'पन्ना', graha: 'Budha (Mercury)', day: 'Wednesday', metal: 'Gold', finger: 'Little', color: '#0f9a63', cut: 'step', line: 'Worn for clear speech, learning and business sense.' },
  { id: 'pukhraj', name: 'Yellow Sapphire', hindi: 'पुखराज', graha: 'Guru (Jupiter)', day: 'Thursday', metal: 'Gold', finger: 'Index', color: '#eeb211', cut: 'oval', line: 'Worn for wisdom, marriage prospects and good fortune.' },
  { id: 'diamond', name: 'Diamond', hindi: 'हीरा', graha: 'Shukra (Venus)', day: 'Friday', metal: 'Platinum or silver', finger: 'Middle', color: '#c9e4f5', cut: 'round', line: 'Worn for love, beauty and comfort.' },
  { id: 'neelam', name: 'Blue Sapphire', hindi: 'नीलम', graha: 'Shani (Saturn)', day: 'Saturday', metal: 'Silver or panchdhatu', finger: 'Middle', color: '#2440c4', cut: 'oval', line: 'A powerful stone for discipline and focus. Always trial it under guidance.' },
  { id: 'gomed', name: 'Hessonite', hindi: 'गोमेद', graha: 'Rahu', day: 'Saturday', metal: 'Silver', finger: 'Middle', color: '#b25a12', cut: 'hex', line: 'Worn to steady restlessness and sudden ups and downs.' },
  { id: 'lehsunia', name: 'Cat’s Eye', hindi: 'लहसुनिया', graha: 'Ketu', day: 'Tuesday', metal: 'Silver', finger: 'Middle or little', color: '#8d8a3a', cut: 'eye', line: 'Worn for intuition and protection from hidden obstacles.' },
];

export type Stone = (typeof GEMS)[number];

/** Uparatna (traditional substitutes) and rudraksha. */
export const UPRATNA: Stone[] = [
  { id: 'moonstone', name: 'Moonstone', hindi: 'चंद्रमणि', graha: 'Chandra (Moon)', day: 'Monday', metal: 'Silver', finger: 'Little', color: '#cfdcea', cut: 'dome', line: 'The traditional substitute for pearl.' },
  { id: 'garnet', name: 'Red Garnet', hindi: 'तामड़ा', graha: 'Surya (Sun)', day: 'Sunday', metal: 'Gold or copper', finger: 'Ring', color: '#7c1424', cut: 'oval', line: 'The traditional substitute for ruby.' },
  { id: 'carnelian', name: 'Carnelian', hindi: 'अक़ीक़', graha: 'Mangal (Mars)', day: 'Tuesday', metal: 'Silver or copper', finger: 'Ring', color: '#c2501f', cut: 'dome', line: 'Often worn in place of red coral.' },
  { id: 'peridot', name: 'Peridot', hindi: 'ज़बरजद', graha: 'Budha (Mercury)', day: 'Wednesday', metal: 'Gold or silver', finger: 'Little', color: '#8aa832', cut: 'step', line: 'The traditional substitute for emerald.' },
  { id: 'citrine', name: 'Citrine', hindi: 'सुनहला', graha: 'Guru (Jupiter)', day: 'Thursday', metal: 'Gold', finger: 'Index', color: '#d8921a', cut: 'oval', line: 'The traditional substitute for yellow sapphire.' },
  { id: 'opal', name: 'Opal', hindi: 'ओपल', graha: 'Shukra (Venus)', day: 'Friday', metal: 'Silver', finger: 'Middle', color: '#e8ecea', cut: 'dome', line: 'Commonly worn in place of diamond.' },
  { id: 'amethyst', name: 'Amethyst', hindi: 'जामुनिया', graha: 'Shani (Saturn)', day: 'Saturday', metal: 'Silver', finger: 'Middle', color: '#6a3d9a', cut: 'hex', line: 'The gentler substitute for blue sapphire.' },
  { id: 'rudraksha', name: 'Rudraksha', hindi: 'रुद्राक्ष', graha: 'Sacred to Shiva', day: 'Monday', metal: 'Thread, silver or gold', finger: 'Worn as a mala or bead', color: '#6b3a22', cut: 'seed', line: 'A sacred seed, chosen by its number of faces (mukhi).' },
];

/** Gem of each rashi’s ruling graha, Mesha first. */
export const RASHI_GEM = ['coral', 'diamond', 'emerald', 'pearl', 'ruby', 'emerald', 'diamond', 'coral', 'pukhraj', 'neelam', 'neelam', 'pukhraj'];
