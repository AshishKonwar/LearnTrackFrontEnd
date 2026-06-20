import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

import { ResponsivePie } from "@nivo/pie";

import { useDashboardDistribution } from "../hooks/dashboard/useDashboardDistribution";

export default function DistributionChart() {
  const { data, isLoading } =
    useDashboardDistribution();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  const completed =
    data?.find(
      (item) => item.id === "Completed"
    )?.value || 0;

  const notStarted =
    data?.find(
      (item) =>
        item.id === "Not Started"
    )?.value || 0;

  const total =
    completed + notStarted;

  const completionRate =
    total > 0
      ? Math.round(
          (completed / total) * 100
        )
      : 0;

  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Typography
          variant="h6"
          gutterBottom
        >
          Lesson Completion Distribution
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2 }}
        >
          {completed} lessons completed out
          of {total} total lessons (
          {completionRate}%)
        </Typography>

        <Box
          sx={{
            height: 380,
          }}
        >
          <ResponsivePie
            data={data || []}
            margin={{
              top: 40,
              right: 100,
              bottom: 40,
              left: 100,
            }}
            innerRadius={0.65}
            padAngle={2}
            cornerRadius={5}
            activeOuterRadiusOffset={8}
            colors={[
              "#4CAF50", // Completed
              "#FF9800", // Not Started
            ]}
            borderWidth={1}
            borderColor={{
              from: "color",
              modifiers: [
                ["darker", 0.2],
              ],
            }}
            arcLinkLabelsSkipAngle={
              5
            }
            arcLinkLabelsTextColor="#333"
            arcLinkLabelsThickness={
              2
            }
            arcLinkLabelsColor={{
              from: "color",
            }}
            arcLabelsSkipAngle={5}
            arcLabel={(d) => {
              const percentage =
                total > 0
                  ? Math.round(
                      (d.value /
                        total) *
                        100
                    )
                  : 0;

              return `${percentage}%`;
            }}
            arcLabelsTextColor={{
              from: "color",
              modifiers: [
                ["darker", 3],
              ],
            }}
            legends={[
              {
                anchor:
                  "bottom",
                direction: "row",
                justify: false,
                translateY: 30,
                itemsSpacing: 10,
                itemWidth: 120,
                itemHeight: 20,
                itemTextColor:
                  "#555",
                itemDirection:
                  "left-to-right",
                symbolSize: 16,
                symbolShape:
                  "circle",
              },
            ]}
            layers={[
              "arcs",
              "arcLabels",
              "arcLinkLabels",
              "legends",
              ({ centerX, centerY }) => (
                <>
                  <text
                    x={centerX}
                    y={centerY - 10}
                    textAnchor="middle"
                    dominantBaseline="central"
                    style={{
                      fontSize: 28,
                      fontWeight: 700,
                      fill: "#333",
                    }}
                  >
                    {
                      completionRate
                    }
                    %
                  </text>

                  <text
                    x={centerX}
                    y={centerY + 18}
                    textAnchor="middle"
                    dominantBaseline="central"
                    style={{
                      fontSize: 13,
                      fill: "#777",
                    }}
                  >
                    Completed
                  </text>
                </>
              ),
            ]}
          />
        </Box>
      </CardContent>
    </Card>
  );
}