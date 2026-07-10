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
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import Navbar from "../../components/common/Navbar";
import { useAddRecipeStore } from "./recipesStore";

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
    <Box sx={{ minHeight: "100vh", bgcolor: "#f7f7f7" }}>
      <Navbar title="Add Recipe" />

      <Box sx={{ px: { xs: 2.5, md: 4.5 }, py: { xs: 3, md: 4.5 } }}>
        <Box sx={{ maxWidth: 1120, mx: "auto" }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, color: "#111827", mb: 1 }}
          >
            Create New Recipe
          </Typography>
          <Typography sx={{ color: "#6b7280", mb: 3 }}>
            Capture ingredients, steps, media, and tags for the recipe catalog.
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: "0 8px 24px rgba(16, 24, 40, 0.06)",
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: 20,
                      mb: 3,
                      color: "#111827",
                    }}
                  >
                    Basic Info
                  </Typography>

                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        label="Recipe Name"
                        value={form.title}
                        onChange={(e) =>
                          handleFieldChange("title", e.target.value)
                        }
                        fullWidth
                        size="small"
                        error={Boolean(errors.title)}
                        helperText={errors.title}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        label="Recipe Description"
                        value={form.description}
                        onChange={(e) =>
                          handleFieldChange("description", e.target.value)
                        }
                        fullWidth
                        size="small"
                        multiline
                        minRows={3}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        label="Chef Notes"
                        placeholder="Add preparation notes, serving notes, or special instructions for the chef..."
                        value={form.chefNotes}
                        onChange={(e) =>
                          handleFieldChange("chefNotes", e.target.value)
                        }
                        fullWidth
                        size="small"
                        multiline
                        minRows={3}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth size="small">
                        <TextField
                          select
                          label="Recipe Category"
                          value={form.category}
                          onChange={(e) =>
                            handleFieldChange("category", e.target.value)
                          }
                        >
                          {categories.map((option) => (
                            <MenuItem key={option} value={option}>
                              {option}
                            </MenuItem>
                          ))}
                        </TextField>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth size="small">
                        <TextField
                          select
                          label="Dietary Type"
                          value={form.dietaryType}
                          onChange={(e) =>
                            handleFieldChange("dietaryType", e.target.value)
                          }
                        >
                          {dietaryTypes.map((option) => (
                            <MenuItem key={option} value={option}>
                              {option}
                            </MenuItem>
                          ))}
                        </TextField>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        label="Preparation Time"
                        type="number"
                        value={form.prepTime}
                        onChange={(e) =>
                          handleFieldChange("prepTime", e.target.value)
                        }
                        fullWidth
                        size="small"
                        slotProps={{
                          input: {
                            endAdornment: (
                              <InputAdornment position="end">
                                min
                              </InputAdornment>
                            ),
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        label="Cooking Time"
                        type="number"
                        value={form.cookTime}
                        onChange={(e) =>
                          handleFieldChange("cookTime", e.target.value)
                        }
                        fullWidth
                        size="small"
                        slotProps={{
                          input: {
                            endAdornment: (
                              <InputAdornment position="end">
                                min
                              </InputAdornment>
                            ),
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        label="Servings"
                        type="number"
                        value={form.servings}
                        onChange={(e) =>
                          handleFieldChange("servings", e.target.value)
                        }
                        fullWidth
                        size="small"
                        slotProps={{
                          input: {
                            endAdornment: (
                              <InputAdornment position="end">
                                servings
                              </InputAdornment>
                            ),
                          },
                        }}
                      />
                    </Grid>
                  </Grid>

                  <Divider sx={{ my: 4 }} />

                  <Stack
                    direction="row"
                    sx={{
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 3,
                      gap: 2,
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: 20,
                        color: "#111827",
                      }}
                    >
                      Ingredients
                    </Typography>
                    <Button
                      startIcon={<AddIcon />}
                      onClick={handleAddIngredient}
                      sx={{ textTransform: "none", whiteSpace: "nowrap" }}
                    >
                      Add Ingredient
                    </Button>
                  </Stack>

                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "1fr",
                        md: "2fr 1fr 1fr auto",
                      },
                      gap: 2,
                      pb: 1,
                      mb: 2,
                      color: "#6b7280",
                      fontSize: 13,
                    }}
                  >
                    <Typography>Ingredient Name</Typography>
                    <Typography>Quantity</Typography>
                    <Typography>Unit</Typography>
                    <Typography>Actions</Typography>
                  </Box>

                  {form.ingredients.map((ingredient, index) => (
                    <Grid
                      container
                      spacing={2}
                      sx={{ alignItems: "center", mb: 2 }}
                      key={ingredient.id}
                    >
                      <Grid item xs={12} md={6}>
                        <TextField
                          label="Ingredient Name"
                          value={ingredient.name}
                          onChange={(e) =>
                            handleIngredientChange(
                              index,
                              "name",
                              e.target.value,
                            )
                          }
                          fullWidth
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={6} md={3}>
                        <TextField
                          label="Quantity"
                          value={ingredient.quantity}
                          onChange={(e) =>
                            handleIngredientChange(
                              index,
                              "quantity",
                              e.target.value,
                            )
                          }
                          fullWidth
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={6} md={2}>
                        <FormControl fullWidth size="small">
                          <TextField
                            select
                            label="Unit"
                            value={ingredient.unit}
                            onChange={(e) =>
                              handleIngredientChange(
                                index,
                                "unit",
                                e.target.value,
                              )
                            }
                          >
                            {units.map((unit) => (
                              <MenuItem key={unit} value={unit}>
                                {unit}
                              </MenuItem>
                            ))}
                          </TextField>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12} md={1}>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleIngredientDelete(index)}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Grid>
                    </Grid>
                  ))}

                  <Divider sx={{ my: 4 }} />

                  <Stack
                    direction="row"
                    sx={{
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 3,
                      gap: 2,
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: 20,
                        color: "#111827",
                      }}
                    >
                      Cooking Instructions
                    </Typography>
                    <Button
                      startIcon={<AddIcon />}
                      onClick={handleAddInstruction}
                      sx={{ textTransform: "none", whiteSpace: "nowrap" }}
                    >
                      Add Step
                    </Button>
                  </Stack>

                  <Stack spacing={2}>
                    {form.instructions.map((step, index) => (
                      <Box
                        key={step.id}
                        sx={{
                          display: "grid",
                          gridTemplateColumns: "auto 1fr auto",
                          gap: 2,
                          alignItems: "start",
                        }}
                      >
                        <Box
                          sx={{
                            width: 36,
                            height: 36,
                            bgcolor: "#eef7f0",
                            borderRadius: "50%",
                            display: "grid",
                            placeItems: "center",
                            color: "#166534",
                            fontWeight: 700,
                          }}
                        >
                          {index + 1}
                        </Box>
                        <TextField
                          label={index === 0 ? "Step details" : ""}
                          value={step.text}
                          onChange={(e) =>
                            handleInstructionChange(index, e.target.value)
                          }
                          fullWidth
                          size="small"
                          multiline
                          minRows={2}
                        />
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleInstructionDelete(index)}
                          sx={{ mt: 1 }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    ))}
                  </Stack>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-end",
                      gap: 2,
                      flexWrap: "wrap",
                      mt: 4,
                    }}
                  >
                    <Button
                      variant="contained"
                      color="success"
                      onClick={handleSubmit}
                      sx={{ minWidth: 120, textTransform: "none" }}
                    >
                      Submit
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={handleReset}
                      sx={{
                        minWidth: 120,
                        textTransform: "none",
                        borderColor: "#d1d5db",
                      }}
                    >
                      Reset
                    </Button>
                    <Button
                      color="error"
                      variant="contained"
                      onClick={handleCancel}
                      sx={{ minWidth: 120, textTransform: "none" }}
                    >
                      Cancel
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Stack spacing={3}>
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: "0 8px 24px rgba(16, 24, 40, 0.06)",
                  }}
                >
                  <CardContent>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: 20,
                        mb: 3,
                        color: "#111827",
                      }}
                    >
                      Media
                    </Typography>
                    <Box
                      sx={{
                        minHeight: 170,
                        borderRadius: 3,
                        border: "1px dashed #d1d5db",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "#f7fbf7",
                        mb: 2,
                        overflow: "hidden",
                      }}
                    >
                      {imagePreview ? (
                        <Box
                          component="img"
                          src={imagePreview}
                          alt="Recipe preview"
                          sx={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      ) : (
                        <Typography sx={{ color: "#6b7280" }}>
                          Drag and drop or click to upload
                        </Typography>
                      )}
                    </Box>
                    <Button
                      startIcon={<UploadFileIcon />}
                      variant="contained"
                      component="label"
                      sx={{ textTransform: "none" }}
                    >
                      Upload image
                      <input
                        hidden
                        accept="image/*"
                        type="file"
                        onChange={handleImageUpload}
                      />
                    </Button>
                    <Typography sx={{ mt: 1, color: "#6b7280", fontSize: 13 }}>
                      PNG, JPG or WEBP up to 10MB
                    </Typography>
                  </CardContent>
                </Card>

                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: "0 8px 24px rgba(16, 24, 40, 0.06)",
                  }}
                >
                  <CardContent>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: 20,
                        mb: 3,
                        color: "#111827",
                      }}
                    >
                      Tags
                    </Typography>
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ flexWrap: "wrap", mb: 2 }}
                    >
                      {form.tags.map((tag) => (
                        <Chip
                          key={tag}
                          label={tag}
                          onDelete={() => handleTagDelete(tag)}
                          sx={{ textTransform: "none" }}
                        />
                      ))}
                    </Stack>
                    <TextField
                      label="Add tags"
                      value={tagInput}
                      onChange={handleTagInputChange}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          handleAddTag();
                        }
                      }}
                      fullWidth
                      size="small"
                    />
                  </CardContent>
                </Card>
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
};

export default AddRecipePage;
