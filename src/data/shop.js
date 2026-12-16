import battleSpirits from "../assets/battle-spirits.jpg";
import vanguard from "../assets/vanguard.jpg";
import imgCard1 from "../assets/BS77-X01.jpg";
import imgRare from "../assets/26RBS03-X03.jpg";
import imgCard2 from "../assets/DZ-BT17-010-RRR_29.jpg";



export const shopInfo = {
  name: "[Angkrid card shop]",
  heroTitle: "Brand-new condition singles, picked card by card from one collector.",
  heroText:
    "[Short shop introduction. Every card is in new condition, inspected by hand, and packed in a sleeve and top-loader.]",
};

export const navLinks = ["Singles", "Games", "About"];

export const categories = ["All singles", "Rare", "Holo", "Under ฿100"];

export const heroImages = [imgCard1, imgRare, imgCard2];


export const heroSlides = [
  { id: 1, game: "Battle Spirits", images: [imgCard1, imgRare, imgCard2] },
  { id: 2, game: "Cardfight!! Vanguard", images: [imgCard2, imgCard1, imgRare] },
];


export const games = [
  { id: 1, name: "Battle Spirits", image: battleSpirits, href: "#game-battle-spirits" },
  { id: 2, name: "Cardfight!! Vanguard", image: vanguard, href: "#game-vanguard" },
];

export const features = [
  {
    icon: "verified",
    title: "Brand-new condition",
    text: "[Every single is in new condition and checked under bright light before it is listed.]",
  },
  {
    icon: "inventory_2",
    title: "Collector-safe packing",
    text: "[Singles ship in penny sleeves, rigid top-loaders, and cushioned mailers to prevent edge wear.]",
  },
  {
    icon: "person",
    title: "Direct from one seller",
    text: "[No third-party marketplaces. Every order is picked, packed, and shipped from one private collection.]",
  },
];


export const products = [
  { id: 1, name: "[Card name]", set: "[Set name]", code: "SET-001", language: "EN", condition: "NM", rarity: "Rare", rare: true, price: 120, stock: 0, image: imgRare },
  { id: 2, name: "[Card name]", set: "[Set name]", code: "SET-002", language: "JP", condition: "NM", rarity: "Holo", rare: false, price: 85, stock: 1, image: imgCard2 },
  { id: 3, name: "[Card name]", set: "[Set name]", code: "SET-003", language: "EN", condition: "NM", rarity: "Uncommon", rare: false, price: 60, stock: 4, image: imgCard1 },
  { id: 4, name: "[Card name]", set: "[Set name]", code: "SET-004", language: "TH", condition: "NM", rarity: "Common", rare: false, price: 15, stock: 2, image: imgCard1 },
  { id: 5, name: "[Card name]", set: "[Set name]", code: "SET-005", language: "EN", condition: "NM", rarity: "Rare", rare: true, price: 240, stock: 2, image: imgCard2 },
  { id: 6, name: "[Card name]", set: "[Set name]", code: "SET-006", language: "JP", condition: "NM", rarity: "Uncommon", rare: false, price: 30, stock: 6, image: imgRare },
  { id: 7, name: "[Card name]", set: "[Set name]", code: "SET-007", language: "JP", condition: "NM", rarity: "Holo", rare: false, price: 150, stock: 2, image: imgCard2 },
  { id: 8, name: "[Card name]", set: "[Set name]", code: "SET-008", language: "EN", condition: "NM", rarity: "Common", rare: false, price: 10, stock: 20, image: imgCard1 },
];


export const cartItems = [
  { product: products[0], quantity: 1 },
  { product: products[2], quantity: 1 },
];


export const cartSummary = {
  itemCount: 2,
  subtotal: 180,
};