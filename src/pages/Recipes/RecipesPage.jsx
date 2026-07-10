import {
  GridView as GridViewIcon,
  ImageOutlined as ImageOutlinedIcon,
  Search as SearchIcon,
  ViewList as ViewListIcon,
} from "@mui/icons-material";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  InputAdornment,
  MenuItem,
  Select,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import Navbar from "../../components/common/Navbar";
import useRecipesStore from "./recipesStore";

const RecipesPage = () => {
  const {
    title,
    subtitle,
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
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f6f5" }}>
      <Navbar title="Recipe Library" actionLabel="+ Add Recipe" onAction={handleAddRecipe} />

      <Box sx={{ maxWidth: 1180, mx: "auto", px: { xs: 2, md: 4 }, py: { xs: 3, md: 3.5 } }}>
        <Typography sx={{ fontSize: 25, fontWeight: 700, color: "#23412d", mb: 0.25 }}>
          {title}
        </Typography>
        <Typography sx={{ color: "#667085", fontSize: 13, mb: 2.25 }}>
          {subtitle}
        </Typography>

        <Card sx={{ borderRadius: 3, boxShadow: "0 6px 20px rgba(16, 24, 40, .06)", mb: 2.25 }}>
          <CardContent sx={{ p: { xs: 2, md: 2 }, "&:last-child": { pb: { xs: 2, md: 2 } } }}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25} sx={{ alignItems: { sm: "center" }, mb: 1.5 }}>
              <TextField
                placeholder="Search recipes, ingredients, or tags"
                value={searchQuery}
                onChange={handleSearchChange}
                size="small"
                sx={{ width: { xs: "100%", sm: 320 }, bgcolor: "#fafbfc" }}
                slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }}
              />
              <Select value={sortKey} onChange={handleSortChange} size="small" sx={{ width: { xs: "100%", sm: 176 }, bgcolor: "#fafbfc", fontSize: 13 }}>
                {sortOptions.map((option) => <MenuItem key={option} value={option}>{`Sort: ${option}`}</MenuItem>)}
              </Select>
              <ToggleButtonGroup exclusive size="small" value={viewMode} onChange={(_, mode) => mode && handleViewModeChange(mode)} sx={{ alignSelf: { xs: "flex-start", sm: "auto" } }}>
                <ToggleButton value="grid" aria-label="Grid view"><GridViewIcon fontSize="small" /></ToggleButton>
                <ToggleButton value="list" aria-label="List view"><ViewListIcon fontSize="small" /></ToggleButton>
              </ToggleButtonGroup>
            </Stack>
            <Stack direction="row" spacing={0.75} useFlexGap flexWrap="wrap">
              {categories.map((category) => (
                <Chip
                  key={category}
                  label={category}
                  size="small"
                  clickable
                  onClick={() => handleCategoryChange(category)}
                  sx={{
                    px: 0.25,
                    bgcolor: selectedCategory === category ? "#e4f4e6" : "#f1f4f8",
                    color: selectedCategory === category ? "#287235" : "#475467",
                    fontWeight: selectedCategory === category ? 700 : 600,
                  }}
                />
              ))}
            </Stack>
          </CardContent>
        </Card>

        <Grid container spacing={2.25}>
          {recipes.map((recipe) => (
            <Grid key={recipe.id} size={{ xs: 12, md: 6 }}>
              <Card
                onClick={() => handleRecipeClick(recipe.id)}
                sx={{ borderRadius: 2.5, boxShadow: "0 7px 20px rgba(16, 24, 40, .06)", cursor: "pointer", overflow: "hidden", "&:hover": { transform: "translateY(-2px)", boxShadow: "0 12px 28px rgba(16, 24, 40, .12)" }, transition: "transform .2s, box-shadow .2s" }}
              >
                <Box sx={{ height: 166, mx: 1.5, mt: 1.5, borderRadius: 2, bgcolor: "#e8f5e9", overflow: "hidden", display: "grid", placeItems: "center" }}>
                  {recipe.imageUrl ? <Box component="img" src={recipe.imageUrl} alt={recipe.title} sx={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <ImageOutlinedIcon sx={{ color: "#2f8a3c", fontSize: 30 }} />}
                </Box>
                <CardContent sx={{ pt: 1.25, pb: "14px !important" }}>
                  <Stack direction="row" spacing={0.75} sx={{ mb: 0.85 }}>
                    <Chip label={recipe.category} size="small" sx={{ height: 20, bgcolor: "#e4f4e6", color: "#287235", fontSize: 10 }} />
                    <Chip label={recipe.dietaryType} size="small" sx={{ height: 20, bgcolor: "#f0f3f7", color: "#475467", fontSize: 10 }} />
                  </Stack>
                  <Typography sx={{ fontSize: 15, fontWeight: 700, color: "#23412d", mb: 0.6 }}>{recipe.title}</Typography>
                  <Stack direction="row" spacing={1} divider={<Typography sx={{ color: "#98a2b3", fontSize: 11 }}>•</Typography>}>
                    <Typography sx={{ color: "#667085", fontSize: 11 }}>{`Prep ${recipe.prepTime} min`}</Typography>
                    <Typography sx={{ color: "#667085", fontSize: 11 }}>{`Cook ${recipe.cookTime} min`}</Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
          {!recipes.length && <Grid size={12}><Card sx={{ borderRadius: 2.5 }}><CardContent><Typography color="text.secondary">No recipes match your search or selected filter.</Typography></CardContent></Card></Grid>}
        </Grid>
      </Box>
    </Box>
  );
};

export default RecipesPage;
