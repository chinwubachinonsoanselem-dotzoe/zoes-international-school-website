import React, { useState } from 'react';
import { CheckCircle2, ClipboardEdit, Download, Info } from 'lucide-react';
import { calculateGrade } from '../../data/demoData';
import type { SiteContentConfig, StudentRecord } from '../../types/school';

interface TeacherDashboardProps {
  students: StudentRecord[];
  siteConfig: SiteContentConfig;
  onUpdateScore: (
    studentId: string,
    subjectCode: string,
    caScore: number,
    examScore: number,
    teacherRemark: string
  ) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  students,
  siteConfig,
  onUpdateScore,
}) => {
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id ?? '');
  const [saveFeedback, setSaveFeedback] = useState('');

  const selectedStudent =
    students.find((s) => s.id === selectedStudentId) ?? students[0];

  const handleScoreChange = (
    subjectCode: string,
    field: 'caScore' | 'examScore' | 'teacherRemark',
    rawValue: string
  ) => {
    if (!selectedStudent) return;
    const current = selectedStudent.scores.find((sc) => sc.subjectCode === subjectCode);
    if (!current) return;

    let nextCa = current.caScore;
    let nextExam = current.examScore;
    let nextRemark = current.teacherRemark;

    if (field === 'caScore') {
      const parsed = Math.max(0, Math.min(40, Number(rawValue) || 0));
      nextCa = parsed;
    } else if (field === 'examScore') {
      const parsed = Math.max(0, Math.min(60, Number(rawValue) || 0));
      nextExam = parsed;
    } else {
      nextRemark = rawValue;
    }

    onUpdateScore(selectedStudent.id, subjectCode, nextCa, nextExam, nextRemark);
    setSaveFeedback('');
  };

  const handlePreviewSave = () => {
    setSaveFeedback(
      `Preview saved for ${selectedStudent?.fullName}. Switch to Results Portal to inspect the updated 40/60 report card.`
    );
  };

  const handleExportCsv = () => {
    if (!selectedStudent) return;
    const header = 'AdmissionNo,StudentName,Subject,CA(40),Exam(60),Total(100),Grade\n';
    const rows = selectedStudent.scores
      .map((s) => {
        const total = s.caScore + s.examScore;
        const { grade } = calculateGrade(total);
        return `"${selectedStudent.admissionNo}","${selectedStudent.fullName}","${s.subjectName}",${s.caScore},${s.examScore},${total},${grade}`;
      })
      .join('\n');

    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${selectedStudent.admissionNo.replace(/\//g, '_')}_marks_preview.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Teacher Header Card */}
      <section className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
              <ClipboardEdit className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gold-600">
                Teacher Marks Entry Workspace (Demo Preview)
              </p>
              <h2 className="font-display text-xl font-bold text-navy-950">
                Mr. Emeka Nwosu · Form & Subject Master
              </h2>
              <p className="text-xs text-slate-600">
                {siteConfig.currentTerm} · {siteConfig.currentSession} · Grading Policy: CA (Max 40) +
                Exam (Max 60) = 100
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExportCsv}
              className="min-h-[42px] px-4 py-2 bg-slate-100 hover:bg-slate-200 text-navy-900 text-xs sm:text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              Download Marks CSV
            </button>
            <button
              type="button"
              onClick={handlePreviewSave}
              className="min-h-[42px] px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
            >
              Save Marks (Local Preview)
            </button>
          </div>
        </div>

        {/* Student Selector Tabs */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">Select Demo Student:</span>
          {students.map((stu) => (
            <button
              key={stu.id}
              type="button"
              onClick={() => {
                setSelectedStudentId(stu.id);
                setSaveFeedback('');
              }}
              className={`min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                selectedStudent?.id === stu.id
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {stu.fullName.replace(' (Demo)', '')} ({stu.className})
            </button>
          ))}
        </div>

        {saveFeedback && (
          <div className="mt-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{saveFeedback}</span>
          </div>
        )}
      </section>

      {/* Score Entry Table */}
      {selectedStudent && (
        <section className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="font-display text-lg font-bold text-navy-950">
                Score Sheet: {selectedStudent.fullName}
              </h3>
              <p className="text-xs text-slate-500">
                Class: {selectedStudent.className} · Admission No:{' '}
                <span className="font-mono">{selectedStudent.admissionNo}</span>
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-600">
              <Info className="w-4 h-4 text-gold-600 shrink-0" />
              <span>CA is capped at 40; Exam is capped at 60.</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-100 text-navy-950 border-b border-slate-200">
                  <th className="py-3 px-3 font-semibold">Subject</th>
                  <th className="py-3 px-3 font-semibold text-right w-28">CA (0–40)</th>
                  <th className="py-3 px-3 font-semibold text-right w-28">Exam (0–60)</th>
                  <th className="py-3 px-3 font-semibold text-right w-24">Total</th>
                  <th className="py-3 px-3 font-semibold text-center w-20">Grade</th>
                  <th className="py-3 px-3 font-semibold min-w-[200px]">Teacher Remark</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {selectedStudent.scores.map((sc) => {
                  const total = sc.caScore + sc.examScore;
                  const { grade } = calculateGrade(total);
                  return (
                    <tr key={sc.subjectCode} className="hover:bg-slate-50">
                      <td className="py-3 px-3 font-medium text-navy-950">{sc.subjectName}</td>
                      <td className="py-2.5 px-3 text-right">
                        <input
                          type="number"
                          min={0}
                          max={40}
                          value={sc.caScore}
                          onChange={(e) =>
                            handleScoreChange(sc.subjectCode, 'caScore', e.target.value)
                          }
                          aria-label={`${sc.subjectName} CA score`}
                          className="w-20 min-h-[40px] px-2.5 py-1 text-right font-mono tabular-nums bg-white border border-slate-300 rounded-md focus:outline-2 focus:outline-navy-900"
                        />
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <input
                          type="number"
                          min={0}
                          max={60}
                          value={sc.examScore}
                          onChange={(e) =>
                            handleScoreChange(sc.subjectCode, 'examScore', e.target.value)
                          }
                          aria-label={`${sc.subjectName} Exam score`}
                          className="w-20 min-h-[40px] px-2.5 py-1 text-right font-mono tabular-nums bg-white border border-slate-300 rounded-md focus:outline-2 focus:outline-navy-900"
                        />
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold tabular-nums text-navy-900">
                        {total}
                      </td>
                      <td className="py-3 px-3 text-center font-mono font-semibold text-navy-900">
                        {grade}
                      </td>
                      <td className="py-2.5 px-3">
                        <input
                          type="text"
                          value={sc.teacherRemark}
                          onChange={(e) =>
                            handleScoreChange(sc.subjectCode, 'teacherRemark', e.target.value)
                          }
                          aria-label={`${sc.subjectName} Teacher remark`}
                          className="w-full min-h-[40px] px-2.5 py-1 text-sm bg-white border border-slate-300 rounded-md focus:outline-2 focus:outline-navy-900"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
