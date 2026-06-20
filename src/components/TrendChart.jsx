import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

import { ResponsiveLine } from "@nivo/line";

import { useDashboardTrends } from "../hooks/dashboard/useDashboardTrends";

export default function TrendChart() {
  const { data, isLoading } =
    useDashboardTrends();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  const totalHours =
    data?.reduce(
      (sum, item) => sum + item.hours,
      0
    ) || 0;

  const chartData = [
    {
      id: "Learning Hours",
      data:
        data?.map((item) => ({
          x: item.date,
          y: item.hours,
        })) || [],
    },
  ];

  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Typography
          variant="h6"
          gutterBottom
        >
          Learning Trend
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2 }}
        >
          Total learning time:{" "}
          {totalHours.toFixed(1)} hours
        </Typography>

        <Box
          sx={{
            height: 400,
          }}
        >
          <ResponsiveLine
            data={chartData}
            margin={{
              top: 20,
              right: 20,
              bottom: 60,
              left: 60,
            }}
            xScale={{
              type: "point",
            }}
            yScale={{
              type: "linear",
              min: 0,
              max: "auto",
              stacked: false,
            }}
            curve="monotoneX"
            enableArea={true}
            areaOpacity={0.15}
            colors={["#1976d2"]}
            lineWidth={3}
            pointSize={10}
            pointColor="#1976d2"
            pointBorderWidth={2}
            pointBorderColor="#fff"
            pointLabelYOffset={-12}
            useMesh={true}
            enableGridX={false}
            enableGridY={true}
            axisBottom={{
              tickSize: 5,
              tickPadding: 8,
              tickRotation: -25,
              legend: "Date",
              legendOffset: 50,
              legendPosition: "middle",
            }}
            axisLeft={{
              tickSize: 5,
              tickPadding: 8,
              tickRotation: 0,
              legend: "Learning Hours",
              legendOffset: -50,
              legendPosition: "middle",
            }}
            theme={{
              grid: {
                line: {
                  stroke: "#e0e0e0",
                  strokeWidth: 1,
                },
              },
              axis: {
                ticks: {
                  text: {
                    fontSize: 12,
                    fill: "#666",
                  },
                },
                legend: {
                  text: {
                    fontSize: 13,
                    fontWeight: 600,
                  },
                },
              },
              tooltip: {
                container: {
                  background: "#fff",
                  color: "#333",
                  fontSize: 12,
                  borderRadius: 8,
                  boxShadow:
                    "0 4px 12px rgba(0,0,0,0.15)",
                },
              },
            }}
            tooltip={({ point }) => (
              <div
                style={{
                  background: "#fff",
                  padding: "8px 12px",
                  borderRadius: 8,
                  boxShadow:
                    "0 4px 12px rgba(0,0,0,0.15)",
                }}
              >
                <strong>
                  {point.data.x}
                </strong>
                <br />
                {point.data.y} hours
              </div>
            )}
          />
        </Box>
      </CardContent>
    </Card>
  );
}