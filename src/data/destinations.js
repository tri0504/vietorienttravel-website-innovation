// Destination content records used across the travel experience.
// Content records stay independent from page markup so a CMS adapter can
// replace this module without changing destination components.
export const destinations = [
  {
    id: 'vietnam',
    name: 'Vietnam',
    region: 'Southeast Asia',
    featured: true,
    description: 'From vibrant cities and coastal landscapes to mountain communities and the Mekong Delta, Vietnam offers a remarkable diversity of experiences. Discover the country through its culture, cuisine, landscapes, and the people who call it home.',
    image: '/media/views/20241021_114220.jpg',
    alt: 'Water buffaloes grazing in green rice fields in Vietnam',
    cta: 'Explore Vietnam',
  },
  {
    id: 'laos',
    name: 'Laos',
    region: 'Southeast Asia',
    featured: false,
    description: 'Discover a slower rhythm of life through riverside towns, Buddhist traditions, landscapes, and intimate cultural experiences.',
    image: '/media/destinations/laos-luang-prabang-temporary.jpg',
    alt: 'The Mekong River near Luang Prabang, Laos',
    cta: 'Explore Laos',
  },
  {
    id: 'cambodia',
    name: 'Cambodia',
    region: 'Southeast Asia',
    featured: false,
    description: "Explore Cambodia's remarkable heritage, ancient temples, rural landscapes, and the cultural traditions that continue to shape everyday life.",
    image: '/media/destinations/cambodia-angkor-wat-temporary.jpg',
    alt: 'Angkor Wat temple in Cambodia',
    cta: 'Explore Cambodia',
  },
];
