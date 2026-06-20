import api from "./api";

export const registerUser = async (
  payload
) => {
  const { data } = await api.post(
    "/auth/register",
    payload
  );

  return data;
};

export const loginUser = async (
  payload
) => {
  const { data } = await api.post(
    "/auth/login",
    payload
  );

  return data;
};

export const getProfile = async () => {
  const response = await api.get("/auth/profile");
  return response.data.user;
};