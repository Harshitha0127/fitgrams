import { useMemo, useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createEmptyIngredient } from "./recipesDataSource";
import {
  buildAddRecipeViewModel,
  buildRecipeDetailViewModel,
  buildRecipesViewModel,
  createRecipePayload,
  validateRecipeForm,
} from "./recipesController";

export const useRecipesStore = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortKey, setSortKey] = useState("Recently added");
  const [viewMode, setViewMode] = useState("grid");
  const [recipesVersion, setRecipesVersion] = useState(0);

  // listen for updates to recipes from the data source
  useEffect(() => {
    const handler = () => setRecipesVersion((v) => v + 1);
    if (typeof window !== "undefined") {
      window.addEventListener("recipesUpdated", handler);
    }

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("recipesUpdated", handler);
      }
    };
  }, []);

  const viewModel = useMemo(
    () =>
      buildRecipesViewModel({
        searchQuery,
        selectedCategory,
        sortKey,
        viewMode,
      }),
    [searchQuery, selectedCategory, sortKey, viewMode, recipesVersion],
  );

  const handleSearchChange = (event) => setSearchQuery(event.target.value);
  const handleCategoryChange = (category) => setSelectedCategory(category);
  const handleSortChange = (event) => setSortKey(event.target.value);
  const handleViewModeChange = (mode) => setViewMode(mode);
  const handleAddRecipe = () => navigate("/recipes/add");
  const handleRecipeClick = (id) => navigate(`/recipes/${id}`);

  return {
    ...viewModel,
    handleSearchChange,
    handleCategoryChange,
    handleSortChange,
    handleViewModeChange,
    handleAddRecipe,
    handleRecipeClick,
  };
};

export const useAddRecipeStore = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const viewModel = useMemo(() => buildAddRecipeViewModel(id), [id]);

  const [form, setForm] = useState(viewModel.initialForm);
  const [errors, setErrors] = useState({});
  const [tagInput, setTagInput] = useState("");

  const resetForm = () => {
    setForm(viewModel.initialForm);
    setErrors({});
    setTagInput("");
  };

  const handleFieldChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleIngredientChange = (index, field, value) => {
    setForm((current) => ({
      ...current,
      ingredients: current.ingredients.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const handleIngredientDelete = (index) => {
    setForm((current) => ({
      ...current,
      ingredients: current.ingredients.filter(
        (_, itemIndex) => itemIndex !== index,
      ),
    }));
  };

  const handleAddIngredient = () => {
    setForm((current) => ({
      ...current,
      ingredients: [
        ...current.ingredients,
        createEmptyIngredient(),
      ],
    }));
  };

  const handleInstructionChange = (index, value) => {
    setForm((current) => ({
      ...current,
      instructions: current.instructions.map((item, itemIndex) =>
        itemIndex === index ? { ...item, text: value } : item,
      ),
    }));
  };

  const handleInstructionDelete = (index) => {
    setForm((current) => ({
      ...current,
      instructions: current.instructions.filter(
        (_, itemIndex) => itemIndex !== index,
      ),
    }));
  };

  const handleAddInstruction = () => {
    setForm((current) => ({
      ...current,
      instructions: [
        ...current.instructions,
        { id: `step-${Date.now()}`, text: "" },
      ],
    }));
  };

  const handleTagInputChange = (event) => setTagInput(event.target.value);
  const handleAddTag = () => {
    const nextTag = tagInput.trim();
    if (!nextTag) return;
    setForm((current) => ({
      ...current,
      tags: current.tags.includes(nextTag)
        ? current.tags
        : [...current.tags, nextTag],
    }));
    setTagInput("");
  };

  const handleTagDelete = (tagToRemove) => {
    setForm((current) => ({
      ...current,
      tags: current.tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    setForm((current) => ({
      ...current,
      images: [
        ...current.images,
        ...files.map((file) => ({
          id: `image-${Date.now()}-${file.name}-${file.lastModified}`,
          file,
          preview: URL.createObjectURL(file),
        })),
      ],
    }));
    event.target.value = "";
  };

  const handleImageRemove = (imageId) => {
    setForm((current) => {
      const image = current.images.find((item) => item.id === imageId);
      if (image) URL.revokeObjectURL(image.preview);
      return {
        ...current,
        images: current.images.filter((item) => item.id !== imageId),
      };
    });
  };

  const handleSubmit = () => {
    const validationErrors = validateRecipeForm(form);
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    const recipe = createRecipePayload(form, viewModel.existingRecipe);
    navigate(viewModel.existingRecipe ? `/recipes/${recipe.id}` : "/recipes");
  };

  const handleReset = resetForm;
  const handleCancel = () => navigate("/recipes");

  return {
    form,
    errors,
    categories: viewModel.categories,
    isEditing: Boolean(viewModel.existingRecipe),
    dietaryTypes: viewModel.dietaryTypes,
    units: viewModel.units,
    tagInput,
    images: form.images,
    handleFieldChange,
    handleIngredientChange,
    handleIngredientDelete,
    handleAddIngredient,
    handleInstructionChange,
    handleInstructionDelete,
    handleAddInstruction,
    handleTagInputChange,
    handleAddTag,
    handleTagDelete,
    handleImageUpload,
    handleImageRemove,
    handleSubmit,
    handleReset,
    handleCancel,
  };
};

export const useRecipeDetailStore = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const viewModel = useMemo(() => buildRecipeDetailViewModel(id), [id]);

  const handleBack = () => navigate("/recipes");
  const handlePrint = () => window.print();
  const handleRecipeClick = (recipeId) => navigate(`/recipes/${recipeId}`);
  const handleEdit = () => navigate(`/recipes/${id}/edit`);

  return {
    ...viewModel,
    handleBack,
    handlePrint,
    handleEdit,
    handleRecipeClick,
  };
};

export default useRecipesStore;
