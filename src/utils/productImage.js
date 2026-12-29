// Product images are stored in Firestore pointing at a Supabase Storage bucket
// that no longer exists (cfcqerxevbgrrajzucfm.supabase.co does not resolve),
// so every product photo renders as a broken image on the public demo.
//
// This module keeps any image URL that still works and otherwise picks a local
// photo from /public/images by product name, then by category. The local photos
// are CC/PD files from Wikimedia Commons and Flickr, credited in
// public/images/CREDITS.md.

const DEAD_HOSTS = ["cfcqerxevbgrrajzucfm.supabase.co"];
const PLACEHOLDER = /^data:image\/[a-z+]+;base64,\.\.\.$/i;

const asset = (file) => `${process.env.PUBLIC_URL || ""}/images/${file}`;

const BY_NAME = [
  [/tiramisu/i, "tiramisu.jpg"],
  [/cheesecake/i, "cheesecake.jpg"],
  [/chocolate\s*(fudge\s*)?cake|fudge\s*cake/i, "chocolate-cake.jpg"],
  [/muffin/i, "muffin.jpg"],
  [/croissant|pastry|danish|pain au/i, "croissant.jpg"],
  [/sandwich|panini|toastie|burger|wrap/i, "club-sandwich.jpg"],
  [/lemonade|lemon\s*ade/i, "lemonade.jpg"],
  [/hot\s*chocolate|cocoa/i, "cappuccino.jpg"],
  [/cappuccino/i, "cappuccino.jpg"],
  [/iced|frapp|affogato|cold\s*brew/i, "iced-coffee.jpg"],
  [/latte|macchiato|flat\s*white|mocha/i, "latte.jpg"],
  [/espresso|americano|coffee|قهوة/i, "espresso.jpg"],
  [/cake/i, "chocolate-cake.jpg"],
];

const BY_CATEGORY = {
  drinks: "espresso.jpg",
  dessert: "cheesecake.jpg",
  desserts: "cheesecake.jpg",
  cake: "chocolate-cake.jpg",
  cakes: "chocolate-cake.jpg",
  food: "club-sandwich.jpg",
  bakery: "croissant.jpg",
};

const isUsableUrl = (url) => {
  if (typeof url !== "string" || !url.trim()) return false;
  if (PLACEHOLDER.test(url)) return false;
  if (DEAD_HOSTS.some((host) => url.includes(host))) return false;
  return /^(https?:\/\/|data:image\/|\/)/i.test(url);
};

export const fallbackImage = (product) => {
  const haystack = `${product?.name || ""} ${product?.category || ""}`;
  for (const [pattern, file] of BY_NAME) {
    if (pattern.test(haystack)) return asset(file);
  }
  const category = String(product?.category || "").trim().toLowerCase();
  return asset(BY_CATEGORY[category] || "espresso.jpg");
};

export const resolveProductImage = (product) =>
  isUsableUrl(product?.image) ? product.image : fallbackImage(product);

// Drop-in for <img onError>, so a URL that dies later still shows a photo.
export const handleImageError = (product) => (event) => {
  const fallback = fallbackImage(product);
  if (event.currentTarget.src !== fallback) {
    event.currentTarget.src = fallback;
  }
};

export default resolveProductImage;
