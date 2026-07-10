import {
  CloudUploadOutlined as CloudUploadOutlinedIcon,
  Delete as DeleteIcon,
  ImageOutlined as ImageOutlinedIcon,
} from "@mui/icons-material";
import { Box, Button, IconButton, Typography } from "@mui/material";

const RecipeMediaUpload = ({ images, onUpload, onRemove }) => (
  <>
    <Button
      component="label"
      sx={{
        width: "100%",
        minHeight: 134,
        border: "1px dashed #cbd5d0",
        borderRadius: 2,
        bgcolor: "#f8faf9",
        color: "#1f2937",
        flexDirection: "column",
        textTransform: "none",
        gap: 0.75,
      }}
    >
      <CloudUploadOutlinedIcon sx={{ color: "#2e7d32", fontSize: 28 }} />
      <Typography sx={{ fontSize: 12, fontWeight: 700 }}>
        Add recipe images
      </Typography>
      <Typography sx={{ fontSize: 10, color: "#6b7280" }}>
        Select one or more PNG, JPG, or WEBP files
      </Typography>
      <input
        hidden
        multiple
        accept="image/png,image/jpeg,image/webp"
        type="file"
        onChange={onUpload}
      />
    </Button>

    <Typography sx={{ color: "#526257", fontSize: 12, fontWeight: 700, mt: 1.5, mb: 0.75 }}>
      Preview {images.length ? `(${images.length})` : ""}
    </Typography>
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: 1,
      }}
    >
      {images.length ? (
        images.map((image, index) => (
          <Box
            key={image.id}
            sx={{ height: 92, borderRadius: 1.5, overflow: "hidden", position: "relative", bgcolor: "#e8f5e9" }}
          >
            <Box component="img" src={image.preview} alt={`Recipe preview ${index + 1}`} sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <IconButton aria-label={`Remove image ${index + 1}`} size="small" onClick={() => onRemove(image.id)} sx={{ position: "absolute", top: 4, right: 4, bgcolor: "rgba(255,255,255,.9)", color: "error.main", "&:hover": { bgcolor: "#fff" } }}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Box>
        ))
      ) : (
        <Box sx={{ gridColumn: "1 / -1", height: 104, borderRadius: 1.5, bgcolor: "#e8f5e9", display: "grid", placeItems: "center" }}>
          <ImageOutlinedIcon sx={{ color: "#2e7d32", fontSize: 28 }} />
        </Box>
      )}
    </Box>
  </>
);

export default RecipeMediaUpload;
