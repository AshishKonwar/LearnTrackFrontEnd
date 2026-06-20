import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Alert,
  FormControl,
  FormLabel,
  FormControlLabel,
  RadioGroup,
  Radio,
  Box,
  Grid,
  Chip,
} from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useRegister } from "../hooks/auth/useRegister";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
      role: "student",
    });

  const {
    mutate,
    isPending,
    error,
  } = useRegister();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    mutate(formData, {
      onSuccess: () => {
        navigate("/");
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
            {/* Left Section */}
            <Grid
              size={{ xs: 12, md: 6 }}
              sx={{
                bgcolor: "primary.main",
                color: "white",
                p: 6,
                display: "flex",
                flexDirection: "column",
                justifyContent:
                  "center",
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
                Start Your Learning Journey
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  opacity: 0.9,
                  mb: 4,
                }}
              >
                Join thousands of
                students and mentors
                learning, teaching,
                tracking progress,
                and achieving goals.
              </Typography>

              <Stack spacing={2}>
                <Chip
                  icon={<MenuBookIcon />}
                  label="Access Courses"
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
                  label="Learn From Mentors"
                  sx={{
                    bgcolor:
                      "rgba(255,255,255,0.15)",
                    color: "white",
                    justifyContent:
                      "flex-start",
                  }}
                />

                <Chip
                  icon={
                    <EmojiEventsIcon />
                  }
                  label="Track Achievements"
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

            {/* Right Section */}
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
                Create Account 🚀
              </Typography>

              <Typography
                color="text.secondary"
                sx={{ mb: 4 }}
              >
                Join LearnTrack and
                start learning today.
              </Typography>

              {error && (
                <Alert
                  severity="error"
                  sx={{ mb: 3 }}
                >
                  Registration Failed
                </Alert>
              )}

              <form
                onSubmit={
                  handleSubmit
                }
              >
                <Stack spacing={3}>
                  <TextField
                    label="Full Name"
                    name="name"
                    required
                    fullWidth
                    value={
                      formData.name
                    }
                    onChange={
                      handleChange
                    }
                  />

                  <TextField
                    label="Email Address"
                    name="email"
                    type="email"
                    required
                    fullWidth
                    value={
                      formData.email
                    }
                    onChange={
                      handleChange
                    }
                  />

                  <TextField
                    label="Password"
                    name="password"
                    type="password"
                    required
                    fullWidth
                    value={
                      formData.password
                    }
                    onChange={
                      handleChange
                    }
                  />

                  <FormControl>
                    <FormLabel
                      sx={{
                        mb: 1,
                        fontWeight: 600,
                      }}
                    >
                      Register As
                    </FormLabel>

                    <RadioGroup
                      row
                      name="role"
                      value={
                        formData.role
                      }
                      onChange={
                        handleChange
                      }
                      sx={{
                        gap: 2,
                      }}
                    >
                      <FormControlLabel
                        value="student"
                        control={
                          <Radio />
                        }
                        label="Student"
                        sx={{
                          border:
                            "2px solid",
                          borderColor:
                            formData.role ===
                            "student"
                              ? "primary.main"
                              : "divider",
                          borderRadius: 2,
                          px: 2,
                          py: 1,
                          m: 0,
                          flex: 1,
                          bgcolor:
                            formData.role ===
                            "student"
                              ? "rgba(25,118,210,0.08)"
                              : "transparent",
                        }}
                      />

                      <FormControlLabel
                        value="mentor"
                        control={
                          <Radio />
                        }
                        label="Mentor"
                        sx={{
                          border:
                            "2px solid",
                          borderColor:
                            formData.role ===
                            "mentor"
                              ? "primary.main"
                              : "divider",
                          borderRadius: 2,
                          px: 2,
                          py: 1,
                          m: 0,
                          flex: 1,
                          bgcolor:
                            formData.role ===
                            "mentor"
                              ? "rgba(25,118,210,0.08)"
                              : "transparent",
                        }}
                      />
                    </RadioGroup>
                  </FormControl>

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={
                      isPending
                    }
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                    }}
                  >
                    {isPending
                      ? "Creating Account..."
                      : "Register"}
                  </Button>

                  <Typography textAlign="center">
                    Already have an
                    account?{" "}
                    <Link to="/">
                      Login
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