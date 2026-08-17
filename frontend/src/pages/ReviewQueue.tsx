import { useEffect } from 'react';
import { CheckCircle2, Edit3, ShieldAlert } from 'lucide-react';
import { useAppStore } from '../store/appStore';

export default function ReviewQueuePage() {
  const { products, setFilterReview, fetchProducts, setSelectedProduct, setEditProduct } = useAppStore();

  useEffect(() => {
    setFilterReview(true); // Filter for Needs Review
    fetchProducts();
  }, []);

  const reviewItems = products.filter((p) => p._needs_review);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border border-amber-500/30 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400 border border-amber-500/20">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Human-in-the-Loop Review Queue</h2>
            <p className="text-xs text-slate-400">
              Low-confidence product items (&lt;85% confidence score) flagged for human verification &amp; approval.
            </p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-2xl font-extrabold text-amber-400">{reviewItems.length}</span>
          <p className="text-[10px] text-slate-400 uppercase tracking-wider">Pending Reviews</p>
        </div>
      </div>

      {/* Review Queue List */}
      <div className="space-y-4">
        {reviewItems.length === 0 ? (
          <div className="p-12 text-center bg-slate-900/40 border border-slate-800 rounded-2xl space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h3 className="text-sm font-semibold text-white">Review Queue Clear!</h3>
            <p className="text-xs text-slate-500">All catalog records are currently validated with high confidence.</p>
          </div>
        ) : (
          reviewItems.map((p) => (
            <div
              key={p._id}
              className="p-5 bg-slate-900/60 border border-slate-800 rounded-2xl hover:border-amber-500/40 transition flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-mono font-bold text-white text-sm">{p.Mfg_Part_Num}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    {(p._confidence * 100).toFixed(0)}% Confidence
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-medium">{p.Part_Desc}</p>
                <div className="flex items-center space-x-4 text-[11px] text-slate-400 pt-1">
                  <span>Raw Manuf: <strong className="text-slate-200">{p.Part_Manuf}</strong></span>
                  <span>Resolved Brand: <strong className="text-blue-400">{p.BRAND_NAME}</strong></span>
                  <span>Classpath: <strong className="text-slate-300">{p.Classpath}</strong></span>
                </div>
              </div>

              <button
                onClick={() => { setSelectedProduct(p); setEditProduct({ ...p }); }}
                className="px-4 py-2 text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl transition flex items-center space-x-1.5 shadow-lg shadow-amber-500/20 shrink-0"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Review &amp; Approve</span>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
