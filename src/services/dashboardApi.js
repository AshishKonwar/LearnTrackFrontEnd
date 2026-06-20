import api from "./api";

export const getDashboardSummary =
  async () => {
    const { data } = await api.get(
      "/dashboard/summary"
    );


    return data;
  };

export const getDashboardProgress =
  async () => {
    const { data } = await api.get(
      "/dashboard/progress"
    );

    return data.data;
  };

export const getDashboardTrends =
  async () => {
    const { data } = await api.get(
      "/dashboard/trends"
    );

    return data.data;
  };

export const getDashboardDistribution =
  async () => {
    const { data } = await api.get(
      "/dashboard/distribution"
    );

    return data;
  };

export const getDashboardActivities =
  async () => {
    const { data } = await api.get(
      "/activity/recent"
    );

    return data;
  };