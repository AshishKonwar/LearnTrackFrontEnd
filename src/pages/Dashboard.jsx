import {
  Container,
  Grid,
} from "@mui/material";

import SummaryCards from "../components/SummaryCards";
import TrendChart from "../components/TrendChart";
import DistributionChart from "../components/DistributionChart";
import ProgressTable from "../components/ProgressTable";
import ActivityTimeline from "../components/ActivityTimeline";

export default function Dashboard() {
  return (
    <>

      <Container
        maxWidth="xl"
        sx={{
          mt: 4,
          pb: 10,
        }}
      >       
      
      <SummaryCards />
        
        <Grid
          container
          spacing={3}
          sx={{ mt: 5 }}
        >
          <Grid size={{ xs: 12, md: 8 }}>
            <TrendChart />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <DistributionChart />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <ProgressTable />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <ActivityTimeline />
          </Grid>
        </Grid>
      </Container>
    </>
  );
}