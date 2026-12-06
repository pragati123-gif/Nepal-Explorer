// In-memory destination list (same approach backendB uses for students).
// Starting prices (USD) match the "Popular Destinations" cards in the prototype.
export const destinations = [
  {
    id: 1,
    name: "Pokhara",
    category: "Nature",
    region: "Gandaki Province",
    price: 50,
    description: "Lakeside city known for Phewa Lake and Annapurna views.",
  },
  {
    id: 2,
    name: "Kathmandu",
    category: "Cultural",
    region: "Bagmati Province",
    price: 45,
    description: "Capital city with ancient temples, stupas and heritage squares.",
  },
  {
    id: 3,
    name: "Mustang",
    category: "Adventure",
    region: "Gandaki Province",
    price: 70,
    description: "High-altitude desert valley with old monasteries and cave villages.",
  },
  {
    id: 4,
    name: "Chitwan",
    category: "Wildlife",
    region: "Bagmati Province",
    price: 60,
    description: "Jungle safaris, one-horned rhinos and elephant encounters.",
  },
  {
    id: 5,
    name: "Lumbini",
    category: "Cultural",
    region: "Lumbini Province",
    price: 40,
    description: "Birthplace of Lord Buddha and a UNESCO World Heritage Site.",
  },
  {
    id: 6,
    name: "Everest Region",
    category: "Adventure",
    region: "Koshi Province",
    price: 80,
    description: "Trekking routes to Everest Base Camp and Sherpa villages.",
  },
];

let nxtId = 7;

export function generateId() {
  return nxtId++;
}
