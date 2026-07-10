import {
  addRecipe,
  getDietaryOptions,
  getRecipeById,
  getRecipeCategories,
  getRecipeFormTemplate,
  getRecipeSortOptions,
  getRecipes,
  getRecipesLibraryMeta,
  getRecipeUnits,
} from "./recipesDataSource";

export function buildRecipesViewModel({
  searchQuery,
  selectedCategory,
  sortKey,
  viewMode,
}) {
  const recipes = getRecipes();
  const categories = getRecipeCategories();
  const sortOptions = getRecipeSortOptions();
  const meta = getRecipesLibraryMeta();

  const filteredRecipes = recipes
    .filter((recipe) => {
      const matchesCategory =
        selectedCategory === "All" ||
        recipe.category === selectedCategory ||
        recipe.tags.some((tag) => tag === selectedCategory);
      const matchesSearch =
        !searchQuery ||
        [recipe.title, recipe.description, recipe.category, recipe.dietaryType]
          .join(" ")
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        recipe.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase()),
        );
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortKey === "Prep time") {
        return a.prepTime - b.prepTime;
      }
      if (sortKey === "Cook time") {
        return a.cookTime - b.cookTime;
      }
      if (sortKey === "A - Z") {
        return a.title.localeCompare(b.title);
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  return {
    title: meta.title,
    subtitle: meta.subtitle,
    stats: meta.stats,
    categories,
    sortOptions,
    recipes: filteredRecipes,
    searchQuery,
    selectedCategory,
    sortKey,
    viewMode,
  };
}

export function buildAddRecipeViewModel() {
  return {
    categories: getRecipeCategories().filter((category) => category !== "All"),
    dietaryTypes: getDietaryOptions(),
    units: getRecipeUnits(),
    initialForm: getRecipeFormTemplate(),
  };
}

export function validateRecipeForm(form) {
  const errors = {};

  if (!form.title.trim()) {
    errors.title = "Recipe name is required.";
  }

  if (!form.category) {
    errors.category = "Please select a recipe category.";
  }

  if (!form.dietaryType) {
    errors.dietaryType = "Please select a dietary type.";
  }

  if (
    !form.ingredients.length ||
    !form.ingredients.some((item) => item.name.trim())
  ) {
    errors.ingredients = "At least one ingredient is required.";
  }

  if (
    !form.instructions.length ||
    !form.instructions.some((step) => step.text.trim())
  ) {
    errors.instructions = "At least one cooking step is required.";
  }

  return errors;
}

export function createRecipePayload(form) {
  const recipe = {
    id: String(Date.now()),
    title: form.title.trim(),
    description: form.description.trim(),
    category: form.category,
    dietaryType: form.dietaryType,
    prepTime: Number(form.prepTime) || 0,
    cookTime: Number(form.cookTime) || 0,
    servings: Number(form.servings) || 1,
    difficulty: form.difficulty || "Easy",
    isPublished: false,
    createdAt: new Date().toISOString(),
    chefNotes: form.chefNotes?.trim() || "",
    tags: form.tags.filter(Boolean),
    imageUrl: form.imagePreview || "",
    ingredients: form.ingredients
      .filter((item) => item.name.trim())
      .map((item) => ({
        ...item,
        name: item.name.trim(),
        quantity: String(item.quantity).trim(),
        description: item.description?.trim() || "",
        alternative: item.alternative?.trim() || "",
      })),
    instructions: form.instructions.filter((step) => step.text.trim()),
  };

  addRecipe(recipe);
  return recipe;
}

export function buildRecipeDetailViewModel(recipeId) {
  const recipe = getRecipeById(recipeId);
  if (!recipe) {
    return null;
  }

  return { recipe };
}
