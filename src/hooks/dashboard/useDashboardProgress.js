import { useQuery } from "@tanstack/react-query";
import { getDashboardProgress } from "../../services/dashboardApi";

export const useDashboardProgress = () => {
  return useQuery({
    queryKey: ["dashboard-progress"],
    queryFn: getDashboardProgress,
  });
};