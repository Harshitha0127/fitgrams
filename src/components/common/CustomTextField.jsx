import { TextField } from "@mui/material";

const CustomTextField = ({
  label,
  type = "text",
  value,
  onChange,
  error = false,
  helperText = "",
  placeholder = "",
  disabled = false,
}) => {
  return (
    <TextField
      label={label}
      type={type}
      value={value}
      onChange={onChange}
      error={error}
      helperText={helperText}
      placeholder={placeholder}
      disabled={disabled}
      fullWidth
      size="small"
      variant="outlined"
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: 2,
        },
      }}
    />
  );
};

export default CustomTextField;
