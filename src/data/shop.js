import battleSpirits from "../assets/battle-spirits.jpg";
import vanguard from "../assets/vanguard.jpg";
import imgCard1 from "../assets/BS77-X01.jpg";
import imgRare from "../assets/26RBS03-X03.jpg";
import imgCard2 from "../assets/DZ-BT17-010-RRR_29.jpg";

export const shopInfo = {
  name: "Angkui Card Shop",
  tagline: "Your trusted trading card shop",
  heroTitle: "Brand-new condition singles, picked card by card from one collector.",
  heroText:
    "[Short shop introduction. Every card is in new condition, inspected by hand, and packed in a sleeve and top-loader.]",
};

export const navLinks = ["Singles", "Boxes", "About"];

export const categories = ["All singles", "Rare", "Holo", "Under ฿100"];

export const heroSlides = [
  { id: 1, game: "Battle Spirits", images: [imgCard1, imgRare, imgCard2] },
  { id: 2, game: "Cardfight!! Vanguard", images: [imgCard2, imgCard1, imgRare] },
];

export const games = [
  { id: 1, name: "Battle Spirits", image: battleSpirits, href: "#game-battle-spirits" },
  { id: 2, name: "Cardfight!! Vanguard", image: vanguard, href: "#game-vanguard" },
];

export const promo = {
  tag: "Special Collection",
  title: "[Premium set name]",
  text: "[Short promo description for this limited collector bundle.]",
  buttonText: "Shop Premium Set",
  price: "[฿ price]",
  image: imgRare,
};

export const features = [
  { icon: "verified_user", title: "Brand-new condition", text: "Every card is inspected for quality." },
  { icon: "inventory_2", title: "Collectible-safe packing", text: "Packed with care for safe delivery." },
  { icon: "bolt", title: "Fast from our seller", text: "Get your cards quickly." },
  { icon: "favorite_border", title: "Trusted by collectors", text: "Join our community today." },
];

export const footerColumns = [
  { title: "Quick Links", links: ["About Us", "Contact", "FAQ"] },
  { title: "Shop Info", links: ["Shipping", "Return Policy", "Terms of Service"] },
];

export const socials = [
  { name: "Discord", icon: "forum" },
  { name: "YouTube", icon: "smart_display" },
  { name: "Share", icon: "share" },
  { name: "Email", icon: "mail" },
];