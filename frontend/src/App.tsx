import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ProductInspectorModal from './components/ProductInspectorModal';

import Dashboard from './pages/Dashboard';
import UploadPage from './pages/Upload';
import ProductsPage from './pages/Products';
import ReviewQueuePage from './pages/ReviewQueue';
import MetricsPage from './pages/Metrics';
import SettingsPage from './pages/Settings';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased pb-12 selection:bg-blue-500 selection:text-white">
        <Header />

        <main className="max-w-7xl mx-auto px-6 pt-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/review" element={<ReviewQueuePage />} />
            <Route path="/metrics" element={<MetricsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </main>

        <ProductInspectorModal />
      </div>
    </Router>
  );
}
