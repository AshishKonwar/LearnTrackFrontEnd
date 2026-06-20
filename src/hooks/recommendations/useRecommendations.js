import { useQuery } from "@tanstack/react-query";
import { getRecommendations } from "../../services/recommendationApi";

export const useRecommendations = () => {
  return useQuery({
    queryKey: ["recommendations"],
    queryFn: getRecommendations,
  });
};