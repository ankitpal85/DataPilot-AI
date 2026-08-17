import { useState } from 'react';
import { Sliders, X, Check, ExternalLink } from 'lucide-react';
import { useAppStore } from '../store/appStore';

export default function ProductInspectorModal() {
  const { selectedProduct, editProduct, setSelectedProduct, setEditProduct, saveEdit } = useAppStore();
  const [activeModalTab, setActiveModalTab] = useState<'overview' | 'descriptions' | 'attributes' | 'features' | 'assets'>('overview');

  if (!selectedProduct) return null;

  const handleClose = () => {
    setSelectedProduct(null);
    setEditProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400 border border-blue-500/20">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center space-x-2">
                <span>{selectedProduct.Mfg_Part_Num}</span>
                <span className="text-xs font-medium text-slate-400">({selectedProduct.MANUFACTURER_NAME})</span>
              </h2>
              <p className="text-xs text-slate-400">252-Column Complete Product Intelligence Inspector</p>
            </div>
          </div>
          <button onClick={handleClose} className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-slate-800 px-5 bg-slate-900/50 text-xs font-medium space-x-4">
          {(['overview', 'descriptions', 'attributes', 'features', 'assets'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveModalTab(tab)}
              className={`py-3 capitalize border-b-2 transition ${
                activeModalTab === tab
                  ? 'border-blue-500 text-blue-400 font-semibold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {activeModalTab === 'overview' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <h4 className="font-semibold text-slate-400 uppercase text-[10px]">Raw Input Record</h4>
                  <p><span className="text-slate-500">Mfg Part #:</span> <span className="text-slate-200 font-mono">{selectedProduct.Mfg_Part_Num}</span></p>
                  <p><span className="text-slate-500">Raw Desc:</span> <span className="text-slate-200">{selectedProduct.Part_Desc}</span></p>
                  <p><span className="text-slate-500">Raw Manuf:</span> <span className="text-slate-200">{selectedProduct.Part_Manuf}</span></p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <h4 className="font-semibold text-blue-400 uppercase text-[10px]">Enriched Intelligence</h4>
                  <div>
                    <label className="text-slate-500 block mb-1">Manufacturer Name</label>
                    {editProduct ? (
                      <input
                        type="text"
                        value={editProduct.MANUFACTURER_NAME || ''}
                        onChange={(e) => setEditProduct({ ...editProduct, MANUFACTURER_NAME: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-100"
                      />
                    ) : (
                      <p className="text-slate-200 font-semibold">{selectedProduct.MANUFACTURER_NAME}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-slate-500 block mb-1">Brand Name</label>
                    {editProduct ? (
                      <input
                        type="text"
                        value={editProduct.BRAND_NAME || ''}
                        onChange={(e) => setEditProduct({ ...editProduct, BRAND_NAME: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-100"
                      />
                    ) : (
                      <p className="text-blue-400 font-semibold">{selectedProduct.BRAND_NAME}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <h4 className="font-semibold text-slate-400 uppercase text-[10px]">Classpath &amp; Classification</h4>
                {editProduct ? (
                  <input
                    type="text"
                    value={editProduct.Classpath || ''}
                    onChange={(e) => setEditProduct({ ...editProduct, Classpath: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-100"
                  />
                ) : (
                  <p className="text-slate-200">{selectedProduct.Classpath}</p>
                )}
                <div className="flex space-x-4 pt-2 text-[11px]">
                  <span>UNSPSC: <strong className="text-emerald-400">{selectedProduct.UNSPSC}</strong></span>
                  <span>UPC: <strong className="text-slate-300">{selectedProduct.UPC}</strong></span>
                  <span>GTIN: <strong className="text-slate-300">{selectedProduct.GTIN}</strong></span>
                </div>
              </div>
            </div>
          )}

          {activeModalTab === 'descriptions' && (
            <div className="space-y-4">
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                <h4 className="font-semibold text-blue-400 mb-1">Mobile Description</h4>
                <p className="text-slate-300">{selectedProduct.MOBILE_DESC}</p>
              </div>
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                <h4 className="font-semibold text-blue-400 mb-1">Invoice Description</h4>
                <p className="text-slate-300 font-mono">{selectedProduct.INVOICE_DESC}</p>
              </div>
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                <h4 className="font-semibold text-blue-400 mb-1">Short Description</h4>
                {editProduct ? (
                  <textarea
                    value={editProduct.SHORT_DESC || ''}
                    onChange={(e) => setEditProduct({ ...editProduct, SHORT_DESC: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-100 h-16"
                  />
                ) : (
                  <p className="text-slate-300">{selectedProduct.SHORT_DESC}</p>
                )}
              </div>
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                <h4 className="font-semibold text-blue-400 mb-1">Long Description 1</h4>
                {editProduct ? (
                  <textarea
                    value={editProduct.LONG_DESC1 || ''}
                    onChange={(e) => setEditProduct({ ...editProduct, LONG_DESC1: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-100 h-24"
                  />
                ) : (
                  <p className="text-slate-300">{selectedProduct.LONG_DESC1}</p>
                )}
              </div>
            </div>
          )}

          {activeModalTab === 'attributes' && (
            <div className="grid grid-cols-2 gap-3">
              {Array.from({ length: 50 }, (_, i) => i + 1).map((idx) => {
                const lblKey = `ATTRIBUTE_LABEL ${idx}`;
                const valKey = `ATTRIBUTE_VALUE ${idx}`;
                const uomKey = `ATTRIBUTE_UOM ${idx}`;

                const lbl = (editProduct ? editProduct[lblKey] : selectedProduct[lblKey]) || '';
                const val = (editProduct ? editProduct[valKey] : selectedProduct[valKey]) || '';
                const uom = (editProduct ? editProduct[uomKey] : selectedProduct[uomKey]) || '';

                if (!lbl && !editProduct) return null;
                return (
                  <div key={idx} className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                    {editProduct ? (
                      <div className="flex items-center space-x-1">
                        <input
                          type="text"
                          placeholder="Label"
                          value={lbl}
                          onChange={(e) => setEditProduct({ ...editProduct, [lblKey]: e.target.value })}
                          className="w-1/3 bg-slate-900 border border-slate-700 text-slate-300 px-1.5 py-0.5 rounded text-[11px]"
                        />
                        <input
                          type="text"
                          placeholder="Value"
                          value={val}
                          onChange={(e) => setEditProduct({ ...editProduct, [valKey]: e.target.value })}
                          className="w-1/3 bg-slate-900 border border-slate-700 text-slate-100 px-1.5 py-0.5 rounded text-[11px]"
                        />
                        <input
                          type="text"
                          placeholder="UOM"
                          value={uom}
                          onChange={(e) => setEditProduct({ ...editProduct, [uomKey]: e.target.value })}
                          className="w-1/3 bg-slate-900 border border-slate-700 text-emerald-400 px-1.5 py-0.5 rounded text-[11px]"
                        />
                      </div>
                    ) : (
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400 font-medium">{lbl}:</span>
                        <span className="text-slate-100 font-semibold">
                          {val} {uom && <span className="text-emerald-400 font-normal">{uom}</span>}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {activeModalTab === 'features' && (
            <ul className="space-y-2">
              {Array.from({ length: 20 }, (_, i) => i + 1).map((idx) => {
                const feat = selectedProduct[`ITEM_FEATURES_${idx}`];
                if (!feat) return null;
                return (
                  <li key={idx} className="flex items-start space-x-2 text-slate-300 bg-slate-950 p-2 rounded-lg border border-slate-800">
                    <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                    <span>{feat}</span>
                  </li>
                );
              })}
            </ul>
          )}

          {activeModalTab === 'assets' && (
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-slate-950 rounded-lg border border-slate-800">
                <ExternalLink className="w-4 h-4 text-blue-400" />
                <div>
                  <p className="font-semibold text-slate-200">Manufacturer Evidence URL</p>
                  <a href={selectedProduct["MFR URL"]} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">
                    {selectedProduct["MFR URL"]}
                  </a>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                  <p className="text-slate-500">Specification Sheet</p>
                  <p className="font-mono text-slate-300">{selectedProduct["Specification Sheet"]}</p>
                </div>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                  <p className="text-slate-500">Safety Data Sheet (SDS)</p>
                  <p className="font-mono text-slate-300">{selectedProduct["SDS"] || 'N/A'}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900 flex items-center justify-between">
          <span className="text-xs text-slate-500">252 Delivery Fields Verified</span>
          <div className="flex space-x-3">
            <button onClick={handleClose} className="px-4 py-2 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg">
              Close
            </button>
            {editProduct && (
              <button
                onClick={saveEdit}
                className="px-4 py-2 text-xs bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg shadow-lg shadow-emerald-600/20"
              >
                Save Changes &amp; Approve Product
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
