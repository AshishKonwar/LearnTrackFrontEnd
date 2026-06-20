import { useQuery } from "@tanstack/react-query";
import {
  getMentorOverview,
} from "../../services/mentorApi.js";

export const useMentorOverview = () => {
  return useQuery({
    queryKey: ["mentorOverview"],
    queryFn: getMentorOverview,
  });
};