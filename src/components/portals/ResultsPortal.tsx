import React, { useState } from 'react';
import { Printer, Search, ShieldAlert } from 'lucide-react';
import { calculateGrade } from '../../data/demoData';
import type { SiteContentConfig, StudentRecord } from '../../types/school';
import { SchoolCrest } from '../ui/SchoolCrest';

interface ResultsPortalProps {
  students: StudentRecord[];
  siteConfig: SiteContentConfig;
}

export const ResultsPortal: React.FC<ResultsPortalProps> = ({ students, siteConfig }) => {
  const [admissionInput, setAdmissionInput] = useState('ZIS/DEMO/001');
  const [selectedSession, setSelectedSession] = useState(siteConfig.currentSession);
  const [selectedTerm, setSelectedTerm] = useState(siteConfig.currentTerm);
  const [lookupPin, setLookupPin] = useState('DEMO-PIN-2026');
  const [activeStudent, setActiveStudent] = useState<StudentRecord | null>(students[0] ?? null);
  const [notFoundMessage, setNotFoundMessage] = useState('');

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setNotFoundMessage('');
    const query = admissionInput.trim().toLowerCase();
    const match = students.find(
      (s) =>
        s.admissionNo.toLowerCase() === query ||
        s.fullName.toLowerCase().includes(query)
    );
    if (!match) {
      setActiveStudent(null);
      setNotFoundMessage(
        'No demonstration student matched that Admission ID. Try one of the quick sample IDs below.'
      );
      return;
    }
    setActiveStudent(match);
  };

  const quickSelectStudent = (student: StudentRecord) => {
    setAdmissionInput(student.admissionNo);
    setActiveStudent(student);
    setNotFoundMessage('');
  };

  const totalScoreSum = activeStudent
    ? activeStudent.scores.reduce((acc, s) => acc + s.caScore + s.examScore, 0)
    : 0;
  const maxPossibleSum = activeStudent ? activeStudent.scores.length * 100 : 100;
  const averagePercent =
    activeStudent && activeStudent.scores.length > 0
      ? (totalScoreSum / activeStudent.scores.length).toFixed(1)
      : '0.0';

  return (
    <div className="space-y-6">
      {/* Lookup Bar */}
      <section className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 no-print">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-navy-950">
              Student Terminal Results Checker (Demo Preview)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              View official CA (40 marks) + Examination (60 marks) terminal report cards.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500">
            Stage 2 will enforce private PIN/Auth verification
          </span>
        </div>

        <form onSubmit={handleLookup} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="lg:col-span-2">
            <label htmlFor="res-id" className="block text-xs font-semibold text-slate-700 mb-1">
              Admission Number
            </label>
            <input
              id="res-id"
              type="text"
              value={admissionInput}
              onChange={(e) => setAdmissionInput(e.target.value)}
              placeholder="e.g., ZIS/DEMO/001"
              className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm font-mono focus:bg-white focus:outline-2 focus:outline-navy-900"
            />
          </div>
          <div>
            <label htmlFor="res-term" className="block text-xs font-semibold text-slate-700 mb-1">
              Term
            </label>
            <select
              id="res-term"
              value={selectedTerm}
              onChange={(e) => setSelectedTerm(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm"
            >
              <option>First Term</option>
              <option>Second Term</option>
              <option>Third Term</option>
            </select>
          </div>
          <div>
            <label htmlFor="res-pin" className="block text-xs font-semibold text-slate-700 mb-1">
              Access PIN (Demo)
            </label>
            <input
              id="res-pin"
              type="text"
              value={lookupPin}
              onChange={(e) => setLookupPin(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm font-mono"
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full min-h-[44px] px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Search className="w-4 h-4 text-gold-400" />
              View Result
            </button>
          </div>
        </form>

        {/* Quick Demo Student Selector */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">Quick Demo Records:</span>
          {students.map((stu) => (
            <button
              key={stu.id}
              type="button"
              onClick={() => quickSelectStudent(stu)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                activeStudent?.id === stu.id
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {stu.admissionNo} · {stu.className}
            </button>
          ))}
        </div>

        {notFoundMessage && (
          <div className="mt-4 p-3 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-900 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
            <span>{notFoundMessage}</span>
          </div>
        )}
      </section>

      {/* Official Report Card Preview */}
      {activeStudent && (
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 print-container">
          {/* Report Card Masthead */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-navy-900">
            <div className="flex items-center gap-4">
              <SchoolCrest className="w-14 h-14 shrink-0" />
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-navy-950 uppercase tracking-tight">
                  {siteConfig.schoolName}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">{siteConfig.locationLine}</p>
                <p className="text-xs font-semibold text-gold-600 mt-0.5">
                  Motto: {siteConfig.motto} · Terminal Report Sheet (Demonstration Sample)
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="no-print min-h-[42px] px-4 py-2 bg-gold-400 hover:bg-gold-300 text-navy-950 font-semibold text-sm rounded-lg transition-colors inline-flex items-center gap-2 self-start sm:self-center whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              Print Report Card
            </button>
          </div>

          {/* Student Bio Metadata Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-5 border-b border-slate-200 text-sm">
            <div>
              <p className="text-xs text-slate-500">Student Name</p>
              <p className="font-semibold text-navy-950">{activeStudent.fullName}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Admission No.</p>
              <p className="font-mono font-semibold text-navy-900">{activeStudent.admissionNo}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Class / Section</p>
              <p className="font-semibold text-navy-950">
                {activeStudent.className} ({activeStudent.section})
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Session & Term</p>
              <p className="font-semibold text-navy-950">
                {selectedTerm} · {selectedSession}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Attendance</p>
              <p className="font-mono font-semibold text-navy-950 tabular-nums">
                {activeStudent.attendancePresent} / {activeStudent.attendanceTotal} days
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Obtained</p>
              <p className="font-mono font-semibold text-navy-950 tabular-nums">
                {totalScoreSum} / {maxPossibleSum}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Term Average</p>
              <p className="font-mono font-bold text-navy-900 tabular-nums">{averagePercent}%</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Class Position (Demo)</p>
              <p className="font-semibold text-navy-950">{activeStudent.termAveragePosition}</p>
            </div>
          </div>

          {/* CA (40) + Exam (60) Score Table */}
          <div className="overflow-x-auto mt-6">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-navy-900 text-white">
                  <th className="py-3 px-4 font-semibold rounded-tl-lg">Subject</th>
                  <th className="py-3 px-3 font-semibold text-right tabular-nums">CA (40)</th>
                  <th className="py-3 px-3 font-semibold text-right tabular-nums">Exam (60)</th>
                  <th className="py-3 px-3 font-semibold text-right tabular-nums">Total (100)</th>
                  <th className="py-3 px-3 font-semibold text-center">Grade</th>
                  <th className="py-3 px-4 font-semibold rounded-tr-lg">Subject Remark</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {activeStudent.scores.map((score) => {
                  const total = score.caScore + score.examScore;
                  const { grade, remark } = calculateGrade(total);
                  return (
                    <tr key={score.subjectCode} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-medium text-navy-950">
                        {score.subjectName}
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700">
                        {score.caScore}
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700">
                        {score.examScore}
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold tabular-nums text-navy-900">
                        {total}
                      </td>
                      <td className="py-3 px-3 text-center font-mono font-semibold text-navy-900">
                        {grade}
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {remark} — {score.teacherRemark}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Remarks Footer */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 pt-5 border-t border-slate-200 text-sm">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs font-semibold text-slate-500 mb-1">Class Teacher’s Remark</p>
              <p className="text-slate-800">{activeStudent.classTeacherRemark}</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs font-semibold text-slate-500 mb-1">Principal’s Remark</p>
              <p className="text-slate-800">{activeStudent.principalRemark}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              Grading Scale: A1 (75–100) · B2 (70–74) · B3 (65–69) · C4–C6 (50–64) · D7–E8 (40–49)
              · F9 (0–39)
            </span>
            <span>Next Term Resumes: {siteConfig.nextResumptionDate}</span>
          </div>
        </section>
      )}
    </div>
  );
};
