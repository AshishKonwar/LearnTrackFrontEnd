import { useQuery } from "@tanstack/react-query";
import { getDashboardDistribution } from "../../services/dashboardApi";

export const useDashboardDistribution = () => {

  
  return useQuery({
    queryKey: ["dashboard-distribution"],
    queryFn: getDashboardDistribution,
  });
};