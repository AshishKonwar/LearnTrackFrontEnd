import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Alert,
  Box,
  Grid,
  Chip,
} from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useLogin } from "../hooks/auth/useLogin";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { mutate, isPending, error } =
    useLogin();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    mutate(formData, {
      onSuccess: (data) => {
        localStorage.setItem(
          "token",
          data.token
        );

        navigate("/dashboard");
      },
    });
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
        display: "flex",
        alignItems: "center",
        py: 4,
      }}
    >
      <Container maxWidth="lg">
        <Paper
          elevation={10}
          sx={{
            overflow: "hidden",
            borderRadius: 4,
          }}
        >
          <Grid container>
            {/* Left Side */}
            <Grid
              size={{ xs: 12, md: 6 }}
              sx={{
                bgcolor: "primary.main",
                color: "white",
                p: 6,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="h3"
                fontWeight="bold"
                gutterBottom
              >
                LearnTrack
              </Typography>

              <Typography
                variant="h5"
                sx={{ mb: 3 }}
              >
                Empower Your Learning Journey
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  opacity: 0.9,
                  mb: 4,
                }}
              >
                Learn, track progress, complete
                courses, and achieve your
                educational goals with our
                modern learning platform.
              </Typography>

              <Stack spacing={2}>
                <Chip
                  icon={<MenuBookIcon />}
                  label="Interactive Lessons"
                  sx={{
                    bgcolor:
                      "rgba(255,255,255,0.15)",
                    color: "white",
                    justifyContent:
                      "flex-start",
                  }}
                />

                <Chip
                  icon={<SchoolIcon />}
                  label="Track Learning Progress"
                  sx={{
                    bgcolor:
                      "rgba(255,255,255,0.15)",
                    color: "white",
                    justifyContent:
                      "flex-start",
                  }}
                />

                <Chip
                  icon={<EmojiEventsIcon />}
                  label="Earn Achievements"
                  sx={{
                    bgcolor:
                      "rgba(255,255,255,0.15)",
                    color: "white",
                    justifyContent:
                      "flex-start",
                  }}
                />
              </Stack>
            </Grid>

            {/* Right Side */}
            <Grid
              size={{ xs: 12, md: 6 }}
              sx={{
                p: {
                  xs: 4,
                  md: 6,
                },
              }}
            >
              <Typography
                variant="h4"
                fontWeight="bold"
                gutterBottom
              >
                Welcome 👋
              </Typography>

              <Typography
                color="text.secondary"
                sx={{ mb: 4 }}
              >
                Sign in to continue your
                learning journey.
              </Typography>

              {error && (
                <Alert
                  severity="error"
                  sx={{ mb: 3 }}
                >
                  Invalid email or password
                </Alert>
              )}

              <form
                onSubmit={handleSubmit}
              >
                <Stack spacing={3}>
                  <TextField
                    label="Email Address"
                    name="email"
                    type="email"
                    required
                    fullWidth
                    value={formData.email}
                    onChange={handleChange}
                  />

                  <TextField
                    label="Password"
                    name="password"
                    type="password"
                    required
                    fullWidth
                    value={formData.password}
                    onChange={handleChange}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={isPending}
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                    }}
                  >
                    {isPending
                      ? "Signing In..."
                      : "Login"}
                  </Button>

                  <Typography
                    textAlign="center"
                  >
                    Don't have an account?{" "}
                    <Link
                      to="/register"
                      style={{
                        fontWeight: 600,
                      }}
                    >
                      Register Now
                    </Link>
                  </Typography>
                </Stack>
              </form>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
}