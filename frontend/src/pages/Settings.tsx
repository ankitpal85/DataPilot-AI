import { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Key, Info, Save } from 'lucide-react';
import { useAppStore } from '../store/appStore';

export default function SettingsPage() {
  const { settings, fetchSettings, updateSettings } = useAppStore();
  const [apiKey, setApiKey] = useState('');

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSave = async () => {
    await updateSettings({ gemini_api_key: apiKey });
    setApiKey('');
  };

  return (
    <div className="max-w-xl mx-auto space-y-6 pt-4">
      <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
        <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 border border-blue-500/20">
          <SettingsIcon className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">System &amp; LLM Configuration</h2>
          <p className="text-xs text-slate-400">Configure AI provider keys and engine settings</p>
        </div>
      </div>

      <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-5">
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-300">Google Gemini API Key (Optional)</label>
          <div className="relative">
            <Key className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="password"
              placeholder="Enter Gemini API Key..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            />
          </div>
          <p className="text-[10px] text-slate-500">
            If left empty, system automatically uses fast deterministic rule engine with zero latency.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">LLM Provider Status:</span>
            <span className="font-semibold text-emerald-400">
              {settings?.gemini_api_key_set ? 'Gemini API Connected' : 'Deterministic Engine (Active)'}
            </span>
          </div>
          {settings?.gemini_api_key_masked && (
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-500">Configured Key:</span>
              <span className="font-mono text-slate-300">{settings.gemini_api_key_masked}</span>
            </div>
          )}
        </div>

        <div className="p-3.5 rounded-xl bg-blue-950/30 border border-blue-800/40 text-blue-300 text-xs flex items-start space-x-2">
          <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
          <span>
            DataPilot AI uses a <strong>Hybrid Multi-Agent Pipeline</strong>. When an API key is set, agents call live generative AI; otherwise, deterministic regex and taxonomy rules run sub-millisecond offline.
          </span>
        </div>

        <button
          onClick={handleSave}
          className="w-full py-2.5 text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-lg shadow-blue-600/20 transition flex items-center justify-center space-x-2"
        >
          <Save className="w-4 h-4" />
          <span>Save Settings</span>
        </button>
      </div>
    </div>
  );
}
