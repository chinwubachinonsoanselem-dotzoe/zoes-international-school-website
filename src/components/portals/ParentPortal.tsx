import React, { useState } from 'react';
import { Bell, CreditCard, FileText, Lock, UserCheck } from 'lucide-react';
import { calculateGrade, formatNaira } from '../../data/demoData';
import type {
  FeeInvoice,
  PortalRole,
  SchoolAnnouncement,
  SiteContentConfig,
  StudentRecord,
} from '../../types/school';

interface ParentPortalProps {
  students: StudentRecord[];
  invoices: FeeInvoice[];
  announcements: SchoolAnnouncement[];
  siteConfig: SiteContentConfig;
  onSwitchToResults: (role: PortalRole) => void;
}

export const ParentPortal: React.FC<ParentPortalProps> = ({
  students,
  invoices,
  announcements,
  siteConfig,
  onSwitchToResults,
}) => {
  // Demo parent account links two sample children (ZIS/DEMO/001 and ZIS/DEMO/002)
  const linkedChildren = students.slice(0, 2);
  const [selectedChildId, setSelectedChildId] = useState(linkedChildren[0]?.id ?? '');
  const [paymentNoticeOpen, setPaymentNoticeOpen] = useState(false);

  const selectedChild =
    linkedChildren.find((c) => c.id === selectedChildId) ?? linkedChildren[0];

  const childInvoices = invoices.filter(
    (inv) => inv.studentAdmissionNo === selectedChild?.admissionNo
  );

  const childAverage =
    selectedChild && selectedChild.scores.length > 0
      ? (
          selectedChild.scores.reduce((acc, s) => acc + s.caScore + s.examScore, 0) /
          selectedChild.scores.length
        ).toFixed(1)
      : '0.0';

  return (
    <div className="space-y-6">
      {/* Parent Profile & Ward Switcher */}
      <section className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gold-600">
                Parent / Guardian Account (Demo Preview)
              </p>
              <h2 className="font-display text-xl font-bold text-navy-950">
                Chief & Mrs. Chukwuma Okafor
              </h2>
              <p className="text-xs text-slate-600">
                Linked Children: {linkedChildren.length} · {siteConfig.currentTerm},{' '}
                {siteConfig.currentSession}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {linkedChildren.map((child) => (
              <button
                key={child.id}
                type="button"
                onClick={() => setSelectedChildId(child.id)}
                className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                  selectedChild?.id === child.id
                    ? 'bg-navy-900 text-white border-navy-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {child.fullName.replace(' (Demo)', '')} · {child.className}
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedChild && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Academic Results Summary & Fee Invoices */}
          <div className="lg:col-span-8 space-y-6">
            {/* Academic Overview */}
            <section className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200">
                <div>
                  <h3 className="font-display text-lg font-bold text-navy-950">
                    Academic Performance · {selectedChild.className}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Admission No: <span className="font-mono">{selectedChild.admissionNo}</span> ·
                    Average: <strong className="font-mono text-navy-900">{childAverage}%</strong>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSwitchToResults('results')}
                  className="text-xs font-semibold text-navy-900 hover:text-gold-600 underline underline-offset-4 whitespace-nowrap"
                >
                  Open Printable Report Card
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-2.5 pr-4 font-semibold">Subject</th>
                      <th className="py-2.5 px-3 font-semibold text-right">CA (40)</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Exam (60)</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Total</th>
                      <th className="py-2.5 pl-3 font-semibold text-center">Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {selectedChild.scores.map((sc) => {
                      const total = sc.caScore + sc.examScore;
                      const { grade } = calculateGrade(total);
                      return (
                        <tr key={sc.subjectCode}>
                          <td className="py-2.5 pr-4 font-medium text-navy-950">
                            {sc.subjectName}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-600">
                            {sc.caScore}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-600">
                            {sc.examScore}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold tabular-nums text-navy-900">
                            {total}
                          </td>
                          <td className="py-2.5 pl-3 text-center font-mono font-semibold text-navy-900">
                            {grade}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Fee Invoices & Balance */}
            <section className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-gold-600" />
                  <h3 className="font-display text-lg font-bold text-navy-950">
                    Termly Fee Invoices (Demo)
                  </h3>
                </div>
                <span className="text-xs text-slate-500">Bursary Ledger Preview</span>
              </div>

              {childInvoices.length === 0 ? (
                <p className="text-sm text-slate-600">No demonstration invoice found for this ward.</p>
              ) : (
                <div className="space-y-4">
                  {childInvoices.map((inv) => {
                    const balance = inv.totalNaira - inv.amountPaidNaira;
                    return (
                      <div
                        key={inv.invoiceId}
                        className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="font-mono text-xs font-semibold text-navy-900">
                              {inv.invoiceId}
                            </p>
                            <p className="text-sm font-bold text-navy-950">
                              {inv.term} · {inv.session}
                            </p>
                          </div>
                          <div className="text-right">
                            <span
                              className={`text-xs font-semibold ${
                                inv.status === 'Paid'
                                  ? 'text-emerald-700'
                                  : inv.status === 'Partly Paid'
                                  ? 'text-amber-700'
                                  : 'text-red-700'
                              }`}
                            >
                              Status: {inv.status}
                            </span>
                            <p className="text-xs text-slate-500">Due: {inv.dueDate}</p>
                          </div>
                        </div>

                        <div className="divide-y divide-slate-200 text-sm">
                          {inv.items.map((item) => (
                            <div
                              key={item.label}
                              className="py-2 flex items-center justify-between gap-4"
                            >
                              <span className="text-slate-700">{item.label}</span>
                              <span className="font-mono tabular-nums text-navy-950 font-medium">
                                {formatNaira(item.amountNaira)}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-3 border-t border-slate-300 flex flex-wrap items-center justify-between gap-4">
                          <div className="text-sm space-y-0.5">
                            <p>
                              Total Bill:{' '}
                              <strong className="font-mono tabular-nums">
                                {formatNaira(inv.totalNaira)}
                              </strong>{' '}
                              · Paid:{' '}
                              <strong className="font-mono tabular-nums text-emerald-700">
                                {formatNaira(inv.amountPaidNaira)}
                              </strong>
                            </p>
                            <p className="text-xs text-slate-600">
                              Outstanding Balance:{' '}
                              <strong className="font-mono tabular-nums text-navy-950">
                                {formatNaira(balance)}
                              </strong>
                            </p>
                          </div>

                          {balance > 0 && (
                            <button
                              type="button"
                              onClick={() => setPaymentNoticeOpen((prev) => !prev)}
                              className="min-h-[42px] px-4 py-2 bg-gold-400 hover:bg-gold-300 text-navy-950 text-xs sm:text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                            >
                              <CreditCard className="w-4 h-4" />
                              Online Payment (Stage 2)
                            </button>
                          )}
                        </div>

                        {paymentNoticeOpen && balance > 0 && (
                          <div className="p-3 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 flex items-start gap-2">
                            <Lock className="w-4 h-4 text-navy-900 shrink-0 mt-0.5" />
                            <p>
                              Online fee payment (Paystack / Flutterwave) is intentionally disabled
                              in Stage 1 preview. No real card or bank transaction is processed yet.
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          {/* Right Column: School Announcements */}
          <aside className="lg:col-span-4 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 h-fit">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200">
              <h3 className="font-display text-lg font-bold text-navy-950">
                School Announcements
              </h3>
              <Bell className="w-4 h-4 text-gold-600" />
            </div>
            <div className="space-y-4">
              {announcements.map((ann) => (
                <div key={ann.id} className="pb-4 border-b border-slate-100 last:border-b-0 last:pb-0">
                  <p className="text-xs text-slate-500 mb-1">
                    {ann.date} · {ann.audience}
                  </p>
                  <h4 className="font-semibold text-sm text-navy-950 mb-1">{ann.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{ann.summary}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
