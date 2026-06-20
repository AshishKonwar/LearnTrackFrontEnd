import { useQuery } from "@tanstack/react-query";
import {
  getStudentProgress
} from "../../services/mentorApi";

export const useStudentProgress = (studentId) => {
  return useQuery({
    queryKey: ["studentProgress", studentId],
    queryFn: () => getStudentProgress(studentId),
    enabled: !!studentId,
  });
};