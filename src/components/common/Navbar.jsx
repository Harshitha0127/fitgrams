import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../store/AuthContext";

const Navbar = ({
  title = "",
  actionLabel = "",
  onAction,
  showLogout = true,
  titleContent,
  rightContent,
}) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        bgcolor: "#1f6f2a",
        boxShadow: "none",
        borderBottom: "1px solid rgba(255,255,255,0.18)",
      }}
    >
      <Toolbar sx={{ minHeight: 72, px: { xs: 2.5, md: 4 } }}>
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          {titleContent || (
            <Typography variant="h6" fontWeight={700} sx={{ letterSpacing: 0.1 }}>
              {title}
            </Typography>
          )}
        </Box>

        {rightContent || <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {actionLabel ? (
            <Button
              color="inherit"
              variant="outlined"
              size="small"
              onClick={onAction}
              sx={{
                borderColor: "rgba(255,255,255,0.7)",
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 600,
                px: 1.6,
                height: 34,
                "&:hover": {
                  borderColor: "rgba(255,255,255,0.95)",
                  bgcolor: "rgba(255,255,255,0.08)",
                },
              }}
            >
              {actionLabel}
            </Button>
          ) : null}

          {showLogout ? (
            <Button
              color="inherit"
              variant="outlined"
              size="small"
              onClick={handleLogout}
              sx={{
                borderColor: "rgba(255,255,255,0.7)",
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 600,
                px: 1.8,
                height: 34,
                "&:hover": {
                  borderColor: "rgba(255,255,255,0.95)",
                  bgcolor: "rgba(255,255,255,0.08)",
                },
              }}
            >
              Logout
            </Button>
          ) : null}
        </Box>}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
