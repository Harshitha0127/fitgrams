import { Button, CircularProgress } from "@mui/material";

const CustomButton = ({
  label,
  onClick,
  loading = false,
  disabled = false,
  variant = "contained",
  color = "primary",
  fullWidth = true,
}) => {
  return (
    <Button
      onClick={onClick}
      disabled={disabled || loading}
      variant={variant}
      color={color}
      fullWidth={fullWidth}
      sx={{
        borderRadius: 2,
        textTransform: "none",
        fontWeight: 600,
        py: 1.2,
      }}
    >
      {loading ? <CircularProgress size={20} color="inherit" /> : label}
    </Button>
  );
};

export default CustomButton;
