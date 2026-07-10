import {
  Add as AddIcon,
  CloudUploadOutlined as CloudUploadOutlinedIcon,
  Delete as DeleteIcon,
  ImageOutlined as ImageOutlinedIcon,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Chip,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import CustomButton from "../../components/common/CustomButton";
import FormSection from "../../components/common/FormSection";
import Navbar from "../../components/common/Navbar";
import IngredientFields from "./IngredientFields";
import { useAddRecipeStore } from "./recipesStore";

const sectionActionSx = {
  bgcolor: "#e8f5e9",
  color: "#2e7d32",
  borderRadius: 1.5,
  px: 1.25,
  py: 0.5,
  fontSize: 12,
  fontWeight: 600,
  textTransform: "none",
  "&:hover": { bgcolor: "#d9efdb" },
};

const AddRecipePage = () => {
  const {
    form,
    errors,
    categories,
    dietaryTypes,
    units,
    tagInput,
    imagePreview,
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
    handleSubmit,
    handleReset,
    handleCancel,
  } = useAddRecipeStore();

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f6f7f6" }}>
      <Navbar title="Add Recipe" />

      <Box sx={{ px: { xs: 2, md: 3.5 }, py: { xs: 2.5, md: 3 } }}>
        <Box sx={{ maxWidth: 1240, mx: "auto" }}>
          <Box
            sx={{
              bgcolor: "#fff",
              borderRadius: 3,
              p: { xs: 2.5, md: 3 },
              boxShadow: "0 8px 26px rgba(16, 24, 40, 0.08)",
            }}
          >
            <Typography sx={{ fontSize: 22, fontWeight: 700, color: "#23412d" }}>
              Create New Recipe
            </Typography>
            <Typography sx={{ color: "#6b7280", fontSize: 13, mb: 2.5 }}>
              Capture ingredients, steps, media, and tags for the recipe catalog.
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} md={8.5}>
                <Stack spacing={2}>
                  <FormSection title="Basic Info">
                    <Grid container spacing={1.5}>
                      <Grid item xs={12}>
                        <TextField
                          label="Recipe Name"
                          placeholder="Sunrise Veggie Bowl"
                          value={form.title}
                          onChange={(event) => handleFieldChange("title", event.target.value)}
                          error={Boolean(errors.title)}
                          helperText={errors.title}
                          fullWidth
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          label="Recipe Description"
                          placeholder="A balanced plant-forward bowl with fresh greens, grains, and protein."
                          value={form.description}
                          onChange={(event) => handleFieldChange("description", event.target.value)}
                          fullWidth
                          size="small"
                          multiline
                          minRows={2}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField select label="Recipe Category" value={form.category} onChange={(event) => handleFieldChange("category", event.target.value)} fullWidth size="small">
                          {categories.map((category) => <MenuItem key={category} value={category}>{category}</MenuItem>)}
                        </TextField>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField select label="Dietary Type" value={form.dietaryType} onChange={(event) => handleFieldChange("dietaryType", event.target.value)} fullWidth size="small">
                          {dietaryTypes.map((type) => <MenuItem key={type} value={type}>{type}</MenuItem>)}
                        </TextField>
                      </Grid>
                      {[
                        ["Preparation Time", "prepTime", "min"],
                        ["Cooking Time", "cookTime", "min"],
                        ["Servings", "servings", "servings"],
                      ].map(([label, field, suffix]) => (
                        <Grid item xs={12} sm={4} key={field}>
                          <TextField
                            label={label}
                            type="number"
                            value={form[field]}
                            onChange={(event) => handleFieldChange(field, event.target.value)}
                            fullWidth
                            size="small"
                            inputProps={{ min: 0 }}
                            slotProps={{ input: { endAdornment: <InputAdornment position="end">{suffix}</InputAdornment> } }}
                          />
                        </Grid>
                      ))}
                      <Grid item xs={12}>
                        <TextField
                          label="Chef Notes (optional)"
                          placeholder="Add preparation notes, serving notes, or special instructions for the chef..."
                          value={form.chefNotes}
                          onChange={(event) => handleFieldChange("chefNotes", event.target.value)}
                          fullWidth
                          size="small"
                          multiline
                          minRows={2}
                        />
                      </Grid>
                    </Grid>
                  </FormSection>

                  <FormSection
                    title="Ingredients"
                    action={<Button startIcon={<AddIcon />} onClick={handleAddIngredient} sx={sectionActionSx}>Add Ingredient</Button>}
                  >
                    <Box sx={{ display: { xs: "none", md: "grid" }, gridTemplateColumns: "3fr 1.5fr 1.5fr 2.5fr 2.5fr .5fr", gap: 1.25, mb: 1, px: 0.5 }}>
                      {["Ingredient Name", "Quantity", "Unit", "Description", "Alternative", ""].map((label) => <Typography key={label} sx={{ color: "#526257", fontSize: 11, fontWeight: 700 }}>{label}</Typography>)}
                    </Box>
                    {form.ingredients.map((ingredient, index) => (
                      <IngredientFields key={ingredient.id} ingredient={ingredient} index={index} units={units} onChange={handleIngredientChange} onDelete={handleIngredientDelete} />
                    ))}
                    {errors.ingredients && <Typography sx={{ color: "error.main", fontSize: 12 }}>{errors.ingredients}</Typography>}
                  </FormSection>

                  <FormSection
                    title="Cooking Instructions"
                    action={<Button startIcon={<AddIcon />} onClick={handleAddInstruction} sx={sectionActionSx}>Add Step</Button>}
                  >
                    <Stack spacing={1.25}>
                      {form.instructions.map((step, index) => (
                        <Box key={step.id} sx={{ display: "grid", gridTemplateColumns: "28px 1fr auto", gap: 1.25, alignItems: "start" }}>
                          <Box sx={{ width: 20, height: 20, mt: 1, borderRadius: "50%", bgcolor: "#2e7d32", color: "#fff", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700 }}>{index + 1}</Box>
                          <TextField value={step.text} onChange={(event) => handleInstructionChange(index, event.target.value)} placeholder="Describe this step" fullWidth size="small" multiline minRows={2} />
                          <IconButton aria-label={`Remove step ${index + 1}`} size="small" color="error" onClick={() => handleInstructionDelete(index)} sx={{ mt: 0.5 }}><DeleteIcon fontSize="small" /></IconButton>
                        </Box>
                      ))}
                    </Stack>
                    {errors.instructions && <Typography sx={{ color: "error.main", fontSize: 12, mt: 1 }}>{errors.instructions}</Typography>}
                  </FormSection>
                </Stack>
              </Grid>

              <Grid item xs={12} md={3.5}>
                <Stack spacing={2}>
                  <FormSection title="Media">
                    <Button component="label" sx={{ width: "100%", minHeight: 134, border: "1px dashed #cbd5d0", borderRadius: 2, bgcolor: "#f8faf9", color: "#1f2937", flexDirection: "column", textTransform: "none", gap: 0.75 }}>
                      <CloudUploadOutlinedIcon sx={{ color: "#2e7d32", fontSize: 28 }} />
                      <Typography sx={{ fontSize: 12, fontWeight: 700 }}>Drag and drop or click to upload</Typography>
                      <Typography sx={{ fontSize: 10, color: "#6b7280" }}>PNG, JPG or WEBP up to 10MB</Typography>
                      <input hidden accept="image/png,image/jpeg,image/webp" type="file" onChange={handleImageUpload} />
                    </Button>
                    <Typography sx={{ color: "#526257", fontSize: 12, fontWeight: 700, mt: 1.5, mb: 0.75 }}>Preview</Typography>
                    <Box sx={{ height: 104, borderRadius: 1.5, bgcolor: "#e8f5e9", overflow: "hidden", display: "grid", placeItems: "center" }}>
                      {imagePreview ? <Box component="img" src={imagePreview} alt="Recipe preview" sx={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <ImageOutlinedIcon sx={{ color: "#2e7d32", fontSize: 28 }} />}
                    </Box>
                  </FormSection>

                  <FormSection title="Tags">
                    <Stack direction="row" spacing={0.75} useFlexGap flexWrap="wrap" sx={{ mb: 1 }}>
                      {form.tags.map((tag) => <Chip key={tag} label={tag} size="small" onDelete={() => handleTagDelete(tag)} sx={{ bgcolor: "#e8f5e9", color: "#2e7d32" }} />)}
                    </Stack>
                    <TextField label="Add tags" value={tagInput} onChange={handleTagInputChange} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); handleAddTag(); } }} fullWidth size="small" />
                    <Typography sx={{ color: "#6b7280", fontSize: 11, mt: 1 }}>Press Enter to add a tag.</Typography>
                  </FormSection>
                </Stack>
              </Grid>
            </Grid>

            <Stack direction="row" justifyContent="flex-end" spacing={1} useFlexGap flexWrap="wrap" sx={{ mt: 2.5 }}>
              <CustomButton label="Submit" onClick={handleSubmit} fullWidth={false} sx={{ bgcolor: "#2e7d32" }} />
              <CustomButton label="Reset" onClick={handleReset} variant="contained" color="inherit" fullWidth={false} />
              <CustomButton label="Cancel" onClick={handleCancel} color="error" fullWidth={false} />
            </Stack>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default AddRecipePage;
