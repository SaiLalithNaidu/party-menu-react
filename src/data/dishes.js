// A condensed sample dataset inspired by the PDF mock data.
// Each dish has id, name, mealType (STARTER/MAIN COURSE/DESSERT/SIDES),
// type (VEG/NON-VEG), description, image (optional), category, and ingredients.

const dishes = [
  {
    id: 1,
    name: "Kadhai Paneer 1",
    mealType: "MAIN COURSE",
    type: "VEG",
    description: "Paneer cubes in spicy onion gravy with onions and capsicum cubes.",
    image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    category: { id: 1, name: "North Indian" },
    ingredients: [
      { name: "Paneer", qty: "250g" },
      { name: "Onion", qty: "2 small" },
      { name: "Capsicum", qty: "1 medium" }
    ]
  },
  {
    id: 2,
    name: "Hara Bhara Kebab",
    mealType: "STARTER",
    type: "VEG",
    description: "Spinach and pea kebab, shallow fried.",
    image: null,
    category: { id: 2, name: "Snacks" },
    ingredients: [
      { name: "Spinach", qty: "150g" },
      { name: "Green peas", qty: "100g" }
    ]
  },
  {
    id: 3,
    name: "Butter Chicken",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    description: "Creamy tomato-based curry with tender chicken.",
    image: null,
    category: { id: 3, name: "North Indian" },
    ingredients: [
      { name: "Chicken", qty: "500g" },
      { name: "Butter", qty: "50g" },
      { name: "Tomato puree", qty: "200g" }
    ]
  },
  {
    id: 4,
    name: "Gulab Jamun",
    mealType: "DESSERT",
    type: "VEG",
    description: "Classic syrupy Indian dessert.",
    image: null,
    category: { id: 4, name: "Sweets" },
    ingredients: [
      { name: "Khoya", qty: "200g" },
      { name: "Sugar syrup", qty: "200ml" }
    ]
  },
  {
    id: 5,
    name: "French Fries",
    mealType: "SIDES",
    type: "VEG",
    description: "Crispy salted fries.",
    image: null,
    category: { id: 5, name: "Sides" },
    ingredients: [
      { name: "Potato", qty: "3 large" },
      { name: "Salt", qty: "to taste" }
    ]
  },
  {
    id: 6,
    name: "Fish Fry",
    mealType: "STARTER",
    type: "NON-VEG",
    description: "Spiced shallow fried fish pieces.",
    image: null,
    category: { id: 6, name: "Seafood" },
    ingredients: [
      { name: "Fish", qty: "400g" },
      { name: "Spices", qty: "masala" }
    ]
  }
];

export default dishes;
