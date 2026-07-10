const recipeLibrary = [
  {
    id: "1",
    title: "Harissa Tofu Bowl",
    description:
      "A balanced, high-protein bowl with fresh greens, grains, and protein.",
    category: "Dinner",
    dietaryType: "Vegan",
    prepTime: 15,
    cookTime: 12,
    servings: 2,
    difficulty: "Easy",
    isPublished: true,
    chefNotes:
      "Prep grains first, keep vegetables separate until service, and hold dressing on the side for the first plating run.",
    tags: ["Vegan", "High Protein"],
    imageUrl: "",
    createdAt: "2026-07-01T10:20:00.000Z",
    ingredients: [
      {
        id: "ing-1",
        name: "Quinoa",
        quantity: "1",
        unit: "cup",
        notes: "rinsed",
      },
      {
        id: "ing-2",
        name: "Spinach",
        quantity: "2",
        unit: "cups",
        notes: "packed",
      },
      {
        id: "ing-3",
        name: "Roasted chickpeas",
        quantity: "1",
        unit: "cup",
        notes: "crispy",
      },
    ],
    instructions: [
      {
        id: "step-1",
        text: "Cook quinoa and let it cool slightly before assembling.",
      },
      {
        id: "step-2",
        text: "Layer greens, grains, vegetables, and protein in each bowl.",
      },
      {
        id: "step-3",
        text: "Finish with dressing, seeds, and fresh herbs just before serving.",
      },
    ],
  },
  {
    id: "2",
    title: "Herb Chicken Wrap",
    description:
      "A savory lunch wrap with tender chicken, herbs, and crisp vegetables.",
    category: "Lunch",
    dietaryType: "Non-Veg",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    isPublished: true,
    chefNotes:
      "Warm the wrap lightly before filling and keep the dressing on the side for service.",
    tags: ["Lunch"],
    imageUrl: "",
    createdAt: "2026-06-28T14:40:00.000Z",
    ingredients: [
      {
        id: "ing-4",
        name: "Chicken breast",
        quantity: "2",
        unit: "pcs",
        notes: "grilled",
      },
      {
        id: "ing-5",
        name: "Tortilla",
        quantity: "4",
        unit: "pcs",
        notes: "soft",
      },
      {
        id: "ing-6",
        name: "Mixed greens",
        quantity: "1",
        unit: "cup",
        notes: "washed",
      },
    ],
    instructions: [
      {
        id: "step-4",
        text: "Season and grill the chicken until cooked through.",
      },
      {
        id: "step-5",
        text: "Assemble the wrap with chicken, herbs, and vegetables.",
      },
      { id: "step-6", text: "Fold and cut each wrap before serving." },
    ],
  },
  {
    id: "3",
    title: "Berry Overnight Oats",
    description:
      "A light breakfast with creamy oats, berries, and plant-based protein.",
    category: "Breakfast",
    dietaryType: "Vegetarian",
    prepTime: 8,
    cookTime: 0,
    servings: 2,
    difficulty: "Easy",
    isPublished: false,
    chefNotes:
      "Prepare the night before and add fresh berries just before service.",
    tags: ["Breakfast"],
    imageUrl: "",
    createdAt: "2026-06-22T08:10:00.000Z",
    ingredients: [
      {
        id: "ing-7",
        name: "Rolled oats",
        quantity: "1",
        unit: "cup",
        notes: "gluten-free",
      },
      {
        id: "ing-8",
        name: "Almond milk",
        quantity: "1",
        unit: "cup",
        notes: "unsweetened",
      },
      {
        id: "ing-9",
        name: "Berries",
        quantity: "1",
        unit: "cup",
        notes: "fresh",
      },
    ],
    instructions: [
      {
        id: "step-7",
        text: "Combine oats, milk, and sweetener in a jar and refrigerate overnight.",
      },
      { id: "step-8", text: "Top with fresh berries and nuts before serving." },
    ],
  },
  {
    id: "4",
    title: "Roasted Veg Tray",
    description:
      "A colorful roasted vegetable platter with savory herbs and bright seasoning.",
    category: "Dinner",
    dietaryType: "Vegan",
    prepTime: 14,
    cookTime: 25,
    servings: 6,
    difficulty: "Easy",
    isPublished: true,
    chefNotes:
      "Roast vegetables in a single layer and season generously with olive oil and herbs.",
    tags: ["Vegan"],
    imageUrl: "",
    createdAt: "2026-06-18T09:15:00.000Z",
    ingredients: [
      {
        id: "ing-10",
        name: "Carrots",
        quantity: "3",
        unit: "pcs",
        notes: "peeled",
      },
      {
        id: "ing-11",
        name: "Zucchini",
        quantity: "2",
        unit: "pcs",
        notes: "sliced",
      },
      {
        id: "ing-12",
        name: "Bell peppers",
        quantity: "2",
        unit: "pcs",
        notes: "mixed colors",
      },
    ],
    instructions: [
      { id: "step-9", text: "Toss vegetables with oil, salt, and herbs." },
      { id: "step-10", text: "Roast on a tray until tender and caramelized." },
      { id: "step-11", text: "Serve warm with a squeeze of lemon." },
    ],
  },
];

