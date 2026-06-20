import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../../services/authApi";

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ["current-user"],
    queryFn: getProfile,
    retry: false,
  });
};