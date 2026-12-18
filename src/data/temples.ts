/** Well-known shrines. Descriptions are kept to widely accepted facts. */
export type Scene = 'mountain' | 'river' | 'sea' | 'hill';
export interface Temple { id: string; name: string; place: string; scene: Scene; about: string; map: string; /** false where an embedded map does not pin the temple. */ pin?: false }

export const SHIVA: Temple[] = [
  { id: 'mahakaleshwar', name: 'Mahakaleshwar', place: 'Ujjain, Madhya Pradesh', scene: 'river', about: 'One of the twelve Jyotirlingas, known for the early morning Bhasma Aarti and for its south-facing Shivling.', map: 'Shri Mahakaleshwar Jyotirlinga Temple, Ujjain' },
  { id: 'kashi', name: 'Kashi Vishwanath', place: 'Varanasi, Uttar Pradesh', scene: 'river', about: 'The Jyotirlinga beside the Ganga, at the heart of the old city of Kashi.', map: 'Shri Kashi Vishwanath Temple, Varanasi', pin: false },
  { id: 'kedarnath', name: 'Kedarnath', place: 'Rudraprayag, Uttarakhand', scene: 'mountain', about: 'High in the Himalaya. The temple opens only for the warmer months and closes for winter.', map: 'Kedarnath Temple, Uttarakhand' },
  { id: 'somnath', name: 'Somnath', place: 'Prabhas Patan, Gujarat', scene: 'sea', about: 'Counted first among the twelve Jyotirlingas, standing on the shore of the Arabian Sea.', map: 'Somnath Temple, Prabhas Patan, Veraval 362268' },
  { id: 'omkareshwar', name: 'Omkareshwar', place: 'Khandwa, Madhya Pradesh', scene: 'river', about: 'A Jyotirlinga on an island in the Narmada.', map: 'Omkareshwar Temple, Mandhata 450554' },
  { id: 'mallikarjuna', name: 'Mallikarjuna', place: 'Srisailam, Andhra Pradesh', scene: 'hill', about: 'A Jyotirlinga in the wooded hills above the Krishna river.', map: 'Sri Bhramaramba Mallikarjuna Temple, Srisailam' },
  { id: 'bhimashankar', name: 'Bhimashankar', place: 'Pune district, Maharashtra', scene: 'hill', about: 'A Jyotirlinga in the Sahyadri forests, near the source of the Bhima river.', map: 'Bhimashankar Temple, Bhimashankar, Pune 410509' },
  { id: 'trimbakeshwar', name: 'Trimbakeshwar', place: 'Nashik, Maharashtra', scene: 'hill', about: 'A Jyotirlinga at the foot of Brahmagiri, where the Godavari rises.', map: 'Shri Trimbakeshwar Shiva Temple, Trimbak' },
  { id: 'vaidyanath', name: 'Baidyanath', place: 'Deoghar, Jharkhand', scene: 'hill', about: 'A Jyotirlinga to which Kanwar pilgrims carry Ganga water in the month of Shravan.', map: 'Baba Baidyanath Temple, Deoghar' },
  { id: 'nageshwar', name: 'Nageshwar', place: 'Near Dwarka, Gujarat', scene: 'sea', about: 'A Jyotirlinga on the road between Dwarka and Bet Dwarka.', map: 'Nageshwar Jyotirlinga Temple, Dwarka' },
  { id: 'rameshwaram', name: 'Ramanathaswamy', place: 'Rameswaram, Tamil Nadu', scene: 'sea', about: 'The Jyotirlinga linked with Shri Ram, famous for its long pillared corridors.', map: 'Arulmigu Ramanathaswamy Temple, Rameswaram' },
  { id: 'grishneshwar', name: 'Grishneshwar', place: 'Near Ellora, Maharashtra', scene: 'hill', about: 'A Jyotirlinga a short way from the Ellora caves.', map: 'Grishneshwar Jyotirlinga Temple, Verul' },
];

export const HANUMAN: Temple[] = [
  { id: 'hanumangarhi', name: 'Hanuman Garhi', place: 'Ayodhya, Uttar Pradesh', scene: 'hill', about: 'A fort-like temple reached by a flight of steps, visited by many pilgrims to Ayodhya.', map: 'Shri Hanuman Garhi Mandir, Ayodhya' },
  { id: 'sankatmochan', name: 'Sankat Mochan', place: 'Varanasi, Uttar Pradesh', scene: 'river', about: 'A much-loved temple of Kashi, linked with the poet Tulsidas.', map: 'Sankat Mochan Temple, Saket Nagar, Lanka, Varanasi 221005' },
  { id: 'salasar', name: 'Salasar Balaji', place: 'Churu district, Rajasthan', scene: 'hill', about: 'Known for its form of Hanuman ji with a beard and moustache.', map: 'Salasar Balaji Temple, Salasar', pin: false },
  { id: 'mehandipur', name: 'Mehandipur Balaji', place: 'Dausa district, Rajasthan', scene: 'hill', about: 'Devotees come here to pray for relief from their troubles.', map: 'Shri Mehandipur Balaji Temple, Rajasthan', pin: false },
  { id: 'jakhu', name: 'Jakhu Temple', place: 'Shimla, Himachal Pradesh', scene: 'mountain', about: 'A hilltop temple above Shimla with a very tall statue of Hanuman ji.', map: 'Jakhu Temple, Shimla' },
  { id: 'bade', name: 'Bade Hanuman', place: 'Prayagraj, Uttar Pradesh', scene: 'river', about: 'Known for its reclining form of Hanuman ji, close to the Sangam.', map: 'Bade Hanuman Ji Mandir, Allahabad Fort, Prayagraj' },
  { id: 'dhara', name: 'Hanuman Dhara', place: 'Chitrakoot', scene: 'mountain', about: 'A hillside shrine where a natural stream of water falls beside Hanuman ji.', map: 'Hanuman Dhara Temple, Chitrakoot' },
];
