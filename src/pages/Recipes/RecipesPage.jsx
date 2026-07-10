import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  FormControl,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ViewListIcon from "@mui/icons-material/ViewList";
import GridViewIcon from "@mui/icons-material/GridView";
import Navbar from "../../components/common/Navbar";
import useRecipesStore from "./recipesStore";

const RecipesPage = () => {
  const {
    title,
    subtitle,
    stats,
    categories,
    sortOptions,
    recipes,
    searchQuery,
    selectedCategory,
    sortKey,
    viewMode,
    handleSearchChange,
    handleCategoryChange,
    handleSortChange,
    handleViewModeChange,
    handleAddRecipe,
    handleRecipeClick,
  } = useRecipesStore();

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f7f7f7" }}>
      <Navbar
        title="Recipe Library"
        actionLabel="+ Add Recipe"
        onAction={handleAddRecipe}
      />

      <Box sx={{ px: { xs: 2.5, md: 4.5 }, py: { xs: 3, md: 4.5 } }}>
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, color: "#111827", mb: 1 }}
          >
            {title}
          </Typography>
          <Typography sx={{ color: "#6b7280" }}>{subtitle}</Typography>
        </Box>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} md={8}>
            <TextField
              placeholder="Search recipes, ingredients, or tags"
              value={searchQuery}
              onChange={handleSearchChange}
              fullWidth
              size="small"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ bgcolor: "#ffffff", borderRadius: 2 }}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <FormControl fullWidth size="small">
              <Select
                value={sortKey}
                onChange={handleSortChange}
                sx={{ bgcolor: "#ffffff", borderRadius: 2 }}
              >
                {sortOptions.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
            {categories.map((category) => (
              <Chip
                key={category}
                label={category}
                clickable
                onClick={() => handleCategoryChange(category)}
                color={selectedCategory === category ? "success" : "default"}
                variant={selectedCategory === category ? "filled" : "outlined"}
                sx={{ textTransform: "none", borderRadius: 2 }}
              />
            ))}
          </Stack>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton
              size="small"
              onClick={() => handleViewModeChange("grid")}
              color={viewMode === "grid" ? "success" : "default"}
              sx={{
                bgcolor:
                  viewMode === "grid"
                    ? "rgba(34, 197, 94, 0.12)"
                    : "transparent",
                borderRadius: 2,
              }}
            >
              <GridViewIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => handleViewModeChange("list")}
              color={viewMode === "list" ? "success" : "default"}
              sx={{
                bgcolor:
                  viewMode === "list"
                    ? "rgba(34, 197, 94, 0.12)"
                    : "transparent",
                borderRadius: 2,
              }}
            >
              <ViewListIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          {stats.map((stat) => (
            <Grid item xs={12} sm={6} md={3} key={stat.id}>
              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: "0 8px 24px rgba(16, 24, 40, 0.05)",
                  bgcolor: "#ffffff",
                }}
              >
                <CardContent>
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: "#6b7280",
                      textTransform: "uppercase",
                      letterSpacing: 0.8,
                      mb: 1,
                    }}
                  >
                    {stat.label}
                  </Typography>
                  <Typography
                    sx={{ fontSize: 28, fontWeight: 700, color: "#111827" }}
                  >
                    {stat.value}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={2}>
          {recipes.map((recipe) => (
            <Grid item xs={12} md={6} key={recipe.id}>
              <Card
                onClick={() => handleRecipeClick(recipe.id)}
                sx={{
                  borderRadius: 3,
                  boxShadow: "0 8px 24px rgba(16, 24, 40, 0.05)",
                  cursor: "pointer",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  bgcolor: "#ffffff",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 12px 28px rgba(16, 24, 40, 0.12)",
                  },
                }}
              >
                <Box
                  sx={{
                    height: 200,
                    bgcolor: "#ecf7eb",
                    borderTopLeftRadius: 16,
                    borderTopRightRadius: 16,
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
                        borderTopLeftRadius: 16,
                        borderTopRightRadius: 16,
                      }}
                    />
                  ) : (
                    <Typography sx={{ color: "#9ca3af" }}>
                      Image placeholder
                    </Typography>
                  )}
                </Box>

                <CardContent>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ flexWrap: "wrap", mb: 1 }}
                  >
                    <Chip
                      label={recipe.category}
                      size="small"
                      color="success"
                    />
                    <Chip
                      label={recipe.dietaryType}
                      size="small"
                      variant="outlined"
                    />
                  </Stack>
                  <Typography
                    sx={{
                      fontSize: 20,
                      fontWeight: 700,
                      color: "#111827",
                      mb: 1,
                    }}
                  >
                    {recipe.title}
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={2}
                    sx={{ color: "#4b5563", fontSize: 13 }}
                  >
                    <Typography>{`Prep ${recipe.prepTime} min`}</Typography>
                    <Typography>{`Cook ${recipe.cookTime} min`}</Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}

          {recipes.length === 0 ? (
            <Grid item xs={12}>
              <Card sx={{ borderRadius: 3, bgcolor: "#ffffff" }}>
                <CardContent>
                  <Typography sx={{ color: "#6b7280" }}>
                    No recipes match your search or selected filter.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ) : null}
        </Grid>
      </Box>
    </Box>
  );
};

export default RecipesPage;
