/**
 * Campus spending options for the counting demo.
 * Costs stay here (presentation data). The product m × d × t is computed
 * by CombinatoricsEngine in js/combinatorics.js.
 */

const meals = [
  { name: 'Teresa St. FEWA (Footlong Egg Wrap)', cost: 50 },
  { name: 'Lagoon / Linear Park Student Silog', cost: 65 },
  { name: 'Pureza / Teresa Budget Fast Food Meal', cost: 85 }
];

const drinks = [
  { name: 'Refillable Tumbler Water', cost: 0 },
  { name: 'Lagoon Palamig / Buko Juice', cost: 20 },
  { name: 'Teresa Street Iced Coffee / Milk Tea', cost: 45 }
];

const transports = [
  { name: 'Walk from Dorm / Teresa St.', cost: 0 },
  { name: 'Stop & Shop / Punta Jeepney (Roundtrip)', cost: 26 },
  { name: 'LRT-2 Pureza + Tricycle (Roundtrip)', cost: 50 }
];

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Day8', 'Day9', 'Day10'];

const api = { meals, drinks, transports, DAY_LABELS };

if (typeof window !== 'undefined') {
  window.IskoCatalog = api;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = api;
}
