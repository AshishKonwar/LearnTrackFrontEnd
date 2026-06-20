import api from "./api";

export const getMentorOverview = async () => {
  const { data } = await api.get("/mentor/overview");
  return data;
};

export const getAllStudents = async () => {
  const { data } = await api.get("/mentor/students");
  return data;
};

export const getStudentProgress = async (studentId) => {
  const { data } = await api.get(
    `/mentor/students/${studentId}/progress`
  );
  return data;
};