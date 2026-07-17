import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  timeout: 30000,
});

api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const message = err.response?.data?.message || err.message || "Request failed";
    return Promise.reject(new Error(message));
  }
);

export const dashboardApi = {
  getSummary: () => api.get("/dashboard"),
};

export const ec2Api = {
  getInstances: () => api.get("/ec2"),
};

export const cloudwatchApi = {
  getCpu: (instanceId) => api.get(`/cloudwatch/cpu/${instanceId}`),
  getAlarms: () => api.get("/cloudwatch/alarms"),
  getMetrics: (namespace) => api.get(`/cloudwatch/metrics?namespace=${namespace}`),
  getMetricData: (namespace, metric, dimensions) =>
    api.get(`/cloudwatch/metric?namespace=${namespace}&metric=${metric}&dimensions=${JSON.stringify(dimensions)}`),
};

export const lambdaApi = {
  getFunctions: () => api.get("/lambda"),
  getFunctionMetrics: (name) => api.get(`/lambda/${encodeURIComponent(name)}/metrics`),
};

export const storageApi = {
  getBuckets: () => api.get("/storage"),
  getBucketMetrics: (name) => api.get(`/storage/${encodeURIComponent(name)}/metrics`),
};

export const networkApi = {
  getNetworkData: (instanceId) => api.get(`/network/${instanceId}`),
};

export const logsApi = {
  getLogGroups: () => api.get("/logs"),
  getLogEvents: (groupName, limit = 50) =>
    api.get(`/logs/${encodeURIComponent(groupName)}/events?limit=${limit}`),
};
