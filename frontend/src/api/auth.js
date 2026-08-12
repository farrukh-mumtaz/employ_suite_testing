import client from './client';

export const loginApi = async (email, password) => {
  const response = await client.post('/auth/login', { email, password });
  return response.data;
};

export const signupApi = async (name, email, password) => {
  const response = await client.post('/auth/signup', { name, email, password });
  return response.data;
};

export const checkAdminOnlyApi = async () => {
  const response = await client.get('/auth/admin-only');
  return response.data;
};
