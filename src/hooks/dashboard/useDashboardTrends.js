import { useQuery } from "@tanstack/react-query";
import { getDashboardTrends } from "../../services/dashboardApi";

export const useDashboardTrends = () => {
  return useQuery({
    queryKey: ["dashboard-trends"],
    queryFn: getDashboardTrends,
  });
};