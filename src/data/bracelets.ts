/** Bracelets and pearls offered by enquiry. Keep only what you actually stock. */
export const INTENTS = ['Wealth', 'Protection', 'Love', 'Calm', 'Courage'] as const;
export type Intent = (typeof INTENTS)[number];

export interface Bracelet { id: string; name: string; hi: string; intent: Intent; color: string; line: string }

export const BRACELETS: Bracelet[] = [
  { id: 'citrine', name: 'Citrine', hi: 'सुनहला', intent: 'Wealth', color: '#e2a11c', line: 'Traditionally worn for prosperity and confidence in business.' },
  { id: 'aventurine', name: 'Green Aventurine', hi: 'हरा अवेंच्यूरीन', intent: 'Wealth', color: '#2f9461', line: 'Traditionally worn for new opportunities and growth.' },
  { id: 'tourmaline', name: 'Black Tourmaline', hi: 'काला टूमलाइन', intent: 'Protection', color: '#2c2a2e', line: 'Traditionally worn to ward off negativity.' },
  { id: 'tiger', name: 'Tiger’s Eye', hi: 'टाइगर आई', intent: 'Protection', color: '#9a6318', line: 'Traditionally worn for steadiness and protection.' },
  { id: 'rose', name: 'Rose Quartz', hi: 'गुलाबी स्फटिक', intent: 'Love', color: '#e8a0ad', line: 'Traditionally worn for affection and harmony.' },
  { id: 'sphatik', name: 'Sphatik', hi: 'स्फटिक', intent: 'Calm', color: '#cfe0ea', line: 'Clear quartz, traditionally worn for a clear and settled mind.' },
  { id: 'amethyst', name: 'Amethyst', hi: 'जामुनिया', intent: 'Calm', color: '#7a4bb0', line: 'Traditionally worn for peace and restful sleep.' },
  { id: 'carnelian', name: 'Carnelian', hi: 'अक़ीक़', intent: 'Courage', color: '#c4501d', line: 'Traditionally worn for energy and courage.' },
  { id: 'rudraksha', name: 'Rudraksha', hi: 'रुद्राक्ष', intent: 'Courage', color: '#75421f', line: 'The sacred seed, traditionally worn for focus and inner strength.' },
  { id: 'garnet', name: 'Red Garnet', hi: 'तामड़ा', intent: 'Courage', color: '#8a1830', line: 'Traditionally worn for vitality and self-belief.' },
  { id: 'pearl', name: 'Pearl', hi: 'मोती', intent: 'Calm', color: '#f1e9dd', line: 'The Moon’s gem, traditionally worn for emotional balance.' },
];

/** Bracelet matched to each rashi’s ruling graha, Mesha first. */
export const RASHI_BRACELET = ['carnelian', 'sphatik', 'aventurine', 'pearl', 'garnet', 'aventurine', 'sphatik', 'carnelian', 'citrine', 'amethyst', 'amethyst', 'citrine'];

export const PEARLS = [
  { name: 'South Sea pearl', color: '#f0ddb4', line: 'Large sea pearls from white to gold, with a soft, satin glow.' },
  { name: 'Saltwater cultured pearl', color: '#f4efe8', line: 'Round pearls with a bright, sharp lustre.' },
  { name: 'Freshwater pearl', color: '#ecdfe0', line: 'The most affordable choice, in gently varied shapes.' },
];
