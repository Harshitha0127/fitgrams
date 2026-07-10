import {
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  ArrowBack as ArrowBackIcon,
  Edit as EditIcon,
  ImageOutlined as ImageOutlinedIcon,
} from "@mui/icons-material";
import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import Navbar from "../../components/common/Navbar";
import { useRecipeDetailStore } from "./recipesStore";

const cardSx = {
  borderRadius: 2.5,
  boxShadow: "0 7px 20px rgba(16, 24, 40, .06)",
};

const DetailMetric = ({ label, value }) => (
  <Box sx={{ bgcolor: "#fafbfa", borderRadius: 1.75, p: 1.25 }}>
    <Typography sx={{ color: "#667085", fontSize: 12, mb: 0.45 }}>{label}</Typography>
    <Typography sx={{ color: "#23412d", fontSize: 17, fontWeight: 700 }}>{value}</Typography>
  </Box>
);

const RecipeDetailPage = () => {
  const { recipe, relatedRecipes, handleBack, handleEdit, handleRecipeClick } = useRecipeDetailStore();
  const imageUrls = recipe?.imageUrls?.length ? recipe.imageUrls : recipe?.imageUrl ? [recipe.imageUrl] : [];
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const activeImageIndex = selectedImageIndex < imageUrls.length ? selectedImageIndex : 0;

  const selectPreviousImage = () => {
    setSelectedImageIndex((current) =>
      current <= 0 || current >= imageUrls.length ? imageUrls.length - 1 : current - 1,
    );
  };

  const selectNextImage = () => {
    setSelectedImageIndex((current) =>
      current >= imageUrls.length - 1 ? 0 : current + 1,
    );
  };

  if (!recipe) {
    return (
      <Box sx={{ minHeight: "100vh", bgcolor: "#f5f6f5" }}>
        <Navbar title="Recipe Detail" />
        <Box sx={{ p: 4, textAlign: "center" }}><Typography>Recipe not found.</Typography></Box>
      </Box>
    );
  }

  const headerTitle = (
    <Stack direction="row" spacing={1.25} sx={{ alignItems: "center", minWidth: 0 }}>
      <Button startIcon={<ArrowBackIcon fontSize="small" />} onClick={handleBack} variant="outlined" size="small" color="inherit" sx={{ borderColor: "rgba(255,255,255,.75)", color: "#fff", textTransform: "none", whiteSpace: "nowrap" }}>Recipes</Button>
      <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 18, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{recipe.title}</Typography>
    </Stack>
  );
  const headerActions = (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
      <Button startIcon={<EditIcon fontSize="small" />} onClick={handleEdit} size="small" sx={{ color: "#fff", textTransform: "none", bgcolor: "rgba(255,255,255,.1)", "&:hover": { bgcolor: "rgba(255,255,255,.18)" } }}>Edit</Button>
    </Stack>
  );

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f6f5" }}>
      <Navbar titleContent={headerTitle} rightContent={headerActions} showLogout={false} />
      <Box sx={{ maxWidth: 1180, mx: "auto", px: { xs: 2, md: 4 }, py: { xs: 3, md: 3 } }}>
        <Card sx={{ ...cardSx, mb: 2.25 }}>
          <CardContent sx={{ p: { xs: 2, md: 2 }, "&:last-child": { pb: { xs: 2, md: 2 } } }}>
            <Grid container spacing={2.25} alignItems="stretch">
              <Grid size={{ xs: 12, md: 4 }} sx={{ display: "flex" }}>
                <Box sx={{ width: "100%", height: { xs: 220, md: "100%" }, minHeight: { md: 218 }, borderRadius: 2, bgcolor: "#e8f5e9", overflow: "hidden", display: "grid", placeItems: "center", position: "relative" }}>
                  {imageUrls.length ? <Box component="img" src={imageUrls[activeImageIndex]} alt={`${recipe.title} image ${activeImageIndex + 1}`} sx={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <ImageOutlinedIcon sx={{ color: "#2f8a3c", fontSize: 50 }} />}
                  {imageUrls.length > 1 && <>
                    <IconButton aria-label="Previous recipe image" onClick={selectPreviousImage} sx={{ position: "absolute", left: 8, top: "50%", transform: "translateY(-50%)", bgcolor: "rgba(255,255,255,.9)", color: "#23412d", "&:hover": { bgcolor: "#fff" } }}><ChevronLeftIcon /></IconButton>
                    <IconButton aria-label="Next recipe image" onClick={selectNextImage} sx={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", bgcolor: "rgba(255,255,255,.9)", color: "#23412d", "&:hover": { bgcolor: "#fff" } }}><ChevronRightIcon /></IconButton>
                    <Typography sx={{ position: "absolute", bottom: 8, right: 8, px: 0.9, py: 0.3, borderRadius: 1, bgcolor: "rgba(0,0,0,.58)", color: "#fff", fontSize: 11, fontWeight: 700 }}>{activeImageIndex + 1} / {imageUrls.length}</Typography>
                  </>}
                </Box>
              </Grid>
              <Grid size={{ xs: 12, md: 8 }}>
                <Typography sx={{ color: "#23412d", fontSize: 29, fontWeight: 700, mb: 0.55 }}>{recipe.title}</Typography>
                <Typography sx={{ color: "#667085", fontSize: 14, lineHeight: 1.55, mb: 1.5 }}>{recipe.description || "No description added."}</Typography>
                <Stack direction="row" spacing={0.75} useFlexGap flexWrap="wrap" sx={{ mb: 1.5 }}>
                  <Chip label={recipe.category} size="small" sx={{ bgcolor: "#e4f4e6", color: "#287235", fontSize: 11, fontWeight: 700 }} />
                  <Chip label={recipe.dietaryType} size="small" sx={{ bgcolor: "#f0f3f7", color: "#475467", fontSize: 11, fontWeight: 700 }} />
                  {recipe.tags.map((tag) => <Chip key={tag} label={tag} size="small" sx={{ bgcolor: "#e4f4e6", color: "#287235", fontSize: 11, fontWeight: 700 }} />)}
                </Stack>
                <Grid container spacing={1.25} sx={{ mb: 1.25 }}>
                  <Grid size={{ xs: 6, sm: 3 }}><DetailMetric label="Prep" value={`${recipe.prepTime} min`} /></Grid>
                  <Grid size={{ xs: 6, sm: 3 }}><DetailMetric label="Cook" value={`${recipe.cookTime} min`} /></Grid>
                  <Grid size={{ xs: 6, sm: 3 }}><DetailMetric label="Servings" value={recipe.servings} /></Grid>
                  <Grid size={{ xs: 6, sm: 3 }}><DetailMetric label="Difficulty" value={recipe.difficulty} /></Grid>
                </Grid>
                <Box sx={{ border: "1px solid #dce5de", borderRadius: 1.75, bgcolor: "#fafcfb", px: 1.5, py: 1 }}>
                  <Typography sx={{ color: "#23412d", fontSize: 13, fontWeight: 700, mb: 0.4 }}>Chef Notes</Typography>
                  <Typography sx={{ color: "#667085", fontSize: 13, lineHeight: 1.45 }}>{recipe.chefNotes || "No chef notes added."}</Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        <Grid container spacing={2.25}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={2.25}>
              <Card sx={cardSx}><CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                <Typography sx={{ color: "#23412d", fontSize: 18, fontWeight: 700, mb: 1.25 }}>Ingredients</Typography>
                <Box sx={{ overflowX: "auto" }}>
                  <Box sx={{ minWidth: 560 }}>
                    <Grid container sx={{ bgcolor: "#e8f5e9", border: "1px solid #d4e6d6", py: 0.8, px: 1 }}>
                      {[['Ingredient', 5], ['Quantity', 2], ['Unit', 2], ['Notes & alternatives', 3]].map(([label, size]) => <Grid key={label} size={size}><Typography sx={{ fontSize: 12, color: "#23412d", fontWeight: 700 }}>{label}</Typography></Grid>)}
                    </Grid>
                    {recipe.ingredients.map((ingredient) => <Grid container key={ingredient.id} sx={{ border: "1px solid #e1e7e2", borderTop: 0, py: 0.9, px: 1 }}>
                      <Grid size={5}><Typography sx={{ fontSize: 13, color: "#344054" }}>{ingredient.name}</Typography></Grid>
                      <Grid size={2}><Typography sx={{ fontSize: 13, color: "#344054" }}>{ingredient.quantity}</Typography></Grid>
                      <Grid size={2}><Typography sx={{ fontSize: 13, color: "#344054" }}>{ingredient.unit}</Typography></Grid>
                      <Grid size={3}>
                        <Stack spacing={0.5} sx={{ alignItems: "flex-start" }}>
                          <Typography sx={{ fontSize: 13, color: "#344054" }}>
                            {ingredient.description || ingredient.notes || "-"}
                          </Typography>
                          {ingredient.alternative && (
                            <Chip
                              label={`Alternative: ${ingredient.alternative}`}
                              size="small"
                              sx={{
                                height: 23,
                                bgcolor: "#e4f4e6",
                                color: "#287235",
                                fontSize: 11,
                                fontWeight: 700,
                              }}
                            />
                          )}
                        </Stack>
                      </Grid>
                    </Grid>)}
                  </Box>
                </Box>
              </CardContent></Card>

              <Card sx={cardSx}><CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                <Typography sx={{ color: "#23412d", fontSize: 18, fontWeight: 700, mb: 1.25 }}>Instructions</Typography>
                <Stack spacing={1.1}>{recipe.instructions.map((step, index) => <Stack key={step.id} direction="row" spacing={1.25} sx={{ alignItems: "center" }}><Box sx={{ width: 26, height: 26, flex: "0 0 auto", borderRadius: "50%", bgcolor: "#2f8a3c", color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700 }}>{index + 1}</Box><Box sx={{ flex: 1, bgcolor: "#fafbfa", borderRadius: 1.5, px: 1.5, py: 1.15 }}><Typography sx={{ color: "#344054", fontSize: 13, lineHeight: 1.45 }}>{step.text}</Typography></Box></Stack>)}</Stack>
              </CardContent></Card>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Stack spacing={2.25}>
              <Card sx={cardSx}><CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                <Typography sx={{ color: "#23412d", fontSize: 18, fontWeight: 700, mb: 1.75 }}>Recipe Details</Typography>
                <Stack spacing={1.6}>{[["Category", recipe.category], ["Dietary Type", recipe.dietaryType], ["Yield", `${recipe.servings} servings`], ["Season", "All year"], ["Last Updated", "Today"]].map(([label, value]) => <Stack key={label} direction="row" justifyContent="space-between" spacing={2}><Typography sx={{ fontSize: 13, color: "#667085" }}>{label}</Typography><Typography sx={{ fontSize: 13, color: "#344054", fontWeight: 700, textAlign: "right" }}>{value}</Typography></Stack>)}</Stack>
              </CardContent></Card>
              <Card sx={cardSx}><CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                <Typography sx={{ color: "#23412d", fontSize: 18, fontWeight: 700, mb: 1.25 }}>Related Recipes</Typography>
                <Stack spacing={1}>{relatedRecipes.length ? relatedRecipes.map((item) => <Button key={item.id} onClick={() => handleRecipeClick(item.id)} sx={{ justifyContent: "flex-start", gap: 1, p: 1.1, bgcolor: "#fafbfa", color: "#344054", textTransform: "none", textAlign: "left" }}><Box sx={{ width: 34, height: 34, borderRadius: 1, bgcolor: "#e4f4e6", display: "grid", placeItems: "center" }}><ImageOutlinedIcon sx={{ color: "#2f8a3c", fontSize: 18 }} /></Box><Box><Typography sx={{ fontSize: 13, fontWeight: 700 }}>{item.title}</Typography><Typography sx={{ fontSize: 12, color: "#667085" }}>View recipe</Typography></Box></Button>) : <Typography sx={{ color: "#667085", fontSize: 13 }}>No related recipes found.</Typography>}</Stack>
              </CardContent></Card>
            </Stack>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default RecipeDetailPage;
