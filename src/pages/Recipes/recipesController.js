import {
  addRecipe,
  getDietaryOptions,
  getRecipeById,
  getRecipeCategories,
  getRecipeFormTemplate,
  getRecipeSortOptions,
  getRecipes,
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
    title: "Recipes",
    subtitle: "Browse, sort, and filter the cookbook for chef prep and admin review.",
    categories,
    sortOptions,
    recipes: filteredRecipes,
    searchQuery,
    selectedCategory,
    sortKey,
    viewMode,
  };
}

const buildRecipeForm = (recipe) => ({
  ...getRecipeFormTemplate(),
  ...recipe,
  prepTime: String(recipe.prepTime ?? 0),
  cookTime: String(recipe.cookTime ?? 0),
  servings: String(recipe.servings ?? 1),
  images: (recipe.imageUrls?.length ? recipe.imageUrls : recipe.imageUrl ? [recipe.imageUrl] : []).map(
    (preview, index) => ({ id: `saved-image-${index}`, preview, file: null }),
  ),
  ingredients: recipe.ingredients.map((ingredient) => ({
    ...ingredient,
    description: ingredient.description || ingredient.notes || "",
    alternative: ingredient.alternative || "",
  })),
});

export function buildAddRecipeViewModel(recipeId) {
  const existingRecipe = recipeId ? getRecipeById(recipeId) : null;

  return {
    categories: getRecipeCategories().filter((category) => category !== "All"),
    dietaryTypes: getDietaryOptions(),
    units: getRecipeUnits(),
    initialForm: existingRecipe
      ? buildRecipeForm(existingRecipe)
      : getRecipeFormTemplate(),
    existingRecipe,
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

export function createRecipePayload(form, existingRecipe = null) {
  const recipe = {
    id: existingRecipe?.id || String(Date.now()),
    title: form.title.trim(),
    description: form.description.trim(),
    category: form.category,
    dietaryType: form.dietaryType,
    prepTime: Number(form.prepTime) || 0,
    cookTime: Number(form.cookTime) || 0,
    servings: Number(form.servings) || 1,
    difficulty: form.difficulty || "Easy",
    isPublished: existingRecipe?.isPublished ?? false,
    createdAt: existingRecipe?.createdAt || new Date().toISOString(),
    chefNotes: form.chefNotes?.trim() || "",
    tags: form.tags.filter(Boolean),
    imageUrl: form.images[0]?.preview || "",
    imageUrls: form.images.map((image) => image.preview),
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

  const relatedRecipes = getRecipes()
    .filter(
      (item) =>
        item.id !== recipe.id &&
        (item.category === recipe.category ||
          item.dietaryType === recipe.dietaryType),
    )
    .slice(0, 3);

  return { recipe, relatedRecipes };
}
