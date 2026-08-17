import { useEffect } from 'react';
import { Search, AlertTriangle, CheckCircle2, Eye, Edit3 } from 'lucide-react';
import { useAppStore } from '../store/appStore';

export default function ProductsPage() {
  const {
    products,
    stats,
    loading,
    search,
    filterReview,
    page,
    totalPages,
    setSearch,
    setFilterReview,
    setPage,
    fetchProducts,
    setSelectedProduct,
    setEditProduct
  } = useAppStore();

  useEffect(() => {
    fetchProducts();
  }, [page, filterReview, search]);

  return (
    <div className="space-y-6">
      {/* Header & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">252-Column Enriched Catalog</h2>
          <p className="text-xs text-slate-400">Search, filter, and inspect fully enriched product catalog records</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search Part #, Brand, Manuf..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setFilterReview(null)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition ${
                filterReview === null
                  ? 'bg-slate-800 text-white border-slate-700 font-semibold'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              All ({stats.total_records})
            </button>
            <button
              onClick={() => setFilterReview(false)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition ${
                filterReview === false
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-800 font-semibold'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              Validated ({stats.high_confidence_count})
            </button>
            <button
              onClick={() => setFilterReview(true)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition ${
                filterReview === true
                  ? 'bg-amber-950 text-amber-300 border-amber-800 font-semibold'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              Needs Review ({stats.needs_review_count})
            </button>
          </div>
        </div>
      </div>

      {/* Catalog Table */}
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900 border-b border-slate-800 uppercase text-[10px] text-slate-400 font-semibold tracking-wider">
              <tr>
                <th className="p-4">Confidence</th>
                <th className="p-4">Mfg Part #</th>
                <th className="p-4">Resolved Brand</th>
                <th className="p-4">Manufacturer</th>
                <th className="p-4">Classpath</th>
                <th className="p-4">UNSPSC</th>
                <th className="p-4">Short Description</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {loading ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-500">
                    Loading product catalog...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-500">
                    No product records found matching your filters.
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p._id} className="hover:bg-slate-800/40 transition">
                    <td className="p-4">
                      {p._needs_review ? (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          <AlertTriangle className="w-3 h-3" />
                          <span>{(p._confidence * 100).toFixed(0)}% Review</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{(p._confidence * 100).toFixed(0)}% Valid</span>
                        </span>
                      )}
                    </td>
                    <td className="p-4 font-mono font-bold text-white">{p.Mfg_Part_Num}</td>
                    <td className="p-4 font-semibold text-blue-400">{p.BRAND_NAME}</td>
                    <td className="p-4 text-slate-300">{p.MANUFACTURER_NAME}</td>
                    <td className="p-4 text-slate-400 max-w-xs truncate">{p.Classpath}</td>
                    <td className="p-4 font-mono text-emerald-400">{p.UNSPSC}</td>
                    <td className="p-4 text-slate-300 max-w-xs truncate">{p.SHORT_DESC}</td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => { setSelectedProduct(p); setEditProduct(null); }}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition"
                        title="Inspect 252 Columns"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => { setSelectedProduct(p); setEditProduct({ ...p }); }}
                        className="p-1.5 bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 rounded-lg transition border border-blue-500/30"
                        title="Human Edit & Approve"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 bg-slate-900/80 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Showing Page {page} of {totalPages}</span>
          <div className="flex space-x-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="px-3 py-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 rounded-md border border-slate-700"
            >
              Previous
            </button>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="px-3 py-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 rounded-md border border-slate-700"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
