// StyleConnect seed data — self-contained, no external assets.

export const categories = [
  { id: "makeup", name: "Makeup Artist", icon: "💄", count: 160 },
  { id: "hair", name: "Hair Stylist", icon: "💇🏾‍♀️", count: 150 },
  { id: "fashion", name: "Fashion Designer", icon: "👗", count: 120 },
  { id: "barber", name: "Barber", icon: "💈", count: 90 },
  { id: "nails", name: "Nail Technician", icon: "💅🏾", count: 110 },
  { id: "stylist", name: "Personal Stylist", icon: "🧥", count: 60 },
  { id: "photo", name: "Photographer", icon: "📸", count: 80 },
  { id: "more", name: "Accessories & More", icon: "✨", count: 40 },
];

// gradient pairs for avatars/portfolios (deterministic, offline)
const grads = [
  ["#6C2BD9", "#FF6AB4"],
  ["#4C1D95", "#9F6FF0"],
  ["#FF6AB4", "#6C2BD9"],
  ["#7C3AED", "#F472B6"],
  ["#5B21B6", "#C084FC"],
  ["#DB2777", "#7C3AED"],
];

export const professionals = [
  {
    id: "zara-beauty", name: "Zara Beauty", category: "makeup", categoryLabel: "Makeup Artist",
    location: "Lekki, Lagos", rating: 4.9, reviews: 326, bookings: 235, verified: true, grad: grads[0],
    priceFrom: 15000, sameDay: true,
    about: "Professional makeup artist specialising in bridal, soft glam and photoshoot looks. I bring out the beauty in you for your special moment.",
    services: [
      { name: "Bridal Makeup", price: 45000 },
      { name: "Soft Glam", price: 20000 },
      { name: "Photoshoot Makeup", price: 25000 },
      { name: "Gele & Makeup", price: 30000 },
    ],
    portfolio: ["Bridal glow", "Soft glam", "Editorial", "Party ready", "Gele styling", "Natural beat"],
  },
  {
    id: "tolu-adebayo", name: "Tolu Adebayo", category: "fashion", categoryLabel: "Fashion Designer",
    location: "Yaba, Lagos", rating: 4.8, reviews: 210, bookings: 180, verified: true, grad: grads[1],
    priceFrom: 25000, sameDay: false,
    about: "Timeless, unique and modern pieces for every occasion. Custom outfits, bridal wear and ready-to-wear. Let's bring your vision to life.",
    services: [
      { name: "Custom Outfit", price: 35000 },
      { name: "Bridal Wear", price: 120000 },
      { name: "Ready-to-Wear", price: 25000 },
      { name: "Native Wear", price: 40000 },
    ],
    portfolio: ["Custom gown", "Agbada set", "Corset dress", "Two-piece", "Bridal train", "Ankara fusion"],
  },
  {
    id: "hair-by-dami", name: "Hair by Dami", category: "hair", categoryLabel: "Hair Stylist",
    location: "Surulere, Lagos", rating: 4.7, reviews: 154, bookings: 142, verified: true, grad: grads[2],
    priceFrom: 8000, sameDay: true,
    about: "Braids, wigs, frontals and healthy hair care. Neat, long-lasting styles done with love and precision.",
    services: [
      { name: "Knotless Braids", price: 15000 },
      { name: "Wig Install", price: 12000 },
      { name: "Frontal Styling", price: 18000 },
      { name: "Silk Press", price: 10000 },
    ],
    portfolio: ["Knotless braids", "Bob wig", "Frontal wave", "Boho braids", "Ponytail", "Silk press"],
  },
  {
    id: "kunle-cuts", name: "Kunle Cuts", category: "barber", categoryLabel: "Barber",
    location: "Ikeja, Lagos", rating: 4.9, reviews: 288, bookings: 260, verified: true, grad: grads[3],
    priceFrom: 3000, sameDay: true,
    about: "Clean fades, beard grooming and home service. Sharp cuts that keep you looking fresh every week.",
    services: [
      { name: "Signature Fade", price: 5000 },
      { name: "Beard Grooming", price: 3000 },
      { name: "Home Service Cut", price: 8000 },
      { name: "Kids Cut", price: 3500 },
    ],
    portfolio: ["Low fade", "Afro shape", "Beard line", "Buzz cut", "Waves", "Design cut"],
  },
  {
    id: "nails-by-tomi", name: "Nails by Tomi", category: "nails", categoryLabel: "Nail Technician",
    location: "Victoria Island, Lagos", rating: 4.8, reviews: 176, bookings: 168, verified: true, grad: grads[4],
    priceFrom: 7000, sameDay: false,
    about: "Luxury acrylics, gel and nail art. Long-lasting sets tailored to your style — from subtle to bold.",
    services: [
      { name: "Acrylic Full Set", price: 15000 },
      { name: "Gel Manicure", price: 8000 },
      { name: "Nail Art", price: 12000 },
      { name: "Pedicure", price: 10000 },
    ],
    portfolio: ["French tips", "Chrome set", "Ombré", "Stiletto art", "Almond gel", "Classic red"],
  },
  {
    id: "styled-by-lola", name: "Styled by Lola", category: "stylist", categoryLabel: "Personal Stylist",
    location: "Ikoyi, Lagos", rating: 5.0, reviews: 98, bookings: 88, verified: true, grad: grads[5],
    priceFrom: 20000, sameDay: false,
    about: "Personal styling, wardrobe curation and event looks. I help you show up as your most confident self.",
    services: [
      { name: "Event Styling", price: 30000 },
      { name: "Wardrobe Audit", price: 25000 },
      { name: "Personal Shopping", price: 20000 },
      { name: "Photoshoot Styling", price: 35000 },
    ],
    portfolio: ["Red carpet", "Wardrobe edit", "Street style", "Owambe look", "Corporate chic", "Date night"],
  },
];

export const popularSearches = ["Bridal Makeup", "Knotless Braids", "Aso-ebi Styling", "Signature Fade", "Gele", "Acrylic Nails"];

export function proById(id) {
  return professionals.find((p) => p.id === id);
}

export const naira = (n) => "₦" + n.toLocaleString("en-NG");
