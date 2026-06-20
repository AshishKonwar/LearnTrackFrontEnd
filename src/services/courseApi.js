import api from "./api";

export const getCourses =
  async () => {
    const { data } = await api.get(
      "/course"
    );

    return data;
  };

export const getCourseDetails =
  async (courseId) => {
    const { data } = await api.get(
      `/course/${courseId}`
    );

    console.log("course details", data);

    return data;
  };

export const getLessonsByCourse =
  async (courseId) => {
    const { data } = await api.get(
      `/course/${courseId}/lessons`
    );

    console.log("lessons details", data);

    return data;
  };

export const completeLesson =
  async (lessonId) => {
    const { data } = await api.patch(
      `/course/lessons/${lessonId}/complete`
    );

    return data;
  };