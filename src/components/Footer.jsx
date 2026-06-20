import {
  Box,
  Container,
  Typography,
  Link,
} from "@mui/material";

import { Link as RouterLink, useLocation } from "react-router-dom";

export default function Footer() {
  const location = useLocation();

  const links = [
    {
      label: "Dashboard",
      path: "/dashboard",
    },
    {
      label: "Courses",
      path: "/courses",
    },
    // {
    //   label: "Mentor",
    //   path: "/mentor",
    // },
  ];

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "primary.main",
        color: "white",
        py: 3,
        mt: "auto",
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h6"
          gutterBottom
        >
          LearnTrack
        </Typography>

        <Typography
          variant="body2"
          sx={{ mb: 2 }}
        >
          Track learning progress, manage courses, and monitor student
          performance.
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 3,
            flexWrap: "wrap",
          }}
        >
          {links.map((link) => {
            const isActive =
              location.pathname === link.path;

            return (
              <Link
                key={link.path}
                component={RouterLink}
                to={link.path}
                underline="none"
                sx={{
                  color: isActive
                    ? "warning.main"
                    : "inherit",
                  fontWeight: isActive
                    ? 700
                    : 400,
                  borderBottom: isActive
                    ? "2px solid"
                    : "none",
                  pb: 0.5,
                  transition: "all 0.2s ease",
                  "&:hover": {
                    color: "warning.light",
                  },
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </Box>

        <Typography
          variant="body2"
          sx={{ mt: 2 }}
        >
          © {new Date().getFullYear()} LearnTrack. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}