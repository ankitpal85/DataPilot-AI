import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, CheckCircle2 } from 'lucide-react';
import { useAppStore } from '../store/appStore';

export default function UploadPage() {
  const { uploadFile, loading } = useAppStore();
  const navigate = useNavigate();

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        try {
          await uploadFile(acceptedFiles[0]);
          navigate('/products');
        } catch {
          // Handled in store
        }
      }
    },
    [uploadFile, navigate]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'text/csv': ['.csv'] },
    multiple: false
  });

  return (
    <div className="max-w-2xl mx-auto space-y-8 pt-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-white">Upload Catalog Dataset</h2>
        <p className="text-xs text-slate-400">
          Upload raw product CSV files to run through the 8-Agent Enrichment Pipeline into 252 delivery columns.
        </p>
      </div>

      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition flex flex-col items-center justify-center space-y-4 ${
          isDragActive
            ? 'border-blue-500 bg-blue-500/10'
            : 'border-slate-800 hover:border-slate-700 bg-slate-900/40 hover:bg-slate-900/60'
        }`}
      >
        <input {...getInputProps()} />

        <div className="p-4 bg-blue-600/10 rounded-2xl border border-blue-500/20 text-blue-400">
          <UploadCloud className="w-10 h-10 animate-bounce" />
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-200">
            {isDragActive ? 'Drop the CSV file here...' : 'Drag & drop raw product CSV here'}
          </p>
          <p className="text-xs text-slate-500 mt-1">Supports .csv files up to 50MB</p>
        </div>

        <button className="px-5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-lg shadow-blue-600/20 transition">
          {loading ? 'Processing Pipeline...' : 'Browse CSV File'}
        </button>
      </div>

      {/* Verification Rules Card */}
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3 text-xs">
        <h4 className="font-semibold text-slate-300 flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Automatic Pipeline Ingestion Rules</span>
        </h4>
        <ul className="space-y-1.5 text-slate-400 text-[11px] list-disc list-inside">
          <li>Validates CSV headers (`Mfg_Part_Num`, `Part_Desc`, `Part_Manuf`, `E1_Brand`).</li>
          <li>Auto-cleans distributor suffixes and standardizes manufacturer branding.</li>
          <li>Assigns taxonomy classification, UNSPSC codes, and 50 attribute triplets.</li>
          <li>Calculates confidence score and routes items &lt;85% to Human Review Queue.</li>
        </ul>
      </div>
    </div>
  );
}
