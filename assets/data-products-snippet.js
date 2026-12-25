// ===== Paste into data.js (above or below your product list) =====
// Matches a product to its picture by keywords, so "Amul Milk", "Amul Gold Milk 1L"
// and "amul doodh" can all pick up the same image. Prices stay in your own product list.

const PRODUCT_IMAGES = [
  { keys: ["amul", "milk", "doodh"],   img: "assets/products/amul-gold-milk-1l.webp",          emoji: "🥛" },
  { keys: ["parle", "biscuit"],        img: "assets/products/parle-g-gold-1kg.webp",           emoji: "🍪" },
  { keys: ["aashirvaad", "atta"],      img: "assets/products/aashirvaad-atta-5kg.webp",        emoji: "🌾" },
  { keys: ["fortune", "oil", "tel"],   img: "assets/products/fortune-sunlite-oil-1l.webp",     emoji: "🛢️" },
  { keys: ["tata salt", "salt", "namak"], img: "assets/products/tata-salt-1kg.webp",           emoji: "🧂" },
  { keys: ["maggi", "noodle"],         img: "assets/products/maggi-masala-280g.webp",          emoji: "🍜" },
  { keys: ["red label", "brooke", "tea", "chai"], img: "assets/products/brooke-bond-red-label-250g.webp", emoji: "🍵" }
];

function findProductImage(name = "") {
  const n = name.toLowerCase();
  return PRODUCT_IMAGES.find(p => p.keys.some(k => n.includes(k))) || null;
}

// Optional: give a product its own picture directly in your product list instead:
//   { id: 7, name: "Maggi", price: 14, stock: 30,
//     img: "assets/products/maggi-masala-280g.webp", emoji: "🍜" }
