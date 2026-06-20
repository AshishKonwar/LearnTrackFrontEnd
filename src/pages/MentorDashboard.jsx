import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  Chip,
} from "@mui/material";

import { useMentorOverview } from "../hooks/mentor/useMentorOverview";
import { useAllStudents } from "../hooks/mentor/useAllStudents";

export default function MentorDashboard() {
  const {
    data: overview,
    isLoading: overviewLoading,
  } = useMentorOverview();

  const {
    data: students,
    isLoading: studentsLoading,
  } = useAllStudents();

  if (overviewLoading || studentsLoading) {
    return (
      <Container
        sx={{
          mt: 4,
          height: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress />
      </Container>
    );
  }

  const topLearners = [...(students || [])]
    .sort(
      (a, b) =>
        b.overallProgress - a.overallProgress
    )
    .slice(0, 5);

  return (
    <Container
      maxWidth="xl"
      sx={{ mt: 4, mb: 4 }}
    >
      <Typography
        variant="h4"
        gutterBottom
      >
        Mentor Dashboard
      </Typography>

      {/* Overview Cards */}

      <Grid
        container
        spacing={3}
        mb={4}
      >
        <Grid
          size={{
            xs: 12,
            md: 3,
          }}
        >
          <Card>
            <CardContent>
              <Typography
                color="text.secondary"
              >
                Total Students
              </Typography>

              <Typography variant="h4">
                {overview?.totalStudents ||
                  0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 3,
          }}
        >
          <Card>
            <CardContent>
              <Typography
                color="text.secondary"
              >
                Total Enrollments
              </Typography>

              <Typography variant="h4">
                {overview?.totalEnrollments ||
                  0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 3,
          }}
        >
          <Card>
            <CardContent>
              <Typography
                color="text.secondary"
              >
                Avg Completion Rate
              </Typography>

              <Typography variant="h4">
                {overview?.avgCompletionRate ||
                  0}
                %
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 3,
          }}
        >
          <Card>
            <CardContent>
              <Typography
                color="text.secondary"
              >
                Courses
              </Typography>

              <Typography variant="h4">
                {overview
                  ?.mostTakenCourses
                  ?.length || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Students + Top Learners */}

      <Grid
        container
        spacing={3}
      >
        <Grid
          size={{
            xs: 12,
            md: 8,
          }}
        >
          <Card>
            <CardContent>
              <Typography
                variant="h6"
                gutterBottom
              >
                Students
              </Typography>

              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>
                      Name
                    </TableCell>

                    <TableCell>
                      Email
                    </TableCell>

                    <TableCell>
                      Courses
                    </TableCell>

                    <TableCell>
                      Completed
                      Lessons
                    </TableCell>

                    <TableCell>
                      Progress
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {students?.map(
                    (student) => (
                      <TableRow
                        key={
                          student.studentId
                        }
                      >
                        <TableCell>
                          {
                            student.name
                          }
                        </TableCell>

                        <TableCell>
                          {
                            student.email
                          }
                        </TableCell>

                        <TableCell>
                          {
                            student.enrolledCourses
                          }
                        </TableCell>

                        <TableCell>
                          {
                            student.completedLessons
                          }
                        </TableCell>

                        <TableCell>
                          {
                            student.overallProgress
                          }
                          %
                        </TableCell>
                      </TableRow>
                    )
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 4,
          }}
        >
          <Card>
            <CardContent>
              <Typography
                variant="h6"
                gutterBottom
              >
                Top Learners
              </Typography>

              <List>
                {topLearners.map(
                  (student) => (
                    <ListItem
                      key={
                        student.studentId
                      }
                    >
                      <ListItemText
                        primary={
                          student.name
                        }
                        secondary={`${student.overallProgress}% Progress`}
                      />
                    </ListItem>
                  )
                )}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Most Taken Courses */}

      <Card sx={{ mt: 4 }}>
        <CardContent>
          <Typography
            variant="h6"
            gutterBottom
          >
            Most Taken Courses
          </Typography>

          {!overview
            ?.mostTakenCourses
            ?.length ? (
            <Typography>
              No courses found
            </Typography>
          ) : (
            <List>
              {overview.mostTakenCourses.map(
                (course) => (
                  <ListItem
                    key={
                      course.courseId
                    }
                  >
                    <ListItemText
                      primary={
                        course.courseTitle
                      }
                      secondary={`${course.enrollmentCount} enrollments • Avg Completed Lessons: ${course.avgCompletedLessons}`}
                    />

                    <Chip
                      label={`${course.totalLessons} lessons`}
                      color="primary"
                    />
                  </ListItem>
                )
              )}
            </List>
          )}
        </CardContent>
      </Card>
    </Container>
  );
}