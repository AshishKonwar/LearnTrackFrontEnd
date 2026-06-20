import { useQuery } from "@tanstack/react-query";
import { getDashboardActivities } from "../../services/dashboardApi";

export const useDashboardActivities = () => {
  return useQuery({
    queryKey: ["dashboard-activities"],
    queryFn: getDashboardActivities,
  });
};