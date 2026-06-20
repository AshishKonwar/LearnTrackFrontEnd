import {
  Card,
  CardContent,
  Typography,
  Stack,
  Box,
  Divider,
  Chip,
} from "@mui/material";

import { useDashboardActivities } from "../hooks/dashboard/useDashboardActivities";

export default function ActivityTimeline() {
  const { data, isLoading } = useDashboardActivities();
  console.log("data", data );

  if (isLoading) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Recent Activity
        </Typography>

        <Divider sx={{ my: 3 }} />

        {/* Recently Completed Lessons */}
        <Typography
          variant="subtitle1"
          sx={{ mb: 1 }}
        >
          Recently Completed Lessons
        </Typography>

        {data?.recentLessons?.length > 0 ? (
          <Stack spacing={2}>
            {data.recentLessons.map((lesson) => (
              <Box
                key={lesson.id}
                sx={{
                  p: 1.5,
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 2,
                }}
              >
                <Typography fontWeight={600}>
                  {lesson.lessonName}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Course: {lesson.course}
                </Typography>

                <Typography
                  variant="caption"
                  display="block"
                  color="success.main"
                  sx={{ mt: 0.5 }}
                >
                  Completed on{" "}
                  {new Date(
                    lesson.completedAt
                  ).toLocaleDateString()}{" "}
                  at{" "}
                  {new Date(
                    lesson.completedAt
                  ).toLocaleTimeString()}
                </Typography>
              </Box>
            ))}
          </Stack>
        ) : (
          <Typography
            variant="body2"
            color="text.secondary"
          >
            No completed lessons.
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}