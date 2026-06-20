import { useQuery } from "@tanstack/react-query";
import { getCourseDetails } from "../../services/courseApi";

export const useCourseDetails = (courseId) => {
  return useQuery({
    queryKey: ["course", courseId],
    queryFn: () => getCourseDetails(courseId),
    enabled: !!courseId,
  });
};