function photo(id: string) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop`;
}

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  tags?: string[];
};

export type MenuCategory = {
  id: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
  items: MenuItem[];
};

const item = (
  name: string,
  price: string,
  description = "",
  tags?: string[],
): MenuItem => ({
  name,
  price,
  description,
  ...(tags ? { tags } : {}),
});

const pizza = (sm: string, md: string, lg: string, xl: string) =>
  `SM 10" ${sm} · MD 12" ${md} · LG 14" ${lg} · XL 16" ${xl}`;

export const menuCategories: MenuCategory[] = [
  // 1. PIZZA
  {
    id: "pizza",
    title: "Pizza",
    description:
      "Build your pizza with our selection of fresh toppings and cheeses.",
    image: {
      src: photo("1513104890138-7c749659a591"),
      alt: "Freshly baked cheese pizza",
    },
    items: [
      item(
        "Cheese",
        pizza("$10.99", "$12.99", "$15.99", "$16.99"),
        "Classic cheese pizza.",
      ),
      item(
        "Topping",
        pizza("$1.49", "$1.75", "$1.99", "$2.49"),
        "Black olives, Green Olives, white Onion, Red onion, Garlic, Green pepper, Red Pepper, Mushroom, Pineapple, Tomato, Spinach, Broccoli, Sweet Corn, Banana Pepper, Jalapenos, Bacon, Green Chili, Pepperoni, Grilled Chicken, Sausage, Ham, Cheddar Cheese, Extra Cheese.",
      ),
    ],
  },

  // 2. TIGER SPECIALITY PIZZA
  {
    id: "tiger-speciality-pizza",
    title: "Tiger Speciality",
    description:
      "Our signature pizzas featuring tandoori flavours, creamy sauces and generous toppings.",
    image: {
      src: photo("1571407970349-bc81e7e96d47"),
      alt: "Tiger speciality pizza",
    },
    items: [
      item(
        "Butter Chicken Pizza",
        pizza("$12.99", "$14.99", "$17.99", "$22.99"),
        "Creamy Butter Sauce, Butter Chicken, Cilantro, Mozzarella Cheese.",
      ),
      item(
        "Chicken Tikka Pizza",
        pizza("$12.99", "$14.99", "$17.99", "$22.99"),
        "Tikka masala sauce, tandoori grilled chicken, onion, green pepper, cilantro.",
      ),
      item(
        "Ckn Seekh Kabab Pizza",
        pizza("$13.99", "$14.99", "$18.99", "$22.99"),
        "Skewers Ground Herbs Spices Meat, Red pepper, Onion, Garlic, cilantro.",
      ),
      item(
        "Tandoori Chicken Pizza",
        pizza("$13.99", "$14.99", "$18.99", "$22.99"),
        "Tandoori pizza sauce, tandoori chicken, onion, red-green pepper, Green chili, garnish with cilantro.",
        ["Hot"],
      ),
      item(
        "Lamb tikka Pizza",
        pizza("$16.99", "$18.99", "$21.99", "$25.99"),
        "Tikka masala sauce, soft tender lamb meat, onion, green pepper, garnish with cilantro.",
      ),
      item(
        "Chili Chicken Pizza",
        pizza("$12.99", "$14.99", "$17.99", "$22.99"),
        "Marinated hot & sweet chili chicken, green bell peppers, red onions, mozzarella, and house chili sauce, garnish with cilantro.",
      ),
      item(
        "Paneer Tikka Pizza",
        pizza("$12.99", "$14.99", "$17.99", "$22.99"),
        "Tandoori grilled Indian cheese, tikka sauce, red pepper, green pepper, onion, garnish with cilantro.",
        ["Vegetarian"],
      ),
      item(
        "Tandoori Veggie Pizza",
        pizza("$12.99", "$14.99", "$17.99", "$22.99"),
        "Tandoori pizza sauce, paneer, onion, red pepper, green chili, mashed potato, garnish with cilantro.",
        ["Vegetarian", "Hot"],
      ),
      item(
        "Veggie Tikka Pizza",
        pizza("$12.99", "$14.99", "$17.99", "$22.99"),
        "Tikka Masala sauce, Paneer, green beans, onion, cauliflower garnish with cilantro.",
        ["Vegetarian"],
      ),
    ],
  },

  // 3. CLASSIC PIZZA
  {
    id: "classic-pizza",
    title: "Classic Pizza",
    description:
      "Classic pizza favourites made fresh with quality ingredients.",
    image: {
      src: photo("1513104890138-7c749659a591"),
      alt: "Classic freshly baked pizza",
    },
    items: [
      item(
        "Garden Veggie Pizza",
        pizza("$12.99", "$14.99", "$16.99", "$19.99"),
        "Mushroom, Onion, Green Pepper, Spinach, Black Olives, Corn.",
        ["Vegetarian"],
      ),
      item(
        "Greek Pizza",
        pizza("$12.99", "$14.99", "$16.99", "$19.99"),
        "Spinach, Tomato, Feta Cheese, Red onion, Mozzarella Cheese, Kalamata Olives, drizzle of extra virgin olive oil.",
        ["Vegetarian"],
      ),
      item(
        "Hawaiian Pizza",
        pizza("$12.99", "$14.99", "$16.99", "$19.99"),
        "Ham & Pineapple.",
      ),
      item(
        "Pepperoni Blast",
        pizza("$12.99", "$14.99", "$16.99", "$19.99"),
        "Extra Pepperoni, Extra Cheese.",
      ),
      item(
        "Sizzling Pizza",
        pizza("$12.99", "$14.99", "$16.99", "$19.99"),
        "Chicken Tikka, Pepperoni, Onion, Jalapenos.",
      ),
      item(
        "Hot Shot",
        pizza("$12.99", "$14.99", "$16.99", "$19.99"),
        "Pepperoni, Onion, Green Pepper, Jalapenos.",
        ["Hot"],
      ),
      item(
        "BBQ Chicken Pizza",
        pizza("$12.99", "$14.99", "$16.99", "$19.99"),
        "BBQ Grilled Chicken, Red pepper, Onion BBQ sauce (no pizza sauce).",
      ),
      item(
        "House Special Pizza",
        pizza("$12.99", "$14.99", "$16.99", "$19.99"),
        "Pepperoni, Sausage, Ham, Green Pepper, Onion, Mushroom.",
      ),
      item(
        "Meat Lover Pizza",
        pizza("$14.99", "$17.99", "$19.99", "$21.99"),
        "Sausage, Ham, Pepperoni, chicken, Bacon, and onion.",
      ),
    ],
  },

  // 4. APPETIZER
  {
    id: "appetizers",
    title: "Appetizer",
    description:
      "Crispy starters, Indo-Chinese favourites and flavourful bites.",
    image: {
      src: photo("1601050690597-df0568f70950"),
      alt: "Freshly prepared appetizers",
    },
    items: [
      item(
        "Veg Samosa",
        "$5.99",
        "Crispy turnover filled with mildly spiced potato & peas.",
        ["Vegetarian"],
      ),
      item(
        "Aloo Chap",
        "$9.99",
        "Crispy golden potato patties seasoned with Himalayan herbs.",
        ["Vegetarian"],
      ),
      item(
        "Samosa or Aloo Chap Chat",
        "$9.99",
        "Crunchy mashed samosa topped with peas curry garnish with onion, tomato, yogurt & chutney.",
        ["Vegetarian"],
      ),
      item(
        "Pari Puri",
        "$7.99",
        "Flour balls fried until crispy, filled with spiced potato, peas. Served with a spiced dipping liquified sauce. (Popular Street snack)",
        ["Vegetarian"],
      ),
      item(
        "Gobi Manchurian",
        "$10.99",
        "Crispy, sweet, tangy & slightly spicy indo-chines dish with cauliflower florets.",
        ["Vegetarian"],
      ),
      item(
        "Sesame Gobi",
        "$10.99",
        "Cauliflower florets with honey, soy sauce & topped with Sesame seeds.",
        ["Vegetarian"],
      ),
      item(
        "Masala Fries",
        "$11.99",
        "Deep-fried fires, cheese, seasoned herbs & butter sauce. Irresistibility flavorful spices.",
        ["Vegetarian"],
      ),
      item(
        "Chilly Paneer",
        "$11.99",
        "Golden fried cottage cheese sauteed with bell peppers, onion, Chilli garlic sauce for bold Indochinese flavor.",
        ["Vegetarian"],
      ),
      item(
        "Amritsari Fish Fry",
        "$10.99",
        "Chunks of marinated fish lightly fired in special batter.",
      ),
      item(
        "Chicken 65",
        "$11.99",
        "Crispy deep-fried chicken bites, seasoned with Irresistibility flavorful spices.",
      ),
      item(
        "Dragon Chicken",
        "$12.99",
        "Crispy chicken Strips tossed with onion, red, green bell peppers, dry Red chili, in hot spicey sauce garnish with sesame.",
        ["Hot"],
      ),
      item(
        "Chicken Chilly",
        "$11.99",
        "Cubes of marinated fried chicken tossed with onion Pepper in chilly garlic sauce.",
      ),
      item(
        "Ginger Chicken",
        "$12.99",
        "Marinated fried chicken tossed with onion, Pepper & spiced flavored with fresh ginger.",
      ),
      item(
        "Darbar Chicken",
        "$12.99",
        "Crunchy chicken in a rich, tangy yogurt-spice glaze with Special house spices & garnish with cashew nut. Aromatic herbs.",
      ),
    ],
  },

  // 5. FROM THE EVEREST
  {
    id: "from-the-everest",
    title: "From the Everest",
    description:
      "Himalayan dumplings, traditional Nepali dishes and street-food favourites.",
    image: {
      src: photo("1563245372-f21724e3856d"),
      alt: "Freshly steamed Himalayan momos",
    },
    items: [
      item(
        "Steam Momo (dumpling)",
        "Chicken $13.99 · Veg $12.99",
        "Freshly made filling with chicken, veggies perfectly steamed to retain juiciness.",
      ),
      item(
        "Chilly Momo",
        "Chicken $14.99 · Veg $13.99",
        "Stir fried dumpling with onion, green pepper in sweet & Hot chilly garlic sauce.",
      ),
      item(
        "Jhol Momo",
        "Chicken $14.99 · Veg $13.99",
        "Steamed dumpling drowned in a bowl of special Himalayan liquid sauce.",
      ),
      item(
        "Kurkure Momo",
        "Chicken $14.99 · Veg $13.99",
        "Lightly seasoned, breaded for crunchiness, deep fried until crispy golden brown.",
      ),
      item(
        "Kothey Momo",
        "Chicken $14.99 · Veg $13.99",
        "Phenomenal, half steam & half buttered pan fried dumplings.",
      ),
      item(
        "Gilo Chatpate",
        "$9.99",
        "Dried noodles mixed with potato, onion, cucumber, tomato, dry Peas, puffs rice, roasted peanuts, house made liquid sauce.",
      ),
      item(
        "Sekuwa Khaja Set",
        "Chicken $15.99 · Mutton $17.99",
        "Tender meat marinated in Himalayan herbs & spices cooked in tandoor in a traditional Nepalese style (Served with flattened rice Nepali style Radish pickle and salad).",
      ),
      item(
        "Goat Bhutan Set",
        "$17.99",
        "Traditionally slow-cooked goat tripe with boneless meat in aromatic Nepali Spices, (Served with flattened rice Nepali style Radish pickle and salad).",
      ),
      item(
        "Mutton Sukuti Set",
        "$19.99",
        "Traditional Nepali-style dried meat tossed with chef special spices, chewy (Served with flattened rice, roasted soybeans and salad).",
      ),
      item(
        "Chow Mein / Fried Rice",
        "Veg $12.99 · Egg $13.99 · Chicken $13.99 · Shrimp $15.99",
        "Savory stirs fried noodles loaded with veggies, Street style. Savory stirs fried rice loaded with veggies, street style.",
      ),
    ],
  },

  // 6. TIGER SIGNATURE
  {
    id: "tiger-signature",
    title: "Tiger Signature",
    description:
      "Traditional Indian curries and signature dishes. Served with rice.",
    image: {
      src: photo("1631452180519-c014fe946bc7"),
      alt: "Indian curry served with rice",
    },
    items: [
      item(
        "Curry",
        "Chicken $17.99 · Lamb $19.99 · Goat $19.99",
        "Meat cooked in aromatic curry sauce with Indian herbs & spices.",
      ),
      item(
        "Pista Korma",
        "Chicken $17.99 · Lamb $19.99 · Goat $19.99",
        "Traditional Mughlai meat cooked in rich tomato-onion & pistachio creamy sauce. A Royal Delicacy.",
      ),
      item(
        "Saag / Spinach",
        "Chicken $17.99 · Lamb $19.99 · Goat $19.99",
        "Delicately spiced cooked in spinach lightly creamy, herb & Spices.",
      ),
      item(
        "Tikka Masala",
        "Chicken $17.99 · Lamb $19.99 · Goat $19.99",
        "Overnight marinated meat simmered in creamy tomato-onion sauce with diced onion and bell pepper.",
      ),
      item(
        "Butter Chicken",
        "$18.99",
        "Tender chicken Simmered in a creamy tomato-based sauce.",
        ["House Favourite"],
      ),
      item(
        "Butter Chicken Pasta",
        "$16.99",
        "Spiced creamy butter sauce, chicken on a bed of pasta.",
      ),
      item(
        "Kadai Chicken",
        "$17.99",
        "Rich in flavor, cooked in high heat in a wok with fresh tomatoes, onions & bell peppers with special spices.",
      ),
      item(
        "Mango Chicken",
        "$17.99",
        "Chicken simmered in mango sauce flavored with chef's Special spices.",
      ),
      item(
        "Chicken Methi Malai",
        "$17.99",
        "Semi-creamy, cooked with aromatic fenugreek leaves in a luscious sauce.",
      ),
      item(
        "Sukha Goat",
        "$24.99",
        "Goat dry tossed with fresh tomato, onion, ginger, garlic & Aromatic Indian spices.",
      ),
      item(
        "Butter Salmon or Shrimp",
        "$21.99",
        "Salmon or Shrimp cooked in buttered creamy tomato-based gravy.",
      ),
      item(
        "Seafood Tikka Masala",
        "$21.99",
        "Salmon and shrimp simmered in creamy sauce with diced bell And onion.",
      ),
    ],
  },

  // 7. VEGETARIAN CLASSIC
  {
    id: "vegetarian-classic",
    title: "Vegetarian Classic",
    description: "Traditional vegetarian favourites. Served with rice.",
    image: {
      src: photo("1512621776951-a57141f2eefd"),
      alt: "Vegetarian Indian dishes",
    },
    items: [
      item(
        "Dal Tadka",
        "$14.99",
        "Yello lentils tempered with ginger, garlic and spices.",
        ["Vegetarian"],
      ),
      item(
        "Chana Masala",
        "$15.99",
        "Chickpeas cooked in fresh tomato, ginger, garlic & curry gravy.",
        ["Vegetarian"],
      ),
      item(
        "Mix Vegetable Curry",
        "$15.99",
        "Fresh mixed vegetable cooked in curry sauce with house spices.",
        ["Vegetarian"],
      ),
      item(
        "Vegetable Koram",
        "$16.99",
        "Fresh mixed vegetable gently cooked in creamy almond paste & spices.",
        ["Vegetarian"],
      ),
      item(
        "Bhindi Do Pyaza",
        "$16.99",
        "Okra sauteed with fresh onion, tomato, ginger, garlic & spices.",
        ["Vegetarian"],
      ),
      item(
        "Masaledar Aloo Gobi",
        "$16.99",
        "Cauliflower & potato cooked in freshly made tomato onion gravy & spiced with selected Indian spices.",
        ["Vegetarian"],
      ),
      item(
        "Palak Paneer",
        "$17.99",
        "Fresh homemade cottage cheese gently cooked with garden Spinach mildly creamy spice.",
        ["Vegetarian"],
      ),
      item(
        "Matar Paneer",
        "$17.99",
        "Cottage cheese & fresh peas cooked in lightly creamy onion gravy.",
        ["Vegetarian"],
      ),
      item(
        "Paneer Butter Masala",
        "$17.99",
        "Cottage cheese simmered in creamy tomato buttery gravy.",
        ["Vegetarian"],
      ),
      item(
        "Kadai Paneer",
        "$17.99",
        "Cottage Cheese cooked with diced onion bell pepper in semi-Gravy sauce.",
        ["Vegetarian"],
      ),
      item(
        "Paneer Tikka Masala",
        "$17.99",
        "Cottage cheese cooked in onion-tomato creamy sauce with cube.",
        ["Vegetarian"],
      ),
    ],
  },

  // 8. TANDOOR
  {
    id: "tandoor",
    title: "Tandoor",
    description:
      "Tandoori favourites marinated with spices and cooked in a traditional clay oven. Served with naan bread.",
    image: {
      src: photo("1631292784640-2b24be784d5d"),
      alt: "Tandoori grilled dishes",
    },
    items: [
      item(
        "Paneer Tikka",
        "$17.99",
        "Mildly marinated Indian Cottage cheese grilled with onion, bell peppers.",
        ["Vegetarian"],
      ),
      item(
        "Tandoori Wings 6Pcs",
        "$11.99",
        "Chicken wings seasoned with Indian spices and cooked in tandoori clay oven.",
      ),
      item(
        "Tandoori Chicken",
        "$17.99",
        "King of kabob, chicken marinated overnight with yogurt, ginger Garlic & special tandoori seasoning, grilled in a clay oven.",
      ),
      item(
        "Chicken Seekh Kabob",
        "$17.99",
        "Juicy ground chicken skewers, grilled to perfection bursting with Flavor.",
      ),
      item(
        "Grilled Salmon",
        "$21.99",
        "Salmon marinated in yogurt, mild spices & seasoning, grilled to Perfection in a clay oven.",
      ),
      item(
        "Tandoori Prawns",
        "$21.99",
        "Marinated jumbo prawns, mild spices & seasoning, grilled to Perfection.",
      ),
      item(
        "Lamb Chop",
        "$26.99",
        "Tender, succulent lamb chops, grilled to perfection with Aromatic herbs.",
      ),
    ],
  },

  // 9. NAAN / BREAD
  {
    id: "naan-bread",
    title: "Naan / Bread",
    description: "Freshly prepared Indian breads straight from the clay oven.",
    image: {
      src: photo("1596040033229-a9821ebd058d"),
      alt: "Fresh naan and Indian bread",
    },
    items: [
      item(
        "Butter Naan",
        "$3.99",
        "Fluffy, soft, unleavened flour bread straight from a clay oven.",
        ["Vegetarian"],
      ),
      item(
        "Tandoori Roti",
        "$3.99",
        "Unleavened hand-tossed wheat bread freshly baked in tandoor.",
        ["Vegetarian"],
      ),
      item(
        "Garlic Naan",
        "$4.99",
        "Topped with freshly chopped garlic, cilantro baked in a tandoor.",
        ["Vegetarian"],
      ),
      item(
        "Bullet Naan",
        "$4.99",
        "Stuffed with fresh hot chili, every bite has a kick.",
        ["Vegetarian", "Hot"],
      ),
      item("Cheese Naan", "$5.99", "Fresh fluffy bread stuffed with cheese.", [
        "Vegetarian",
      ]),
      item(
        "Aloo Paratha",
        "$5.99",
        "leavened whole wheat bread, stuffed with mild spice potato.",
        ["Vegetarian"],
      ),
      item(
        "Onion kulchha",
        "$5.99",
        "Naan stuffed with mildly spiced chopped onion and cilantro.",
        ["Vegetarian"],
      ),
      item(
        "Chole Bhature",
        "$16.99",
        "Warm, fluffy sourdough bread, deep fried with a side off.",
        ["Vegetarian"],
      ),
    ],
  },

  // 10. BIRYANI
  {
    id: "biryani",
    title: "Biryani",
    description:
      "Aromatic basmati rice with fresh mint, delicate spices and your choice of meat or vegetables.",
    image: {
      src: photo("1631515243349-e0cb75fb8d3a"),
      alt: "Indian biryani rice",
    },
    items: [
      item(
        "Biryani",
        "Veg $13.99 · Chicken $16.99 · Goat $17.99 · Lamb $17.99 · Shrimp $17.99",
        "A delightful combination of meat or veggie cooked with special selected basmati Rice, herbs, aroma of fresh mint & delicate spices. Served with Raita/yogurt sauce.",
      ),
    ],
  },

  // 11. WINGS
  {
    id: "wings",
    title: "Wings",
    description:
      "Choose your favourite sauce or dry rub. Available in three serving sizes.",
    image: {
      src: photo("1552566626-52f8b828add9"),
      alt: "Crispy chicken wings",
    },
    items: [
      item(
        "Wings",
        "6pcs $9.99 · 12pcs $18.99 · 18pcs $26.99",
        "Wet Sauce – Mild, Hot, Buffalo, Garlic parmesan, BBQ, General Tso, Lemon pepper, sweet chilly, Honey hot, Mango habanero. Dry Rub – Lemon pepper, Cajun, Old Bay, BBQ.",
      ),
    ],
  },

  // 12. KIDS CORNER
  {
    id: "kids-corner",
    title: "Kids Corner",
    description:
      "Comforting favourites for our younger guests. Chicken Nuggets and Chicken Popcorn served with fries & ketchup.",
    image: {
      src: photo("1551782450-a2132b4ba21d"),
      alt: "Kids meal with fries",
    },
    items: [
      item("Fries", "$5.99", "Golden crispy fries.", ["Vegetarian"]),
      item("Spring Roll", "$5.99", "Crispy spring roll.", ["Vegetarian"]),
      item("Chicken Nuggets", "$9.99", "Served with fries & ketchup."),
      item("Chicken Popcorn", "$9.99", "Served with fries & ketchup."),
      item("Mozzarella Sticks 6pcs", "$5.99", "Mozzarella sticks."),
      item(
        "Butter Chicken Pasta",
        "$9.99",
        "Pasta cooked in creamy butter sauce. Delicous!!",
      ),
      item("Kids Butter Chicken", "$9.99", "Kids butter chicken."),
    ],
  },

  // 13. CHEF'S SPECIAL
  {
    id: "chefs-special",
    title: "Chef's Special",
    description:
      "Special house creations featuring creamy butter sauces and bold Indo-Chinese flavours.",
    image: {
      src: photo("1603894584373-5ac82b2ae398"),
      alt: "Chef special chicken dishes",
    },
    items: [
      item(
        "Butter Chicken Momo",
        "$14.99",
        "Phenomenal, buttered pan-fried dumplings slowly Simmered in creamy butter sauce.",
      ),
      item(
        "Butter Chicken wings 8pcs",
        "$14.99",
        "Crispy wings tossed in signature creamy butter sauce. Delicious!!",
      ),
      item(
        "Chili Chicken Wings",
        "$14.99",
        "Crispy wings tossed in s bold Indo-Chinese chili sauce with peppers, & Onion. Delicious!!",
      ),
    ],
  },

  // 14. SOUP / SALAD / SIDE / DRINKS
  {
    id: "soup-salad-side-drinks",
    title: "Soup / Salad / Side / Drinks",
    description:
      "Fresh accompaniments, comforting soups and refreshing drinks.",
    image: {
      src: photo("1544145945-f90425340c7e"),
      alt: "Refreshing drinks and accompaniments",
    },
    items: [
      item(
        "Mulligatawny Soup",
        "$7.99",
        "Freshly made lentils simmered in house spices.",
        ["Vegetarian"],
      ),
      item(
        "Hot & Sour Soup",
        "$7.99",
        "A bold, tangy & spicy with fresh vegetable & egg.",
      ),
      item(
        "House Salad",
        "$7.99",
        "Garden fresh lettuce, cucumber, tomato, onion topped with Lemon wedge.",
        ["Vegetarian"],
      ),
      item("Cucumber Raita", "$2.99", "Cooling yogurt accompaniment.", [
        "Vegetarian",
      ]),
      item("Basmati Rice", "$3.99", "Fragrant basmati rice.", ["Vegetarian"]),
      item("Momo Chutney 4oz", "$1.99", "House momo dipping chutney.", [
        "Vegetarian",
      ]),
      item("Masala Chai", "$3.99", "Traditional Indian spiced tea."),
      item("Salted Lassi", "$4.99", "Traditional salted yogurt drink."),
      item("Sweet Lassi", "$4.99", "Traditional sweet yogurt drink."),
      item("Mango Lassi", "$4.99", "Refreshing mango yogurt drink."),
      item("Lychee / Guava / Mango Juice", "$3.99", "Refreshing fruit juice."),
    ],
  },

  // 15. SWEET TREATS
  {
    id: "sweet-treats",
    title: "Sweet Treats",
    description: "Finish your meal with something sweet.",
    image: {
      src: photo("1551024506-0bccd828d307"),
      alt: "Desserts and sweet treats",
    },
    items: [
      item(
        "Gulab Jamun",
        "$5.99",
        "Dry milk balls in syrup, touch of pistachio and coconut.",
        ["Vegetarian"],
      ),
      item(
        "Kheer",
        "$5.99",
        "Rice pudding, sweet & creamy & garnish with nuts.",
        ["Vegetarian"],
      ),
      item("Ney Style Cheesecake", "$5.99", "New York-style cheesecake."),
      item("Limoncello", "$5.99", "Limoncello dessert."),
      item("Carrot cake", "$5.99", "Carrot cake."),
      item("Desi Pazookie", "$6.99", "Gulab jamun in vanilla ice cream.", [
        "Vegetarian",
      ]),
      item(
        "Falooda Kulfi",
        "$6.99",
        "Sweet rice noodles, kulfi, basil seeds & roof Azah. Delicious!!",
        ["Vegetarian"],
      ),
    ],
  },
];
