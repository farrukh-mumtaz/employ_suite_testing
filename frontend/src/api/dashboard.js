import client from './client';

export const getMetricsApi = async () => {
  const response = await client.get('/dashboard/metrics');
  return response.data;
};

export const getAgentActivityApi = async () => {
  const response = await client.get('/dashboard/agent-activity');
  return response.data;
};

export const getRecentActivityApi = async () => {
  const response = await client.get('/dashboard/recent-activity');
  return response.data;
};

export const getRecentErrorsApi = async () => {
  const response = await client.get('/dashboard/errors');
  return response.data;
};
