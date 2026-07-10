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
const LEGACY_SAMPLE_IDS = new Set(["1", "2", "3", "4"]);

function loadStoredRecipes() {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    const recipes = Array.isArray(parsed) ? parsed : [];
    const withoutLegacySamples = recipes.filter(
      (recipe) => !LEGACY_SAMPLE_IDS.has(recipe.id),
    );

    if (withoutLegacySamples.length !== recipes.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(withoutLegacySamples));
    }

    return withoutLegacySamples;
  } catch {
    return [];
  }
}

export function getRecipes() {
  return loadStoredRecipes();
}

export function getRecipeById(id) {
  return getRecipes().find((recipe) => recipe.id === id);
}

export function addRecipe(recipe) {
  const recipes = getRecipes();
  const nextRecipes = [recipe, ...recipes.filter((item) => item.id !== recipe.id)];

  try {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextRecipes));
      window.dispatchEvent(new CustomEvent("recipesUpdated"));
    }
  } catch {
    // Ignore persistence errors.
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
    images: [],
    ingredients: [createEmptyIngredient("ing-1")],
    instructions: [{ id: "step-1", text: "" }],
  };
}
