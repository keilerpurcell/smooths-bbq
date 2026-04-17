export type MenuItem = {
  name: string;
  description: string;
  price: string;
  popular?: boolean;
  image?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "meats",
    label: "Meats",
    items: [
      {
        name: "Smoked Chicken Quarters",
        description: "Juicy, brined chicken smoked over cherry wood. Fall-off-the-bone tender.",
        price: "$13+",
        image: "/menu/chicken.jpg",
      },
      {
        name: "Smoked Baby Back Ribs",
        description: "Slow-smoked baby back ribs with house dry rub and BBQ sauce on the side.",
        price: "$18+",
        image: "/menu/ribs.jpg",
        popular: true,
      },
      {
        name: "Smoked Brisket",
        description: "Texas-style beef brisket smoked low and slow for 12+ hours.",
        price: "$16+",
        image: "/menu/brisket.jpg",
        popular: true,
      },
      {
        name: "Combo Box",
        description: "Your choice of two meats with two sides.",
        price: "$20+",
        image: "/menu/combo-box.jpg",
      },
    ],
  },
  {
    id: "sides",
    label: "Sides",
    items: [
      {
        name: "Loaded Fries",
        description: "Crispy fries loaded with house toppings.",
        price: "$8+",
        image: "/menu/loaded-fries.jpg",
      },
      {
        name: "Cornbread",
        description: "House-baked skillet cornbread, sweet and buttery.",
        price: "$4+",
        image: "/menu/cornbread.jpg",
      },
      {
        name: "Side Item",
        description: "Coming soon.",
        price: "TBD",
      },
    ],
  },
  {
    id: "drinks",
    label: "Dirty Sodas",
    items: [
      {
        name: "Strawberry Soda",
        description: "Classic soda base with strawberry flavor.",
        price: "$7.00",
        image: "/menu/strawberry-soda.png",
      },
      {
        name: "Dirty Dr. Pepper",
        description: "Dr. Pepper base with vanilla cream and cherry.",
        price: "$7.00",
        image: "/menu/dirty-dr-pepper.png",
        popular: true,
      },
      {
        name: "Southern Sweet Tea",
        description: "House-brewed sweetened iced tea, Southern style, with fresh lemon.",
        price: "$7.00",
        image: "/menu/southern-sweet-tea.png",
        popular: true,
      },
      {
        name: "Blue Lagoon (Classic)",
        description: "Soda base with blueberry flavoring and fresh blueberries.",
        price: "$7.00",
      },
      {
        name: "Watermelon Lemonade",
        description: "Lemonade base with watermelon flavoring and lemon slices.",
        price: "$7.00",
      },
      {
        name: "Mango Tango",
        description: "Soda base with mango flavoring.",
        price: "$7.00",
      },
      {
        name: "Pineapple Twist",
        description: "Soda base with pineapple flavoring.",
        price: "$7.00",
        popular: true,
      },
      {
        name: "Piña Colada",
        description: "Soda base with pineapple and coconut flavoring.",
        price: "$7.00",
      },
      {
        name: "Blue Lagoon (Cream)",
        description: "Soda base with cream, vanilla cream, and an orange slice.",
        price: "$7.00",
      },
      {
        name: "Cherry Lime",
        description: "Soda base with cherry and lime flavoring, garnished with lime wedge.",
        price: "$7.00",
      },
      {
        name: "Lime Rickey",
        description: "Soda base with lime flavoring and lime wedge.",
        price: "$7.00",
      },
      {
        name: "Green Apple",
        description: "Soda base with green apple flavoring, topped with a caramel apple pop.",
        price: "$7.00",
        popular: true,
      },
    ],
  },
];
