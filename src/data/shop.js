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
  {
    icon: "favorite",
    title: "Trusted by collectors",
    text: "[Join our community of collectors.]",
  },
];

export const footerColumns = [
  { title: "Quick Links", links: ["About Us", "Contact", "FAQ"] },
  { title: "Shop Info", links: ["Shipping", "Return Policy", "Terms of Service"] },
  { title: "Follow Us", links: ["[Facebook]", "[Instagram]", "[LINE]"] },
];