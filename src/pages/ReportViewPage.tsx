import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Download, Printer, AlertCircle } from 'lucide-react';
import { downloadAuditReportPdf, type PdfReportLine } from '../utils/pdfExport.ts';

interface ReportRecord {
  referenceCode: string;
  toolType: string;
  mode: string;
  targetUrl: string | null;
  businessName: string | null;
  score: number | null;
  scoreLabel: string | null;
  findingsPayload: Record<string, unknown>;
  limitations: string[];
  createdAt: string;
}

interface ReportViewPageProps {
  referenceCode: string;
  navigate: (to: string) => void;
}

const MODE_LABELS: Record<string, string> = {
  live_audit: 'Live Preliminary Technical Audit',
  manual_checklist: 'Guided / Manual Checklist Audit',
  interactive_demo: 'Interactive Scenario Calculator',
};

export function ReportViewPage({ referenceCode, navigate }: ReportViewPageProps) {
  const [report, setReport] = useState<ReportRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    fetch(`/api/reports/${encodeURIComponent(referenceCode)}`)
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data?.error || 'Report not found.');
        return data.report as ReportRecord;
      })
      .then((rec) => {
        if (active) setReport(rec);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load report.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [referenceCode]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-20 text-sm text-[#5A575E]">
        Loading preliminary report…
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="max-w-2xl mx-auto px-5 sm:px-8 py-20 space-y-4">
        <div className="flex items-start gap-2.5 p-4 bg-[#F5EBF0] border border-[#681F43]/30 text-[#681F43] rounded-sm text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{error || 'Report could not be found.'}</span>
        </div>
        <button
          type="button"
          onClick={() => navigate('/growth-lab')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#681F43]"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Growth Lab
        </button>
      </div>
    );
  }

  const findingsRaw =
    (report.findingsPayload['findings'] as Array<Record<string, unknown>> | undefined) ??
    (report.findingsPayload['items'] as Array<Record<string, unknown>> | undefined) ??
    [];

  const pdfLines: PdfReportLine[] = findingsRaw.map((item) => ({
    label: String(item['label'] ?? 'Check'),
    status: String(item['status'] ?? 'info'),
    detail: String(item['observed'] ?? item['detail'] ?? ''),
    recommendation: item['recommendation'] ? String(item['recommendation']) : undefined,
  }));

  const handleDownloadPdf = async () => {
    if (exportingPdf) return;
    setExportingPdf(true);
    setPdfError(null);
    try {
      await downloadAuditReportPdf({
        title: `GI DIGITAL Report — ${report.toolType.replace(/_/g, ' ').toUpperCase()}`,
        referenceCode: report.referenceCode,
        target: report.targetUrl || report.businessName,
        modeLabel: MODE_LABELS[report.mode] || report.mode,
        generatedAt: report.createdAt,
        summaryLine:
          report.scoreLabel ||
          (report.score !== null ? `Checklist score: ${report.score}/100` : 'Preliminary report snapshot'),
        lines:
          pdfLines.length > 0
            ? pdfLines
            : [
                {
                  label: 'Snapshot Data',
                  status: 'info',
                  detail: JSON.stringify(report.findingsPayload).slice(0, 600),
                },
              ],
        limitations: report.limitations ?? [],
      });
    } catch {
      setPdfError('Could not generate the PDF right now. Please try Print instead.');
    } finally {
      setExportingPdf(false);
    }
  };

  const handleCopyShareLink = async () => {
    setPdfError(null);
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      setPdfError('Could not copy automatically — copy the URL from your browser address bar.');
    }
  };

  const suggestedService =
    report.toolType === 'gmb_audit'
      ? 'Local SEO & GMB'
      : report.toolType === 'social_audit'
        ? 'Social Media'
        : report.toolType === 'landing_checklist'
          ? 'Lead Gen & CRO'
          : 'SEO Services';

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 no-print">
        <button
          type="button"
          onClick={() => navigate('/growth-lab')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#681F43]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Growth Lab
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => void handleCopyShareLink()}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium border border-[#D8CCB8] bg-white hover:bg-[#F3EBDD] rounded-sm"
          >
            {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copiedLink ? 'Link Copied' : 'Copy Link'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium border border-[#D8CCB8] bg-white hover:bg-[#F3EBDD] rounded-sm"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
          <button
            type="button"
            disabled={exportingPdf}
            onClick={() => void handleDownloadPdf()}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#FAF6F0] bg-[#681F43] hover:bg-[#43162F] disabled:opacity-60 rounded-sm"
          >
            <Download className="w-4 h-4" />
            {exportingPdf ? 'Preparing PDF…' : 'Download PDF'}
          </button>
        </div>
      </div>

      {pdfError && (
        <div role="alert" className="p-3 text-sm text-[#681F43] bg-[#F5EBF0] rounded-sm no-print">
          {pdfError}
        </div>
      )}

      <div className="bg-white border border-[#E4DAC9] rounded-sm overflow-hidden">
        <div className="bg-[#681F43] text-[#FAF6F0] p-8 space-y-2">
          <div className="text-xs text-[#C79A62] font-semibold tracking-wider">
            {MODE_LABELS[report.mode] || report.mode} · Ref {report.referenceCode}
          </div>
          <h1 className="font-display text-3xl font-semibold">
            Preliminary Growth Report
          </h1>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#EBDCE3]">
            <span>Generated {new Date(report.createdAt).toLocaleString()}</span>
            {report.targetUrl && <span>· {report.targetUrl}</span>}
            {!report.targetUrl && report.businessName && <span>· {report.businessName}</span>}
          </div>
        </div>

        <div className="p-8 space-y-8">
          {(report.score !== null || report.scoreLabel) && (
            <div className="p-5 bg-[#FAF6F0] border border-[#E4DAC9] rounded-sm flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-[#9F7541]">Summary</div>
                <div className="text-sm font-semibold text-[#242326] mt-0.5">
                  {report.scoreLabel}
                </div>
              </div>
              {report.score !== null && (
                <div className="font-mono-tabular text-3xl font-semibold text-[#681F43]">
                  {report.score}/100
                </div>
              )}
            </div>
          )}

          {pdfLines.length > 0 && (() => {
            const counts = pdfLines.reduce(
              (acc, item) => {
                const s = item.status.toLowerCase();
                if (s === 'pass' || s === 'ok' || s === 'present' || s === 'good') acc.pass += 1;
                else if (s === 'warn' || s === 'warning' || s === 'partial' || s === 'needs_attention')
                  acc.warn += 1;
                else if (s === 'fail' || s === 'missing' || s === 'issue' || s === 'error')
                  acc.fail += 1;
                else acc.info += 1;
                return acc;
              },
              { pass: 0, warn: 0, fail: 0, info: 0 },
            );
            const total = pdfLines.length;
            return (
              <div className="space-y-6">
                <div className="p-5 bg-[#FAF6F0]/70 border border-[#E4DAC9] rounded-sm space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-xs font-semibold tracking-wider text-[#681F43]">
                      Findings Breakdown ({total} Actual Checks)
                    </h2>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono-tabular text-[#5A575E]">
                      <span>Pass: {counts.pass}</span>
                      <span>Review: {counts.warn}</span>
                      <span>Missing/Issue: {counts.fail}</span>
                      {counts.info > 0 && <span>Info: {counts.info}</span>}
                    </div>
                  </div>
                  <div className="h-3 w-full bg-[#E4DAC9] rounded-full overflow-hidden flex">
                    {counts.pass > 0 && (
                      <div
                        className="h-full bg-[#681F43]"
                        style={{ width: `${(counts.pass / total) * 100}%` }}
                        title={`Pass: ${counts.pass}`}
                      />
                    )}
                    {counts.warn > 0 && (
                      <div
                        className="h-full bg-[#C79A62]"
                        style={{ width: `${(counts.warn / total) * 100}%` }}
                        title={`Review: ${counts.warn}`}
                      />
                    )}
                    {counts.fail > 0 && (
                      <div
                        className="h-full bg-[#242326]"
                        style={{ width: `${(counts.fail / total) * 100}%` }}
                        title={`Missing/Issue: ${counts.fail}`}
                      />
                    )}
                    {counts.info > 0 && (
                      <div
                        className="h-full bg-[#9F9689]"
                        style={{ width: `${(counts.info / total) * 100}%` }}
                        title={`Info: ${counts.info}`}
                      />
                    )}
                  </div>
                </div>

                <div className="divide-y divide-[#E4DAC9]">
                  {pdfLines.map((line, i) => {
                    const s = line.status.toLowerCase();
                    const statusStyle =
                      s === 'pass' || s === 'ok' || s === 'present' || s === 'good'
                        ? 'text-[#681F43]'
                        : s === 'warn' || s === 'warning' || s === 'partial' || s === 'needs_attention'
                          ? 'text-[#9F7541]'
                          : 'text-[#242326]';
                    return (
                      <div key={`${line.label}-${i}`} className="py-4 space-y-1">
                        <div className="flex items-center justify-between gap-4">
                          <h2 className="text-sm font-semibold text-[#242326]">{line.label}</h2>
                          <span className={`text-xs font-mono-tabular font-semibold ${statusStyle}`}>
                            {line.status.replace(/_/g, ' ')}
                          </span>
                        </div>
                        <p className="text-sm text-[#242326]">{line.detail}</p>
                        {line.recommendation && (
                          <p className="text-xs text-[#5A575E]">Next action: {line.recommendation}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {report.limitations?.length > 0 && (
            <div className="pt-6 border-t border-[#E4DAC9] space-y-2">
              <h2 className="text-sm font-semibold text-[#681F43]">
                Scope, Limitations &amp; Unverified Items
              </h2>
              <ul className="space-y-1.5 text-xs text-[#5A575E] list-disc pl-5">
                {report.limitations.map((lim) => (
                  <li key={lim}>{lim}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-6 border-t border-[#E4DAC9] flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
            <p className="text-sm text-[#242326] font-medium">
              Want a GI DIGITAL strategist to turn these findings into a prioritized action plan?
            </p>
            <button
              type="button"
              onClick={() => {
                const params = new URLSearchParams({
                  service: suggestedService,
                  ref: report.referenceCode,
                });
                if (report.targetUrl) params.set('url', report.targetUrl);
                navigate(`/contact?${params.toString()}`);
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FAF6F0] bg-[#681F43] hover:bg-[#43162F] rounded-sm whitespace-nowrap"
            >
              Request Detailed Expert Review
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
