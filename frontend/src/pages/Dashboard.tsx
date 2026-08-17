import { useEffect } from 'react';
import { Database, CheckCircle2, AlertTriangle, Layers, Activity, BarChart3, ShieldCheck } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useAppStore } from '../store/appStore';

const AGENTS = [
  { name: 'Product Identity', desc: 'Manufacturer & Brand lookup' },
  { name: 'Classification', desc: 'Taxonomy & Classpath mapping' },
  { name: 'Research / RAG', desc: 'Doc & Asset retrieval' },
  { name: '50-Attribute Extract', desc: 'Triplet parsing' },
  { name: 'Content & Features', desc: '6x Descriptions + 20 Features' },
  { name: 'UOM Normalizer', desc: 'Dimensions & unit conversion' },
  { name: 'LOV Validator', desc: 'Rule & compliance checks' },
  { name: 'Confidence Scorer', desc: 'Uncertainty flagger' },
];

const COLORS = ['#10B981', '#F59E0B', '#3B82F6', '#6366F1'];

export default function Dashboard() {
  const { stats, products, fetchStats, fetchProducts } = useAppStore();

  useEffect(() => {
    fetchStats();
    fetchProducts();
  }, []);

  // Category distribution calculation
  const categoryCount: Record<string, number> = {};
  products.forEach((p) => {
    const cat = p.Dept || 'Uncategorized';
    categoryCount[cat] = (categoryCount[cat] || 0) + 1;
  });

  const categoryChartData = Object.keys(categoryCount).map((cat) => ({
    name: cat,
    count: categoryCount[cat]
  }));

  const confidenceChartData = [
    { name: 'High Confidence (>85%)', value: stats.high_confidence_count },
    { name: 'Needs Human Review (<85%)', value: stats.needs_review_count }
  ];

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div>
        <h2 className="text-xl font-bold text-white">Executive Intelligence Dashboard</h2>
        <p className="text-xs text-slate-400">Real-time catalog enrichment statistics and pipeline metrics</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 bg-slate-900/40 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Processed Records</span>
            <Database className="w-5 h-5 text-blue-400" />
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white">{stats.total_records}</span>
            <span className="text-xs text-slate-500">Products</span>
          </div>
          <div className="mt-2 text-[11px] text-emerald-400 font-medium">
            {stats.total_columns_generated} Target Columns Generated
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 bg-slate-900/40 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Enrichment Accuracy</span>
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white">{stats.enrichment_percentage}%</span>
            <span className="text-xs text-slate-500">Auto-Validated</span>
          </div>
          <div className="mt-2 text-[11px] text-slate-400">
            High Confidence (&gt;85%): <strong className="text-emerald-400">{stats.high_confidence_count}</strong>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 bg-slate-900/40 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Needs Human Review</span>
            <AlertTriangle className="w-5 h-5 text-amber-400" />
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-amber-400">{stats.needs_review_count}</span>
            <span className="text-xs text-slate-500">Low Conf Items</span>
          </div>
          <div className="mt-2 text-[11px] text-slate-400">
            Flagged for Reviewer Verification
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 bg-slate-900/40 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Attribute Triplets</span>
            <Layers className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white">{stats.total_normalized_attributes}</span>
            <span className="text-xs text-slate-500">Pairs</span>
          </div>
          <div className="mt-2 text-[11px] text-indigo-400 font-medium">
            50 Triplets (Label, Value, UOM)
          </div>
        </div>
      </div>

      {/* Multi-Agent Ribbon */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-2">
            <Activity className="w-4 h-4 text-blue-400" />
            <span>8-Agent Agentic Pipeline Active</span>
          </span>
          <span className="text-[11px] text-slate-500">Deterministic &amp; LLM Hybrid Engine</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {AGENTS.map((agent, idx) => (
            <div key={idx} className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800/60 hover:border-blue-500/40 transition">
              <div className="flex items-center space-x-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] font-semibold text-slate-200 truncate">{agent.name}</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1 truncate">{agent.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recharts Analytics Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 bg-slate-900/40 space-y-4">
          <h3 className="text-sm font-semibold text-white flex items-center space-x-2">
            <BarChart3 className="w-4 h-4 text-blue-400" />
            <span>Category Distribution</span>
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryChartData}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }} />
                <Bar dataKey="count" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 bg-slate-900/40 space-y-4">
          <h3 className="text-sm font-semibold text-white flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Confidence Distribution</span>
          </h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={confidenceChartData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} dataKey="value">
                  {confidenceChartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
