import { useQuery } from "@tanstack/react-query";
import {
  getAllStudents
} from "../../services/mentorApi";

export const useAllStudents = () => {
  return useQuery({
    queryKey: ["mentorStudents"],
    queryFn: getAllStudents,
  });
};