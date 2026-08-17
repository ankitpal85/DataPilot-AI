import { create } from 'zustand';
import type { Product, Stats, EvaluationReport, AppSettings } from '../services/types';
import * as api from '../services/api';

interface AppStore {
  // Stats
  stats: Stats;
  fetchStats: () => Promise<void>;

  // Products
  products: Product[];
  page: number;
  totalPages: number;
  search: string;
  filterReview: boolean | null;
  loading: boolean;
  setPage: (p: number) => void;
  setSearch: (s: string) => void;
  setFilterReview: (f: boolean | null) => void;
  fetchProducts: () => Promise<void>;

  // Selected product
  selectedProduct: Product | null;
  editProduct: Partial<Product> | null;
  setSelectedProduct: (p: Product | null) => void;
  setEditProduct: (p: Partial<Product> | null) => void;
  saveEdit: () => Promise<void>;

  // Upload
  uploadFile: (file: File) => Promise<string>;
  loadSampleDataset: () => Promise<string>;

  // Evaluation
  evaluationReport: EvaluationReport | null;
  fetchEvaluationReport: () => Promise<void>;

  // Settings
  settings: AppSettings | null;
  fetchSettings: () => Promise<void>;
  updateSettings: (data: { gemini_api_key?: string }) => Promise<void>;

  // Toast
  toast: string | null;
  showToast: (msg: string) => void;
}

export const useAppStore = create<AppStore>((set, get) => ({
  stats: { total_records: 0, high_confidence_count: 0, needs_review_count: 0, enrichment_percentage: 0, total_normalized_attributes: 0, total_columns_generated: 252 },
  products: [],
  page: 1,
  totalPages: 1,
  search: '',
  filterReview: null,
  loading: false,
  selectedProduct: null,
  editProduct: null,
  evaluationReport: null,
  settings: null,
  toast: null,

  showToast: (msg) => {
    set({ toast: msg });
    setTimeout(() => set({ toast: null }), 3500);
  },

  setPage: (p) => { set({ page: p }); get().fetchProducts(); },
  setSearch: (s) => { set({ search: s, page: 1 }); get().fetchProducts(); },
  setFilterReview: (f) => { set({ filterReview: f, page: 1 }); get().fetchProducts(); },
  setSelectedProduct: (p) => set({ selectedProduct: p }),
  setEditProduct: (p) => set({ editProduct: p }),

  fetchStats: async () => {
    try {
      const res = await api.getStats();
      set({ stats: res.data });
    } catch { /* ignore */ }
  },

  fetchProducts: async () => {
    set({ loading: true });
    try {
      const { page, search, filterReview } = get();
      const res = await api.getProducts({ page, limit: 20, filter_review: filterReview, search });
      set({ products: res.data.products, totalPages: res.data.total_pages });
    } catch { /* ignore */ }
    set({ loading: false });
  },

  uploadFile: async (file) => {
    set({ loading: true });
    try {
      const res = await api.uploadCSV(file);
      set({ stats: res.data.stats, page: 1 });
      get().fetchProducts();
      get().showToast(`Successfully processed ${res.data.stats.total_records} records!`);
      return res.data.message;
    } catch (err: any) {
      get().showToast(`Upload failed: ${err.response?.data?.detail || err.message}`);
      throw err;
    } finally {
      set({ loading: false });
    }
  },

  loadSampleDataset: async () => {
    set({ loading: true });
    try {
      const res = await api.loadSample();
      set({ stats: res.data.stats, page: 1 });
      get().fetchProducts();
      get().showToast('Sample dataset loaded & enriched!');
      return res.data.message;
    } catch (err: any) {
      get().showToast(`Sample load failed: ${err.response?.data?.detail || err.message}`);
      throw err;
    } finally {
      set({ loading: false });
    }
  },

  saveEdit: async () => {
    const { selectedProduct, editProduct } = get();
    if (!selectedProduct || !editProduct) return;
    try {
      await api.updateProduct(selectedProduct._id, editProduct);
      get().showToast('Product updated & approved!');
      set({ selectedProduct: null, editProduct: null });
      get().fetchStats();
      get().fetchProducts();
    } catch {
      get().showToast('Failed to update product');
    }
  },

  fetchEvaluationReport: async () => {
    try {
      const res = await api.getEvaluationReport();
      set({ evaluationReport: res.data });
    } catch { /* ignore */ }
  },

  fetchSettings: async () => {
    try {
      const res = await api.getSettings();
      set({ settings: res.data });
    } catch { /* ignore */ }
  },

  updateSettings: async (data) => {
    try {
      await api.updateSettings(data);
      get().fetchSettings();
      get().showToast('Settings saved!');
    } catch {
      get().showToast('Failed to save settings');
    }
  },
}));
