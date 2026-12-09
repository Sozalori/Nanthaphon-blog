import battleSpirits from "../assets/battle-spirits.jpg";
import vanguard from "../assets/vanguard.jpg";

// ข้อมูลร้านและสินค้าทั้งหมด: แก้ที่ไฟล์นี้ที่เดียว หน้าเว็บจะเปลี่ยนตาม
// รูปสินค้าด้านล่างเป็นรูปตัวอย่างจาก Google Stitch (ลิงก์อาจหมดอายุ)
const imgRare =
  "https://lh3.googleusercontent.com/aida/ALJJyrAFGIJEbz4QeEOv_jD-f9n7-Z_v5DJPZDp2C3W5ZyL8ZSOzT5eVuHGPqtfqc21mjsBVU0yUEaJ5WmR0uIme5-xA1wfukdxpRO0OM4dIB9-mWj77VffstZ_F57GFuLtcnMqE17YHV1pjCh-FEiVQ67NlotAUSj_HqfSA5-hSCloG4OikoP4HMMqfUART8hq0D5OSoQEQh5ZGOmFu6-bRMwCxVP41KKCjNNg5trakwkN8Z8pKkgY_FYmL";
const imgCard2 =
  "https://lh3.googleusercontent.com/aida/ALJJyrDtnIm6uqXDdNT9WrXgzXkk-jeGxvQh4l2Xijt1hrU6-A4DV5Y9eb-vdxmAgC5ApqZCi9wTaqrx-APzDJFV8eytZ277QCKFmbzPvH7gUfoKykn86AAxIiz_ooJjDEE8jImmyYgJ-hOtohdPFla8EZxjbl1OUgBnF725Ct35YYyLeLfKMbZ0hc2_NgC5XTew6729UuXPsaAZnB0F5vW1F020gSdbh7d-VhP8VCrNoHKirpk8Vh-5TypEGw";
const imgCard1 =
  "https://lh3.googleusercontent.com/aida/ALJJyrBqsKW72RzGkkActHkHy29SCAHSeEnJff1qQXZWW7gh3euNLBgMYrrjQ-0GiQ5-xcErHq0DP-o12rTUyV6m4xkB_7lS_e7VHu8CK9bEYdHQGwxdugl2D_MWhMkELKKgrjZSDjw3zdrLNZYSMXGRsiSffx4cDeBoSE2nQwAGH9gVLGHcn1smz4kZqzEClKB6pRqVSkmJU6I6KUFn2Zw9a49bbWbv1MSXfaZjWnCY838beB4jLei20-l3HA";

export const shopInfo = {
  name: "[Shop name]",
  heroTitle: "Brand-new condition singles, picked card by card from one collector.",
  heroText:
    "[Short shop introduction. Every card is in new condition, inspected by hand, and packed in a sleeve and top-loader.]",
};

export const navLinks = ["Singles", "Games", "About"];

export const categories = ["All singles", "Rare", "Holo", "Under ฿100"];

export const heroImages = [imgCard1, imgRare, imgCard2];

// เกมที่ร้านขาย: href คือที่อยู่ปลายทาง (ตอนนี้ยังไม่มีหน้า กดแล้วแค่ URL เปลี่ยน)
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

// condition: NM (ทุกใบเป็นสภาพใหม่)   rare: true จะได้ป้ายสีทอง
export const products = [
  { id: 1, name: "[Card name]", set: "[Set name]", code: "SET-001", language: "EN", condition: "NM", rarity: "Rare", rare: true, price: 120, stock: 3, image: imgRare },
  { id: 2, name: "[Card name]", set: "[Set name]", code: "SET-002", language: "JP", condition: "NM", rarity: "Holo", rare: false, price: 85, stock: 1, image: imgCard2 },
  { id: 3, name: "[Card name]", set: "[Set name]", code: "SET-003", language: "EN", condition: "NM", rarity: "Uncommon", rare: false, price: 60, stock: 4, image: imgCard1 },
  { id: 4, name: "[Card name]", set: "[Set name]", code: "SET-004", language: "TH", condition: "NM", rarity: "Common", rare: false, price: 15, stock: 2, image: imgCard1 },
  { id: 5, name: "[Card name]", set: "[Set name]", code: "SET-005", language: "EN", condition: "NM", rarity: "Rare", rare: true, price: 240, stock: 2, image: imgCard2 },
  { id: 6, name: "[Card name]", set: "[Set name]", code: "SET-006", language: "JP", condition: "NM", rarity: "Uncommon", rare: false, price: 30, stock: 6, image: imgRare },
  { id: 7, name: "[Card name]", set: "[Set name]", code: "SET-007", language: "JP", condition: "NM", rarity: "Holo", rare: false, price: 150, stock: 2, image: imgCard2 },
  { id: 8, name: "[Card name]", set: "[Set name]", code: "SET-008", language: "EN", condition: "NM", rarity: "Common", rare: false, price: 10, stock: 20, image: imgCard1 },
];

// สินค้าในตะกร้า (ตัวอย่าง): อ้างอิงจากสินค้าด้านบน
export const cartItems = [
  { product: products[0], quantity: 1 },
  { product: products[2], quantity: 1 },
];

// ตัวเลขสรุปตะกร้า (ใส่ตายตัวไปก่อน ยังไม่ต้องคำนวณ)
// 1 ชิ้น 120 + 1 ชิ้น 60 = 180
export const cartSummary = {
  itemCount: 2,
  subtotal: 180,
};