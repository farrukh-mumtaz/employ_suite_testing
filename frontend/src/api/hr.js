import client from './client';

export const listEmployeesApi = async () => {
  const response = await client.get('/hr/employees');
  return response.data;
};

export const createEmployeeApi = async (data) => {
  const response = await client.post('/hr/employees', data);
  return response.data;
};

export const updateEmployeeApi = async (id, data) => {
  const response = await client.patch(`/hr/employees/${id}`, data);
  return response.data;
};

export const listLeaveRequestsApi = async () => {
  const response = await client.get('/hr/leaves');
  return response.data;
};

export const createLeaveRequestApi = async (data) => {
  const response = await client.post('/hr/leaves', data);
  return response.data;
};

export const updateLeaveStatusApi = async (id, status) => {
  const response = await client.patch(`/hr/leaves/${id}`, { status });
  return response.data;
};
