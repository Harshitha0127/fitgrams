import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";
import PrintIcon from "@mui/icons-material/Print";
import Navbar from "../../components/common/Navbar";
import { useRecipeDetailStore } from "./recipesStore";

const RecipeDetailPage = () => {
  const { recipe, handleBack, handlePrint } = useRecipeDetailStore();

  if (!recipe) {
    return (
      <Box sx={{ minHeight: "100vh", bgcolor: "#f7f7f7" }}>
        <Navbar title="Recipe Detail" />
        <Box sx={{ px: { xs: 2.5, md: 4.5 }, py: { xs: 3, md: 4.5 } }}>
          <Card sx={{ borderRadius: 3, p: 4, textAlign: "center" }}>
            <Typography variant="h6">Recipe not found.</Typography>
            <Button sx={{ mt: 2 }} onClick={handleBack}>
              Back to Recipes
            </Button>
          </Card>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f7f7f7" }}>
      <Navbar title="Recipe Detail" />

      <Box sx={{ px: { xs: 2.5, md: 4.5 }, py: { xs: 3, md: 4.5 } }}>
        <Card
          sx={{
            borderRadius: 3,
            boxShadow: "0 8px 24px rgba(16, 24, 40, 0.06)",
            mb: 3,
          }}
        >
          <CardContent>
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={2}
              sx={{ justifyContent: "space-between", alignItems: "start" }}
            >
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <Button
                  startIcon={<ArrowBackIcon />}
                  onClick={handleBack}
                  sx={{ textTransform: "none", color: "#166534" }}
                >
                  Recipes
                </Button>
                <Typography
                  sx={{ fontSize: 20, fontWeight: 700, color: "#111827" }}
                >
                  {recipe.title}
                </Typography>
              </Stack>

              <Stack
                direction="row"
                spacing={1}
                sx={{ flexWrap: "wrap", alignItems: "center" }}
              >
                <Chip
                  label={recipe.isPublished ? "Published" : "Draft"}
                  color={recipe.isPublished ? "success" : "default"}
                />
                <Button
                  startIcon={<EditIcon />}
                  variant="outlined"
                  sx={{ textTransform: "none" }}
                >
                  Edit
                </Button>
                <Button
                  startIcon={<PrintIcon />}
                  variant="outlined"
                  sx={{ textTransform: "none" }}
                  onClick={handlePrint}
                >
                  Print
                </Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        <Grid container spacing={3}>
          <Grid item xs={12} lg={8}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: "0 8px 24px rgba(16, 24, 40, 0.06)",
                mb: 3,
              }}
            >
              <CardContent>
                <Box sx={{ display: "grid", gap: 2, mb: 3 }}>
                  <Box
                    sx={{
                      minHeight: 280,
                      bgcolor: "#ecf7eb",
                      borderRadius: 3,
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {recipe.imageUrl ? (
                      <Box
                        component="img"
                        src={recipe.imageUrl}
                        alt={recipe.title}
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <Typography sx={{ color: "#9ca3af" }}>
                        Image placeholder
                      </Typography>
                    )}
                  </Box>

                  <Box>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: 20,
                        color: "#111827",
                        mb: 1,
                      }}
                    >
                      {recipe.description}
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
                      {recipe.tags.map((tag) => (
                        <Chip
                          key={tag}
                          label={tag}
                          size="small"
                          color="success"
                          sx={{ textTransform: "none" }}
                        />
                      ))}
                    </Stack>
                  </Box>

                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <Box
                      sx={{
                        bgcolor: "#f7faf6",
                        p: 2,
                        borderRadius: 2,
                        flex: 1,
                      }}
                    >
                      <Typography
                        sx={{ fontSize: 12, color: "#6b7280", mb: 1 }}
                      >
                        Prep
                      </Typography>
                      <Typography sx={{ fontWeight: 700, fontSize: 18 }}>
                        {recipe.prepTime} min
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        bgcolor: "#f7faf6",
                        p: 2,
                        borderRadius: 2,
                        flex: 1,
                      }}
                    >
                      <Typography
                        sx={{ fontSize: 12, color: "#6b7280", mb: 1 }}
                      >
                        Cook
                      </Typography>
                      <Typography sx={{ fontWeight: 700, fontSize: 18 }}>
                        {recipe.cookTime} min
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        bgcolor: "#f7faf6",
                        p: 2,
                        borderRadius: 2,
                        flex: 1,
                      }}
                    >
                      <Typography
                        sx={{ fontSize: 12, color: "#6b7280", mb: 1 }}
                      >
                        Servings
                      </Typography>
                      <Typography sx={{ fontWeight: 700, fontSize: 18 }}>
                        {recipe.servings}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        bgcolor: "#f7faf6",
                        p: 2,
                        borderRadius: 2,
                        flex: 1,
                      }}
                    >
                      <Typography
                        sx={{ fontSize: 12, color: "#6b7280", mb: 1 }}
                      >
                        Difficulty
                      </Typography>
                      <Typography sx={{ fontWeight: 700, fontSize: 18 }}>
                        {recipe.difficulty}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              </CardContent>
            </Card>

            <Grid container spacing={3}>
              <Grid item xs={12} md={7}>
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: "0 8px 24px rgba(16, 24, 40, 0.06)",
                  }}
                >
                  <CardContent>
                    <Typography sx={{ fontWeight: 700, fontSize: 20, mb: 2 }}>
                      Ingredients
                    </Typography>
                    <Box sx={{ overflowX: "auto" }}>
                      <Box sx={{ minWidth: 660 }}>
                        <Grid
                          container
                          spacing={2}
                          sx={{ fontSize: 13, color: "#6b7280", mb: 1 }}
                        >
                          <Grid item xs={3}>
                            Ingredient
                          </Grid>
                          <Grid item xs={1.5}>
                            Quantity
                          </Grid>
                          <Grid item xs={1.5}>
                            Unit
                          </Grid>
                          <Grid item xs={3}>
                            Description
                          </Grid>
                          <Grid item xs={3}>
                            Alternative
                          </Grid>
                        </Grid>
                        {recipe.ingredients.map((ingredient) => (
                          <Grid
                            container
                            spacing={2}
                            key={ingredient.id}
                            sx={{ py: 2, borderTop: "1px solid #e5e7eb" }}
                          >
                            <Grid item xs={3} sx={{ color: "#111827" }}>
                              {ingredient.name}
                            </Grid>
                            <Grid item xs={1.5} sx={{ color: "#111827" }}>
                              {ingredient.quantity}
                            </Grid>
                            <Grid item xs={1.5} sx={{ color: "#111827" }}>
                              {ingredient.unit}
                            </Grid>
                            <Grid item xs={3} sx={{ color: "#111827" }}>
                              {ingredient.description || ingredient.notes || "-"}
                            </Grid>
                            <Grid item xs={3} sx={{ color: "#111827" }}>
                              {ingredient.alternative || "-"}
                            </Grid>
                          </Grid>
                        ))}
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={5}>
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: "0 8px 24px rgba(16, 24, 40, 0.06)",
                  }}
                >
                  <CardContent>
                    <Typography sx={{ fontWeight: 700, fontSize: 20, mb: 2 }}>
                      Recipe Details
                    </Typography>
                    <Stack spacing={1.5}>
                      <Box>
                        <Typography sx={{ fontSize: 12, color: "#6b7280" }}>
                          Category
                        </Typography>
                        <Typography sx={{ color: "#111827" }}>
                          {recipe.category}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: 12, color: "#6b7280" }}>
                          Dietary Type
                        </Typography>
                        <Typography sx={{ color: "#111827" }}>
                          {recipe.dietaryType}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: 12, color: "#6b7280" }}>
                          Yield
                        </Typography>
                        <Typography sx={{ color: "#111827" }}>
                          {recipe.servings} servings
                        </Typography>
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: 12, color: "#6b7280" }}>
                          Season
                        </Typography>
                        <Typography sx={{ color: "#111827" }}>
                          All year
                        </Typography>
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: 12, color: "#6b7280" }}>
                          Last Updated
                        </Typography>
                        <Typography sx={{ color: "#111827" }}>Today</Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12}>
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: "0 8px 24px rgba(16, 24, 40, 0.06)",
                  }}
                >
                  <CardContent>
                    <Typography sx={{ fontWeight: 700, fontSize: 20, mb: 2 }}>
                      Instructions
                    </Typography>
                    <Stack spacing={2}>
                      {recipe.instructions.map((step, index) => (
                        <Box
                          key={step.id}
                          sx={{
                            display: "flex",
                            gap: 2,
                            alignItems: "flex-start",
                          }}
                        >
                          <Box
                            sx={{
                              width: 32,
                              height: 32,
                              bgcolor: "#ecf7eb",
                              borderRadius: "50%",
                              display: "grid",
                              placeItems: "center",
                              color: "#166534",
                              fontWeight: 700,
                            }}
                          >
                            {index + 1}
                          </Box>
                          <Typography sx={{ color: "#111827" }}>
                            {step.text}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Grid>

          <Grid item xs={12} lg={4}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: "0 8px 24px rgba(16, 24, 40, 0.06)",
              }}
            >
              <CardContent>
                <Typography sx={{ fontWeight: 700, fontSize: 20, mb: 2 }}>
                  Chef Notes
                </Typography>
                <Typography sx={{ color: "#374151" }}>
                  {recipe.chefNotes || "No chef notes added."}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default RecipeDetailPage;
