import { Box, Card, CardContent, Typography } from "@mui/material";
import Navbar from "../../components/common/Navbar";
import useDashboardStore from "./dashboardStore";

const DashboardPage = () => {
  const { displayName, roleLabel, cards, handleCardClick } =
    useDashboardStore();

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f7f7f7" }}>
      <Navbar title="Dashboard" showLogout />

      <Box sx={{ px: { xs: 2.5, md: 4.5 }, py: { xs: 3.5, md: 4.5 } }}>
        <Typography
          sx={{
            fontSize: { xs: 38, md: 48 },
            lineHeight: 1.08,
            fontWeight: 400,
            color: "#111827",
            letterSpacing: -1.2,
            mb: 1.6,
          }}
        >
          Welcome, {displayName}!
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
            gap: 2.6,
          }}
        >
          {cards.map((card) => (
            <Card
              key={card.id}
              onClick={() => handleCardClick(card.route)}
              sx={{
                minHeight: 184,
                borderRadius: 3,
                boxShadow: "0 8px 24px rgba(16, 24, 40, 0.07)",
                cursor: card.route ? "pointer" : "default",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
                bgcolor: "#ffffff",
                "&:hover": card.route
                  ? {
                      transform: "translateY(-2px)",
                      boxShadow: "0 12px 28px rgba(16, 24, 40, 0.1)",
                    }
                  : {},
              }}
            >
              <CardContent
                sx={{
                  p: card.primary ? 2.7 : 0,
                  height: "100%",
                  minHeight: 184,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: card.primary ? "flex-start" : "center",
                }}
              >
                {card.primary ? (
                  <>
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: 2,
                        bgcolor: "#e8f4e6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#2f7a36",
                        mb: 2.2,
                      }}
                    >
                      <Box
                        sx={{
                          width: 18,
                          height: 18,
                          border: "2px solid currentColor",
                          borderRadius: 0.5,
                          position: "relative",
                          "&::before": {
                            content: '""',
                            position: "absolute",
                            inset: "2px 7px 2px 4px",
                            borderLeft: "2px solid currentColor",
                            borderRight: "2px solid currentColor",
                          },
                        }}
                      />
                    </Box>

                    <Typography
                      sx={{
                        fontSize: 18,
                        lineHeight: 1.2,
                        fontWeight: 700,
                        color: "#274b33",
                        mb: 1.4,
                      }}
                    >
                      {card.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: 13.5,
                        lineHeight: 1.45,
                        color: "#6f7b8a",
                      }}
                    >
                      {card.description}
                    </Typography>
                  </>
                ) : (
                  <Typography
                    align="center"
                    sx={{
                      fontSize: 15,
                      lineHeight: 1.2,
                      fontWeight: 600,
                      color: "#a4adba",
                    }}
                  >
                    Placeholder
                  </Typography>
                )}
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardPage;
