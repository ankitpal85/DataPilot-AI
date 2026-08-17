import { useEffect } from 'react';
import { FileText } from 'lucide-react';
import { useAppStore } from '../store/appStore';

export default function MetricsPage() {
  const { evaluationReport, fetchEvaluationReport } = useAppStore();

  useEffect(() => {
    fetchEvaluationReport();
  }, []);

  if (!evaluationReport) {
    return <div className="p-12 text-center text-slate-500">Loading UniHack Evaluation Report...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Summary Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-900/40 via-slate-900 to-slate-900 border border-blue-500/30 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <FileText className="w-5 h-5 text-blue-400" />
            <span>UniHack Quality &amp; Evaluation Report</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Report ID: <strong className="text-blue-300 font-mono">{evaluationReport.report_id}</strong> | Formatted according to Section 87 of Diagrams Spec
          </p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-extrabold text-emerald-400">{evaluationReport.summary.overall_quality_score}%</span>
          <p className="text-[10px] text-slate-400 uppercase tracking-wider">Overall Quality Score</p>
        </div>
      </div>

      {/* Coverage Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800">
          <span className="text-slate-400 text-xs">Manufacturer Resolution</span>
          <p className="text-xl font-bold text-white mt-1">{evaluationReport.field_coverage_metrics.manufacturer_resolution_rate}</p>
        </div>
        <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800">
          <span className="text-slate-400 text-xs">Brand Extraction Rate</span>
          <p className="text-xl font-bold text-blue-400 mt-1">{evaluationReport.field_coverage_metrics.brand_extraction_rate}</p>
        </div>
        <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800">
          <span className="text-slate-400 text-xs">UNSPSC Classification</span>
          <p className="text-xl font-bold text-emerald-400 mt-1">{evaluationReport.field_coverage_metrics.unspsc_classification_rate}</p>
        </div>
        <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800">
          <span className="text-slate-400 text-xs">50 Triplets Completeness</span>
          <p className="text-xl font-bold text-indigo-400 mt-1">{evaluationReport.field_coverage_metrics.attribute_triplets_completeness_rate}</p>
        </div>
      </div>

      {/* Multi-Agent Performance Table */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-3">
        <h4 className="text-sm font-semibold text-white">Multi-Agent Performance Breakdown</h4>
        <table className="w-full text-xs text-slate-300">
          <thead className="bg-slate-950 uppercase text-[10px] text-slate-500">
            <tr>
              <th className="p-3 text-left">Agent Name</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-right">Performance Metric</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {evaluationReport.agents_performance.map((agent, idx) => (
              <tr key={idx}>
                <td className="p-3 font-semibold text-slate-200">{agent.agent}</td>
                <td className="p-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {agent.status}
                  </span>
                </td>
                <td className="p-3 text-right font-mono text-blue-300">
                  {agent.accuracy || agent.evidence_links_found || agent.descriptions_generated || agent.conversions_applied || agent.compliance_checks || agent.flagged_rate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
