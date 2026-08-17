import type { Product, Stats, EvaluationReport, AppSettings } from './types';
import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({ baseURL: API_BASE });

// Health
export const getHealth = () => api.get('/health');

// Stats
export const getStats = () => api.get<Stats>('/stats');

// Upload
export const uploadCSV = (file: File) => {
  const fd = new FormData();
  fd.append('file', file);
  return api.post('/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
};

// Load sample
export const loadSample = () => api.post('/load-sample');

// Products
export const getProducts = (params: {
  page?: number;
  limit?: number;
  filter_review?: boolean | null;
  search?: string;
}) => {
  const clean: Record<string, any> = { page: params.page || 1, limit: params.limit || 20 };
  if (params.filter_review !== null && params.filter_review !== undefined)
    clean.filter_review = params.filter_review;
  if (params.search) clean.search = params.search;
  return api.get('/products', { params: clean });
};

// Update product
export const updateProduct = (id: string, data: Partial<Product>) =>
  api.put(`/products/${id}`, data);

// Export
export const getExportUrl = () => `${API_BASE}/export`;

// Evaluation Report
export const getEvaluationReport = () => api.get<EvaluationReport>('/evaluation-report');

// Settings
export const getSettings = () => api.get<AppSettings>('/settings');
export const updateSettings = (data: { gemini_api_key?: string; llm_model?: string; hybrid_mode?: boolean }) =>
  api.post('/settings', data);