const categories = [
  "All",
  "Breakfast",
  "Lunch",
  "Dinner",
  "Vegan",
  "High Protein",
];
const dietaryOptions = ["Vegetarian", "Vegan", "Non-Veg"];
const sortOptions = ["Recently added", "Prep time", "Cook time", "A - Z"];
const units = [
  "cup",
  "cups",
  "pcs",
  "tbsp",
  "tsp",
  "ml",
  "l",
  "g",
  "kg",
  "oz",
  "lb",
  "slice",
  "pinch",
];

const STORAGE_KEY = "recipes_storage";

function loadStoredRecipes() {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getRecipes() {
  const storedRecipes = loadStoredRecipes();
  if (storedRecipes.length === 0) {
    return [...recipeLibrary];
  }

  return [
    ...storedRecipes,
    ...recipeLibrary.filter(
      (recipe) => !storedRecipes.some((saved) => saved.id === recipe.id),
    ),
  ];
}

export function getRecipeById(id) {
  return getRecipes().find((recipe) => recipe.id === id);
}

export function addRecipe(recipe) {
  const recipes = getRecipes();
  const nextRecipes = [
    recipe,
    ...recipes.filter((item) => item.id !== recipe.id),
  ];

  try {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextRecipes));
      window.dispatchEvent(new CustomEvent("recipesUpdated"));
    }
  } catch {
    // ignore persistence errors
  }
}

export function getRecipeCategories() {
  return categories;
}

export function getDietaryOptions() {
  return dietaryOptions;
}

export function getRecipeSortOptions() {
  return sortOptions;
}

export function getRecipeUnits() {
  return units;
}

export function createEmptyIngredient(id = `ing-${Date.now()}`) {
  return {
    id,
    name: "",
    quantity: "",
    unit: "cup",
    description: "",
    alternative: "",
  };
}

export function getRecipesLibraryMeta() {
  const recipes = getRecipes();
  const totalRecipes = recipes.length;
  const drafts = recipes.filter((recipe) => !recipe.isPublished).length;
  const veganCount = recipes.filter(
    (recipe) => recipe.dietaryType === "Vegan",
  ).length;
  const under30 = recipes.filter(
    (recipe) => recipe.prepTime + recipe.cookTime <= 30,
  ).length;

  return {
    title: "Recipes",
    subtitle:
      "Browse, sort, and filter the cookbook for chef prep and admin review.",
    stats: [
      { id: "total", label: "Total recipes", value: String(totalRecipes) },
      { id: "drafts", label: "Drafts", value: String(drafts) },
      { id: "vegan", label: "Vegan recipes", value: String(veganCount) },
      { id: "under30", label: "Under 30 min", value: String(under30) },
    ],
  };
}

export function getRecipeFormTemplate() {
  return {
    title: "",
    description: "",
    category: "Lunch",
    dietaryType: "Vegetarian",
    prepTime: "15",
    cookTime: "20",
    servings: "4",
    difficulty: "Easy",
    chefNotes: "",
    tags: [],
    imageFile: null,
    imagePreview: "",
    ingredients: [createEmptyIngredient("ing-1")],
    instructions: [{ id: "step-1", text: "" }],
  };
}
