import { Box, Typography } from "@mui/material";

const FormSection = ({ title, action, children, sx = {} }) => (
  <Box
    sx={{
      bgcolor: "#fbfcfb",
      borderRadius: 2.5,
      p: { xs: 2, md: 2.5 },
      ...sx,
    }}
  >
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        mb: 2,
      }}
    >
      <Typography sx={{ fontWeight: 700, fontSize: 14, color: "#23412d" }}>
        {title}
      </Typography>
      {action}
    </Box>
    {children}
  </Box>
);

export default FormSection;
