import { useMutation } from "@tanstack/react-query";
import { registerUser } from "../../services/authApi";

export const useRegister = () => {
  return useMutation({
    mutationFn: registerUser,
  });
};
