import api from "./api";

export const exportProgressCsv =
  async () => {
    const response =
      await api.get(
        "/export/progress",
        {
          responseType: "blob",
        }
      );

    return response.data;
  };
  