import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Cpu,
  LayoutDashboard,
  UploadCloud,
  FileSpreadsheet,
  AlertTriangle,
  FileText,
  Settings as SettingsIcon,
  RefreshCw,
  Download,
  Zap
} from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { getExportUrl } from '../services/api';

export default function Header() {
  const { loadSampleDataset, toast } = useAppStore();
  const [loading, setLoading] = useState(false);

  const handleSample = async () => {
    setLoading(true);
    await loadSampleDataset();
    setLoading(false);
  };

  return (
    <>
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 border border-blue-500/40 text-blue-300 px-4 py-3 rounded-xl shadow-2xl flex items-center space-x-2 animate-bounce">
          <Zap className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-medium">{toast}</span>
        </div>
      )}

      <header className="border-b border-slate-800/80 bg-slate-900/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-xl shadow-lg shadow-blue-500/20">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-base font-bold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                  DataPilot AI
                </h1>
                <p className="text-[10px] text-slate-400 font-medium">UniHack Product Intelligence Platform</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center space-x-1 text-xs font-medium">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg transition flex items-center space-x-1.5 ${
                    isActive ? 'bg-blue-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`
                }
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Dashboard</span>
              </NavLink>

              <NavLink
                to="/upload"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg transition flex items-center space-x-1.5 ${
                    isActive ? 'bg-blue-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`
                }
              >
                <UploadCloud className="w-3.5 h-3.5" />
                <span>Upload</span>
              </NavLink>

              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg transition flex items-center space-x-1.5 ${
                    isActive ? 'bg-blue-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`
                }
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>Catalog</span>
              </NavLink>

              <NavLink
                to="/review"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg transition flex items-center space-x-1.5 ${
                    isActive ? 'bg-blue-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`
                }
              >
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                <span>Review Queue</span>
              </NavLink>

              <NavLink
                to="/metrics"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg transition flex items-center space-x-1.5 ${
                    isActive ? 'bg-blue-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`
                }
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Quality Report</span>
              </NavLink>

              <NavLink
                to="/settings"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg transition flex items-center space-x-1.5 ${
                    isActive ? 'bg-blue-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`
                }
              >
                <SettingsIcon className="w-3.5 h-3.5" />
                <span>Settings</span>
              </NavLink>
            </nav>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleSample}
              disabled={loading}
              className="px-3.5 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg border border-slate-700 transition flex items-center space-x-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-blue-400 ${loading ? 'animate-spin' : ''}`} />
              <span>Load Sample CSV</span>
            </button>

            <a
              href={getExportUrl()}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition flex items-center space-x-1.5 shadow-lg shadow-emerald-600/20"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export 252-Col CSV</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
