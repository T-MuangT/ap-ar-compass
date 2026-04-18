import apiClient from './client';

export const authService = {
  login: (payload) => apiClient.post('/auth/login', payload),
  profile: () => apiClient.get('/users/me'),
};

export const dashboardService = {
  summary: () => apiClient.get('/dashboard/summary'),
};

export const invoiceService = {
  list: (params) => apiClient.get('/invoices', { params }),
  detail: (invoiceId) => apiClient.get(`/invoices/${invoiceId}`),
  create: (payload) => apiClient.post('/invoices', payload),
  update: (invoiceId, payload) => apiClient.put(`/invoices/${invoiceId}`, payload),
  approve: (invoiceId) => apiClient.post(`/invoices/${invoiceId}/approve`),
  recordPayment: (invoiceId, payload) => apiClient.post(`/invoices/${invoiceId}/payments`, payload),
};

export const paymentService = {
  list: (params) => apiClient.get('/payments', { params }),
};

export const supplierService = {
  list: () => apiClient.get('/suppliers'),
};

export const vendorService = {
  list: () => apiClient.get('/vendors'),
};

export const reportService = {
  list: () => apiClient.get('/reports'),
};

export const auditService = {
  list: () => apiClient.get('/audit-logs'),
};

export const userService = {
  list: () => apiClient.get('/users'),
};

export const assistantService = {
  chat: (payload) => apiClient.post('/chat', payload),
};
