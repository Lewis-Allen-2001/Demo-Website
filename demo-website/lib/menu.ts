export type DietTag = "V" | "VG" | "GF";

export interface Dish {
  name: string;
  description?: string;
  price: number;
  tags: DietTag[];
}

export interface MenuSection {
  name: string;
  servedWhen: string;
  items: Dish[];
}

export const menu: MenuSection[] = [
  {
    name: "Breakfast",
    servedWhen: "until 11:30",
    items: [
      { name: "Sourdough toast", description: "Cultured butter and this week's jam", price: 4.5, tags: ["V"] },
      { name: "Eggs on toast", description: "Fried, poached or scrambled, on sourdough", price: 7.5, tags: ["V"] },
      { name: "Breakfast bun", description: "Smoked bacon, fried egg and brown sauce in a milk bun", price: 8.5, tags: [] },
      { name: "Mushrooms on toast", description: "Garlic mushrooms, tahini, chilli oil and herbs", price: 9, tags: ["VG"] },
      { name: "Granola bowl", description: "House granola, Greek yoghurt and poached rhubarb", price: 6.5, tags: ["V", "GF"] },
      { name: "Cardamom porridge", description: "Oat milk, brown sugar and stewed apple", price: 6, tags: ["VG"] },
    ],
  },
  {
    name: "Lunch",
    servedWhen: "11:30 to close",
    items: [
      { name: "Soup of the day", description: "With a thick slice of sourdough and butter", price: 7, tags: ["VG"] },
      { name: "Ham hock sandwich", description: "Piccalilli, watercress and mustard mayo on rye", price: 9.5, tags: [] },
      { name: "Cheese and leek toastie", description: "Mature cheddar, slow-cooked leeks and mustard", price: 8.5, tags: ["V"] },
      { name: "Squash and lentil salad", description: "Roast squash, puy lentils, feta and toasted seeds", price: 10, tags: ["V", "GF"] },
      { name: "Fish finger sandwich", description: "Panko haddock, tartare sauce and baby gem on a milk bun", price: 11, tags: [] },
      { name: "Bean and chard stew", description: "White beans, chard, salsa verde and toast", price: 9.5, tags: ["VG"] },
    ],
  },
  {
    name: "Bakes",
    servedWhen: "all day, until they run out",
    items: [
      { name: "Croissant", description: "Butter, laminated over three days", price: 3.2, tags: ["V"] },
      { name: "Pain au chocolat", description: "Two batons of dark chocolate", price: 3.6, tags: ["V"] },
      { name: "Cardamom bun", description: "Our best seller. Get there early", price: 3.8, tags: ["V"] },
      { name: "Sausage roll", description: "Pork, sage and onion in rough puff", price: 4.2, tags: [] },
      { name: "Chocolate brownie", description: "Dark, fudgy and flourless", price: 3.5, tags: ["V", "GF"] },
      { name: "Loaf of the day", description: "Whole loaf to take home. Ask what's on the rack", price: 5.5, tags: ["VG"] },
    ],
  },
  {
    name: "Drinks",
    servedWhen: "all day",
    items: [
      { name: "Espresso", description: "Single or double, from our seasonal house blend", price: 2.6, tags: ["VG"] },
      { name: "Flat white", price: 3.4, tags: ["V"] },
      { name: "Latte or cappuccino", price: 3.6, tags: ["V"] },
      { name: "Batch brew filter", description: "Free refill if you're staying in", price: 3, tags: ["VG"] },
      { name: "Hot chocolate", description: "Made with 70% dark chocolate", price: 3.8, tags: ["V"] },
      { name: "Loose-leaf tea", description: "Breakfast, Earl Grey, green or mint", price: 2.8, tags: ["VG"] },
      { name: "Fresh orange juice", price: 3.5, tags: ["VG"] },
    ],
  },
];

export const formatPrice = (n: number) => `£${n.toFixed(2)}`;
