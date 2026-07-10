import { Delete as DeleteIcon } from "@mui/icons-material";
import { Grid, IconButton, MenuItem, TextField } from "@mui/material";

const IngredientFields = ({ ingredient, index, units, onChange, onDelete }) => (
  <Grid
    container
    spacing={1.25}
    sx={{ alignItems: "center", mb: 1.5 }}
    key={ingredient.id}
  >
    <Grid item xs={12} md={3}>
      <TextField
        label="Ingredient name"
        value={ingredient.name}
        onChange={(event) => onChange(index, "name", event.target.value)}
        fullWidth
        size="small"
      />
    </Grid>
    <Grid item xs={6} md={1.5}>
      <TextField
        label="Quantity"
        value={ingredient.quantity}
        onChange={(event) => onChange(index, "quantity", event.target.value)}
        fullWidth
        size="small"
        type="number"
        inputProps={{ min: 0, step: "any" }}
      />
    </Grid>
    <Grid item xs={6} md={1.5}>
      <TextField
        select
        label="Unit"
        value={ingredient.unit}
        onChange={(event) => onChange(index, "unit", event.target.value)}
        fullWidth
        size="small"
      >
        {units.map((unit) => (
          <MenuItem key={unit} value={unit}>
            {unit}
          </MenuItem>
        ))}
      </TextField>
    </Grid>
    <Grid item xs={12} md={2.5}>
      <TextField
        label="Description / preparation"
        value={ingredient.description}
        onChange={(event) =>
          onChange(index, "description", event.target.value)
        }
        placeholder="e.g. finely chopped"
        fullWidth
        size="small"
      />
    </Grid>
    <Grid item xs={10} md={2.5}>
      <TextField
        label="Alternative (optional)"
        value={ingredient.alternative}
        onChange={(event) =>
          onChange(index, "alternative", event.target.value)
        }
        placeholder="e.g. kale"
        fullWidth
        size="small"
      />
    </Grid>
    <Grid item xs={2} md={0.5} sx={{ textAlign: "center" }}>
      <IconButton
        aria-label={`Remove ${ingredient.name || "ingredient"}`}
        size="small"
        color="error"
        onClick={() => onDelete(index)}
      >
        <DeleteIcon fontSize="small" />
      </IconButton>
    </Grid>
  </Grid>
);

export default IngredientFields;
