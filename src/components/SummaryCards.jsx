import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";

import { useDashboardSummary } from "../hooks/dashboard/useDashboardSummary";

const formatTimeSpent = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours > 0 && mins > 0) {
    return `${hours} hour${hours > 1 ? "s" : ""} ${mins} min${mins > 1 ? "s" : ""}`;
  }

  if (hours > 0) {
    return `${hours} hour${hours > 1 ? "s" : ""}`;
  }

  return `${mins} min${mins > 1 ? "s" : ""}`;
};

const cards = [
  {
    title: "Completed Lessons",
    key: "completedLessons",
    icon: SchoolIcon,
    gradient:
      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    title: "Enrolled Courses",
    key: "enrolledCourses",
    icon: MenuBookIcon,
    gradient:
      "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
  },
  {
    title: "Time Spent",
    key: "timeSpent",
    icon: AccessTimeFilledIcon,
    gradient:
      "linear-gradient(135deg, #f7971e 0%, #ffd200 100%)",
  },
];

export default function SummaryCards() {
  const { data, isLoading } =
    useDashboardSummary();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <Grid container spacing={3}>
      {cards.map((card) => {
        const Icon = card.icon;

        const value =
          card.key === "timeSpent"
            ? formatTimeSpent(
                data?.timeSpent || 0
              )
            : data?.[card.key] || 0;

        return (
          <Grid
            key={card.key}
            size={{
              xs: 12,
              md: 4,
            }}
          >
            <Card
              sx={{
                height: "100%",
                background:
                  card.gradient,
                color: "white",
                borderRadius: 4,
                overflow: "hidden",
                position: "relative",
                boxShadow:
                  "0 15px 35px rgba(0,0,0,0.18)",
                transition:
                  "all 0.3s ease",
                transform:
                  "perspective(1000px) rotateX(0deg)",

                "&:hover": {
                  transform:
                    "perspective(1000px) translateY(-8px) rotateX(3deg)",
                  boxShadow:
                    "0 25px 50px rgba(0,0,0,0.25)",
                },
              }}
            >
              <CardContent
                sx={{
                  p: 3,
                  position: "relative",
                  zIndex: 2,
                }}
              >
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Box>
                    <Typography
                      sx={{
                        opacity: 0.9,
                        fontWeight: 500,
                        mb: 1,
                      }}
                    >
                      {card.title}
                    </Typography>

                    <Typography
                      variant="h4"
                      sx={{
                        fontWeight: 700,
                      }}
                    >
                      {value}
                    </Typography>
                  </Box>

                  <Icon
                    sx={{
                      fontSize: 60,
                      opacity: 0.9,
                    }}
                  />
                </Box>
              </CardContent>

              <Box
                sx={{
                  position: "absolute",
                  right: -20,
                  bottom: -20,
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  background:
                    "rgba(255,255,255,0.12)",
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  top: -30,
                  right: 20,
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  background:
                    "rgba(255,255,255,0.08)",
                }}
              />
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}