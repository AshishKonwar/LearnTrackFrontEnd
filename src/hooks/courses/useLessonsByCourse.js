import { useQuery } from "@tanstack/react-query";
import { getLessonsByCourse } from "../../services/courseApi";

export const useLessonsByCourse = (courseId) => {
  return useQuery({
    queryKey: ["lessons", courseId],
    queryFn: () => getLessonsByCourse(courseId),
    enabled: !!courseId,
  });
};