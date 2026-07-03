// Seed catalog for Greenfield Market.
// `stamp` marks a badge shown on the product card (organic / local / new).

export const categories = [
  { slug: "produce", label: "Produce", crate: "#3F7D4E" },
  { slug: "dairy-eggs", label: "Dairy & Eggs", crate: "#E8A33D" },
  { slug: "bakery", label: "Bakery", crate: "#C1443C" },
  { slug: "pantry", label: "Pantry", crate: "#8A6A4B" },
  { slug: "beverages", label: "Beverages", crate: "#2F6690" },
];

export const products = [
  { id: "p01", name: "Heirloom Tomatoes", category: "produce", price: 3.49, unit: "lb", stock: 42, stamp: "organic", emoji: "🍅", blurb: "Sun-ripened on the vine, sold by weight." },
  { id: "p02", name: "Rainbow Carrots", category: "produce", price: 2.29, unit: "bunch", stock: 30, stamp: "local", emoji: "🥕", blurb: "Purple, orange, and gold roots, tops on." },
  { id: "p03", name: "Avocados", category: "produce", price: 1.75, unit: "each", stock: 60, stamp: null, emoji: "🥑", blurb: "Hass avocados, ready in 2-3 days." },
  { id: "p04", name: "Baby Spinach", category: "produce", price: 3.99, unit: "5oz clamshell", stock: 25, stamp: "organic", emoji: "🥬", blurb: "Triple-washed and ready for the pan or the bowl." },
  { id: "p05", name: "Yukon Gold Potatoes", category: "produce", price: 1.19, unit: "lb", stock: 80, stamp: null, emoji: "🥔", blurb: "Buttery, waxy, holds its shape when roasted." },
  { id: "p06", name: "Sweet Corn", category: "produce", price: 0.65, unit: "ear", stock: 90, stamp: "local", emoji: "🌽", blurb: "Picked this morning, husk still cool." },
  { id: "p07", name: "Whole Milk", category: "dairy-eggs", price: 4.29, unit: "half gallon", stock: 36, stamp: "local", emoji: "🥛", blurb: "Vat-pasteurized, cream line intact." },
  { id: "p08", name: "Free-Range Eggs", category: "dairy-eggs", price: 5.49, unit: "dozen", stock: 40, stamp: "organic", emoji: "🥚", blurb: "Brown shells, deep orange yolks." },
  { id: "p09", name: "Cultured Butter", category: "dairy-eggs", price: 6.25, unit: "8oz block", stock: 22, stamp: null, emoji: "🧈", blurb: "Slow-churned, a little tangy, always salted." },
  { id: "p10", name: "Aged Cheddar", category: "dairy-eggs", price: 8.75, unit: "wedge", stock: 18, stamp: "new", emoji: "🧀", blurb: "Twelve months in the cave, sharp and crumbly." },
  { id: "p11", name: "Greek Yogurt", category: "dairy-eggs", price: 4.99, unit: "32oz tub", stock: 27, stamp: null, emoji: "🥣", blurb: "Strained thick, plain and unsweetened." },
  { id: "p12", name: "Sourdough Loaf", category: "bakery", price: 6.5, unit: "loaf", stock: 15, stamp: "new", emoji: "🍞", blurb: "36-hour ferment, baked before sunrise." },
  { id: "p13", name: "Cinnamon Rolls", category: "bakery", price: 7.0, unit: "box of 4", stock: 12, stamp: null, emoji: "🥐", blurb: "Laminated dough, brown-butter glaze." },
  { id: "p14", name: "Everything Bagels", category: "bakery", price: 5.25, unit: "pack of 6", stock: 20, stamp: "local", emoji: "🥯", blurb: "Boiled then baked, seeded edge to edge." },
  { id: "p15", name: "Baguette", category: "bakery", price: 3.75, unit: "each", stock: 24, stamp: null, emoji: "🥖", blurb: "Crackling crust, open airy crumb." },
  { id: "p16", name: "Extra Virgin Olive Oil", category: "pantry", price: 12.99, unit: "500ml bottle", stock: 33, stamp: "organic", emoji: "🫒", blurb: "First cold press, peppery finish." },
  { id: "p17", name: "Wildflower Honey", category: "pantry", price: 9.5, unit: "12oz jar", stock: 28, stamp: "local", emoji: "🍯", blurb: "Raw and unfiltered, from meadow hives." },
  { id: "p18", name: "Dried Rigatoni", category: "pantry", price: 2.85, unit: "16oz box", stock: 50, stamp: null, emoji: "🍝", blurb: "Bronze-cut for a sauce-gripping surface." },
  { id: "p19", name: "Sea Salt Flakes", category: "pantry", price: 5.95, unit: "5oz tin", stock: 45, stamp: null, emoji: "🧂", blurb: "Hand-harvested, delicate crunchy flakes." },
  { id: "p20", name: "Roasted Almonds", category: "pantry", price: 8.4, unit: "12oz bag", stock: 31, stamp: "organic", emoji: "🥜", blurb: "Dry-roasted, lightly salted." },
  { id: "p21", name: "Cold Brew Coffee", category: "beverages", price: 4.75, unit: "32oz bottle", stock: 26, stamp: "local", emoji: "🧋", blurb: "Steeped 18 hours, unsweetened." },
  { id: "p22", name: "Sparkling Water", category: "beverages", price: 1.29, unit: "1L bottle", stock: 70, stamp: null, emoji: "🫧", blurb: "Naturally carbonated spring water." },
  { id: "p23", name: "Fresh Orange Juice", category: "beverages", price: 5.99, unit: "48oz bottle", stock: 20, stamp: "new", emoji: "🍊", blurb: "Cold-pressed, pulp left in." },
  { id: "p24", name: "Herbal Tea Sampler", category: "beverages", price: 6.75, unit: "box of 20", stock: 24, stamp: null, emoji: "🍵", blurb: "Six caffeine-free blends, hand-tied bags." },
];
