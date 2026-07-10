import { Box, CircularProgress, Typography } from "@mui/material";
import useSplashStore from "./splashStore";

const SplashScreen = () => {
  const { loading } = useSplashStore();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        bgcolor: "#f5f5f5",
      }}
    >
      {loading ? (
        <>
          <CircularProgress color="primary" />
          <Typography variant="h6" fontWeight={600} color="text.secondary">
            Loading Cook Book...
          </Typography>
        </>
      ) : null}
    </Box>
  );
};

export default SplashScreen;
