import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { completeLesson } from "../../services/courseApi";

import { useParams } from "react-router-dom";

export const useCompleteLesson = () => {
  const queryClient = useQueryClient();

    const { courseId } = useParams();

  return useMutation({
    mutationFn: completeLesson,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["dashboard-summary"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard-progress"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard-trends"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard-activities"],
      });

      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });

      queryClient.invalidateQueries({
        queryKey: ["lessons", courseId],
      });

      queryClient.invalidateQueries({
        queryKey: ["course", courseId],
      });
    },
  });
};