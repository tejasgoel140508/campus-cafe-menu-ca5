export type MenuItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  veg: boolean;
  calories: number;
};

export const menuItems: MenuItem[] = [
  { id: 1, name: "Creamy Tomato Pasta", price: 180, image: "/images/pasta.jpg", veg: true, calories: 520 },
  { id: 2, name: "Masala Dosa", price: 120, image: "/images/dosa.jpg", veg: true, calories: 340 },
  { id: 3, name: "Chicken Wrap", price: 150, image: "/images/wrap.jpg", veg: false, calories: 460 },
  { id: 4, name: "Garden Salad", price: 90, image: "/images/salad.jpg", veg: true, calories: 180 },
  { id: 5, name: "Vegetable Samosa", price: 40, image: "/images/samosa.jpg", veg: true, calories: 260 },
  { id: 6, name: "Mango Lemonade", price: 60, image: "/images/lemonade.jpg", veg: true, calories: 140 },
];
