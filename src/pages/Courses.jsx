import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  CircularProgress,
  Box,
  Chip,
  LinearProgress,
} from "@mui/material";

import { Link } from "react-router-dom";
import { BookOpen, Clock, ArrowRight } from "lucide-react";

import { useCourses } from "../hooks/courses/useCourses";

export default function Courses() {
  const { data: courses, isLoading } = useCourses();

  if (isLoading) {
    return (
      <Container sx={{ mt: 4, display: "flex", justifyContent: "center" }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: "grey.50", minHeight: "100vh",  mt: 4, pb: 10 }}>   
      <Container maxWidth="lg">

        <Box mb={5}>
          <Typography
            variant="overline"
            sx={{ color: "primary.main", fontWeight: 600, letterSpacing: 2 }}
          >
            Library
          </Typography>
          <Typography variant="h4" fontWeight={700} mt={0.5}>
            All Courses
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={1}>
            {courses?.length ?? 0} courses available
          </Typography>
        </Box>

        {/* Grid */}
        {courses?.length > 0 ? (
          <Grid container spacing={3}>
            {courses.map((course) => (
              <Grid key={course._id} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card
                  elevation={0}
                  sx={{
                    height: "100%",
                    border: "1px solid",
                    borderColor: "grey.200",
                    borderRadius: 3,
                    display: "flex",
                    flexDirection: "column",
                    transition: "box-shadow 0.2s, transform 0.2s",
                    "&:hover": {
                      boxShadow: 4,
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  {/* Coloured top stripe — accent per card using index colour cycling */}
                  <Box
                    sx={{
                      height: 6,
                      borderRadius: "12px 12px 0 0",
                      bgcolor: course.accentColor ?? "primary.main",
                    }}
                  />

                  <CardContent
                    sx={{
                      flexGrow: 1,
                      display: "flex",
                      flexDirection: "column",
                      gap: 1.5,
                      p: 3,
                    }}
                  >
                    {/* Category / tag */}
                    {course.category && (
                      <Chip
                        label={course.category}
                        size="small"
                        sx={{
                          alignSelf: "flex-start",
                          bgcolor: "primary.50",
                          color: "primary.main",
                          fontWeight: 600,
                          fontSize: "0.7rem",
                        }}
                      />
                    )}

                    {/* Title */}
                    <Typography variant="h6" fontWeight={700} lineHeight={1.3}>
                      {course.title}
                    </Typography>

                    {/* Description */}
                    {course.description && (
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {course.description}
                      </Typography>
                    )}

                    {/* Meta row */}
                    <Box
                      display="flex"
                      gap={2}
                      mt="auto"
                      pt={1}
                    >
                      {course.lessons?.length != null && (
                        <Box display="flex" alignItems="center" gap={0.5}>
                          <BookOpen size={14} color="#9e9e9e" />
                          <Typography variant="caption" color="text.secondary">
                            {course.lessons.length} lessons
                          </Typography>
                        </Box>
                      )}

                      {course.duration && (
                        <Box display="flex" alignItems="center" gap={0.5}>
                          <Clock size={14} color="#9e9e9e" />
                          <Typography variant="caption" color="text.secondary">
                            {course.duration} mins
                          </Typography>
                        </Box>
                      )}
                    </Box>

                    {/* Progress bar (only if enrolled) */}
                    {course.progressPercentage != null && (
                      <Box>
                        <Box display="flex" justifyContent="space-between" mb={0.5}>
                          <Typography variant="caption" color="text.secondary">
                            Progress
                          </Typography>
                          <Typography variant="caption" fontWeight={600}>
                            {course.progressPercentage}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={course.progressPercentage}
                          sx={{ borderRadius: 4, height: 6 }}
                        />
                      </Box>
                    )}

                    {/* CTA */}
                    <Button
                      variant="contained"
                      fullWidth
                      component={Link}
                      to={`/courses/${course._id}`}
                      endIcon={<ArrowRight size={16} />}
                      sx={{
                        mt: 1,
                        borderRadius: 2,
                        textTransform: "none",
                        fontWeight: 600,
                      }}
                    >
                      {course.progressPercentage > 0 ? "Continue" : "View Course"}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        ) : (
          // Empty state
          <Box
            textAlign="center"
            py={10}
            sx={{
              border: "1px dashed",
              borderColor: "grey.300",
              borderRadius: 3,
              bgcolor: "white",
            }}
          >
            <BookOpen size={40} color="#bdbdbd" />
            <Typography variant="h6" mt={2} fontWeight={600}>
              No courses yet
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={1}>
              Check back soon — new courses are on the way.
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
}