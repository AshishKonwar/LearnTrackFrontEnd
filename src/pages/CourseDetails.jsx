import {
  Container,
  Typography,
  Stack,
  Button,
  CircularProgress,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  LinearProgress,
  Box,
  Avatar,
  Paper,
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

import { useParams } from "react-router-dom";

import { useCourseDetails } from "../hooks/courses/useCourseDetails";
import { useLessonsByCourse } from "../hooks/courses/useLessonsByCourse";
import { useCompleteLesson } from "../hooks/courses/useCompleteLesson";

export default function CourseDetails() {
  const { courseId } = useParams();

  const {
    data: course,
    isLoading: courseLoading,
  } = useCourseDetails(courseId);

  const {
    data: lessons,
    isLoading: lessonsLoading,
  } = useLessonsByCourse(courseId);

  const {
    mutate: completeLesson,
    isPending,
  } = useCompleteLesson();

  if (
    courseLoading ||
    lessonsLoading
  ) {
    return (
      <Container sx={{ mt: 4 }}>
        <CircularProgress />
      </Container>
    );
  }

  const totalLessons =
    lessons?.length || 0;

  const completedLessons =
    lessons?.filter(
      (lesson) => lesson.completed
    ).length || 0;

  const progressPercentage =
    totalLessons > 0
      ? Math.round(
          (completedLessons /
            totalLessons) *
            100
        )
      : 0;

  const courseCompleted =
    completedLessons ===
      totalLessons &&
    totalLessons > 0;

  return (
    <Container
      maxWidth="lg"
      sx={{
         mt: 4, pb: 10 
      }}
    >
      <Paper
        elevation={4}
        sx={{
          p: 4,
          mb: 4,
          borderRadius: 4,
          background:
            "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
          color: "white",
        }}
      >
        <Typography
          variant="h4"
          fontWeight={700}
          gutterBottom
        >
          {course?.title}
        </Typography>

        <Typography
          sx={{
            opacity: 0.9,
            mb: 3,
            maxWidth: 800,
          }}
        >
          {course?.description}
        </Typography>

        <Stack
          direction="row"
          spacing={2}
          flexWrap="wrap"
          sx={{ mb: 2 }}
        >
          <Chip
            label={`${completedLessons}/${totalLessons} Lessons`}
            sx={{
              bgcolor:
                "rgba(255,255,255,0.2)",
              color: "white",
            }}
          />

          <Chip
            label={`${progressPercentage}% Complete`}
            sx={{
              bgcolor:
                "rgba(255,255,255,0.2)",
              color: "white",
            }}
          />

          <Chip
            label={
              courseCompleted
                ? "Course Completed"
                : "In Progress"
            }
            color={
              courseCompleted
                ? "success"
                : "warning"
            }
          />
        </Stack>

        <LinearProgress
          variant="determinate"
          value={progressPercentage}
          sx={{
            height: 10,
            borderRadius: 5,
            bgcolor:
              "rgba(255,255,255,0.25)",
          }}
        />
      </Paper>

      {/* Curriculum Header */}
      <Typography
        variant="h5"
        fontWeight={700}
        sx={{ mb: 3 }}
      >
        Course Curriculum
      </Typography>

      <Stack spacing={2}>
        {lessons?.map(
          (lesson, index) => (
            <Accordion
              key={lesson._id}
              sx={{
                borderRadius: 3,
                overflow: "hidden",
                boxShadow:
                  "0 4px 12px rgba(0,0,0,0.08)",
                borderLeft:
                  lesson.completed
                    ? "5px solid #2e7d32"
                    : "5px solid #1976d2",

                "&:before": {
                  display: "none",
                },
              }}
            >
              <AccordionSummary
                expandIcon={
                  <ExpandMoreIcon />
                }
              >
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                  width="100%"
                >
                  <Avatar
                    sx={{
                      bgcolor:
                        lesson.completed
                          ? "success.main"
                          : "primary.main",
                    }}
                  >
                    {lesson.completed ? (
                      <CheckCircleIcon />
                    ) : (
                      index + 1
                    )}
                  </Avatar>

                  <Box flex={1}>
                    <Typography
                      fontWeight={600}
                    >
                      {lesson.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      Lesson{" "}
                      {index + 1}
                    </Typography>
                  </Box>

                  <Chip
                    icon={
                      <AccessTimeIcon />
                    }
                    label={`${lesson.duration} mins`}
                    size="small"
                  />

                  <Chip
                    label={
                      lesson.completed
                        ? "Completed"
                        : "Pending"
                    }
                    color={
                      lesson.completed
                        ? "success"
                        : "default"
                    }
                    size="small"
                  />
                </Stack>
              </AccordionSummary>

              <AccordionDetails>
                <Divider
                  sx={{ mb: 2 }}
                />

                <Typography
                  sx={{
                    lineHeight: 1.8,
                    mb: 3,
                    whiteSpace:
                      "pre-line",
                  }}
                >
                  {lesson.content ||
                    "No content available for this lesson."}
                </Typography>

                <Button
                  variant={
                    lesson.completed
                      ? "outlined"
                      : "contained"
                  }
                  startIcon={
                    lesson.completed ? (
                      <CheckCircleIcon />
                    ) : (
                      <PlayCircleIcon />
                    )
                  }
                  disabled={
                    lesson.completed ||
                    isPending
                  }
                  onClick={() =>
                    completeLesson(
                      lesson._id
                    )
                  }
                >
                  {lesson.completed
                    ? "Completed"
                    : "Mark as Complete"}
                </Button>
              </AccordionDetails>
            </Accordion>
          )
        )}
      </Stack>
    </Container>
  );
}