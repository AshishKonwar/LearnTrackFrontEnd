import {
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Stack,
} from "@mui/material";

import { Download } from "lucide-react";

import { useDashboardProgress } from "../hooks/dashboard/useDashboardProgress";

const ROW_HEIGHT = 53;
const HEADER_HEIGHT = 57;
const VISIBLE_ROWS = 4;

const exportToCSV = (data) => {
  const headers = ["Course", "Completed Lessons", "Time Spent (mins)", "Progress (%)"];

  const rows = data.map((course) => [
    `"${course.courseTitle}"`,  // quotes prevent commas in titles breaking columns
    course.completedLessons,
    course.timeSpent,
    course.progressPercentage,
  ]);

  const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url  = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href     = url;
  link.download = `course-progress-${new Date().toISOString().split("T")[0]}.csv`;
  link.click();

  URL.revokeObjectURL(url); // free memory once download triggers
};

export default function ProgressTable() {
  const { data, isLoading } = useDashboardProgress();

  if (isLoading) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>

        <Stack direction="row" justifyContent="space-around" alignItems="center" mb={1}>
          <Typography variant="h6">Course Progress</Typography>
      
        </Stack>
        <Stack direction="row" mb={1} sx= {{ mb: 1 }}>
           <Button
            size="small"
            variant="outlined"
            startIcon={<Download size={15} />}
            disabled={!data?.length}
            onClick={() => exportToCSV(data)}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Export CSV
          </Button>
        </Stack>

        {data?.length > 0 ? (
          <TableContainer
            component={Paper}
            elevation={0}
            sx={{
              maxHeight: HEADER_HEIGHT + ROW_HEIGHT * VISIBLE_ROWS,
              overflowY: "auto",
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell><strong>Course</strong></TableCell>
                  <TableCell align="center"><strong>Completed Lessons</strong></TableCell>
                  <TableCell align="center"><strong>Time Spent</strong></TableCell>
                  <TableCell align="center"><strong>Progress</strong></TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {data.map((course) => (
                  <TableRow key={course.courseId} hover sx={{ height: ROW_HEIGHT }}>
                    <TableCell>{course.courseTitle}</TableCell>
                    <TableCell align="center">{course.completedLessons}</TableCell>
                    <TableCell align="center">{course.timeSpent} mins</TableCell>
                    <TableCell align="center">{course.progressPercentage}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Box textAlign="center" py={3}>
            <Typography color="text.secondary">
              No course progress found.
            </Typography>
          </Box>
        )}

      </CardContent>
    </Card>
  );
}