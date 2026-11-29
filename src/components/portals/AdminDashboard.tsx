import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  GraduationCap,
  Lock,
  Plus,
  Search,
  Settings,
  Users,
  Wallet,
} from 'lucide-react';
import {
  STAGE_2_DATABASE_SCHEMA,
  STAGE_2_RBAC_MATRIX,
} from '../../architecture/stage2Blueprint';
import { formatNaira } from '../../data/demoData';
import type {
  AcademicSection,
  AdmissionApplication,
  ClassArm,
  FeeInvoice,
  PaymentEntry,
  SiteContentConfig,
  StaffProfile,
  StudentRecord,
} from '../../types/school';

type AdminTab =
  | 'overview'
  | 'students'
  | 'staff'
  | 'classes'
  | 'fees'
  | 'reports'
  | 'site_editor'
  | 'architecture';

interface AdminDashboardProps {
  students: StudentRecord[];
  staff: StaffProfile[];
  classes: ClassArm[];
  invoices: FeeInvoice[];
  payments: PaymentEntry[];
  applications: AdmissionApplication[];
  siteConfig: SiteContentConfig;
  onAddStudent: (student: StudentRecord) => void;
  onAddStaff: (member: StaffProfile) => void;
  onUpdateSiteConfig: (next: SiteContentConfig) => void;
  onBackToPublic: () => void;
}

const ADMIN_TABS: {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'overview', label: 'Overview', icon: GraduationCap },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'staff', label: 'Staff', icon: BookOpen },
  { id: 'classes', label: 'Classes', icon: FileSpreadsheet },
  { id: 'fees', label: 'Fees & Payments', icon: Wallet },
  { id: 'reports', label: 'Reports', icon: FileSpreadsheet },
  { id: 'site_editor', label: 'Edit Website (No-Code)', icon: Settings },
  { id: 'architecture', label: 'Stage 2 Security & DB', icon: Database },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  students,
  staff,
  classes,
  invoices,
  payments,
  applications,
  siteConfig,
  onAddStudent,
  onAddStaff,
  onUpdateSiteConfig,
  onBackToPublic,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [studentSearch, setStudentSearch] = useState('');

  // Simple Student Registration Preview Form
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [newStuName, setNewStuName] = useState('');
  const [newStuGender, setNewStuGender] = useState<'Male' | 'Female'>('Female');
  const [newStuSection, setNewStuSection] = useState<AcademicSection>('Primary');
  const [newStuClass, setNewStuClass] = useState('Primary 1');
  const [newStuParent, setNewStuParent] = useState('');
  const [newStuPhone, setNewStuPhone] = useState('');

  // Simple Staff Registration Preview Form
  const [showAddStaff, setShowAddStaff] = useState(false);
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffRole, setNewStaffRole] = useState('');
  const [newStaffDept, setNewStaffDept] = useState<'Management' | 'Nursery & Primary' | 'Secondary'>('Secondary');
  const [newStaffQual, setNewStaffQual] = useState('');

  // No-Code Website Editor State
  const [draftConfig, setDraftConfig] = useState<SiteContentConfig>(siteConfig);
  const [siteSavedMsg, setSiteSavedMsg] = useState('');

  const totalBilled = invoices.reduce((sum, i) => sum + i.totalNaira, 0);
  const totalCollected = invoices.reduce((sum, i) => sum + i.amountPaidNaira, 0);

  const filteredStudents = students.filter(
    (s) =>
      s.fullName.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.admissionNo.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.className.toLowerCase().includes(studentSearch.toLowerCase())
  );

  const handleRegisterStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStuName.trim() || !newStuParent.trim()) return;
    const nextNumber = String(students.length + 1).padStart(3, '0');
    const created: StudentRecord = {
      id: `stu-demo-${Date.now()}`,
      admissionNo: `ZIS/DEMO/${nextNumber}`,
      fullName: `${newStuName.trim()} (Demo)`,
      gender: newStuGender,
      section: newStuSection,
      className: newStuClass.trim() || 'Primary 1',
      parentName: `${newStuParent.trim()} (Demo Parent)`,
      parentPhone: newStuPhone.trim() || '+234 800 000 0000',
      house: students.length % 2 === 0 ? 'Navy House' : 'Gold House',
      status: 'Active',
      attendancePresent: 0,
      attendanceTotal: 64,
      termAveragePosition: 'Pending Term End',
      classTeacherRemark: 'Newly registered in Stage 1 preview.',
      principalRemark: 'Welcome to Zoe’s International School.',
      scores: [
        { subjectCode: 'ENG', subjectName: 'English Language', caScore: 0, examScore: 0, teacherRemark: 'Pending' },
        { subjectCode: 'MTH', subjectName: 'Mathematics', caScore: 0, examScore: 0, teacherRemark: 'Pending' },
      ],
    };
    onAddStudent(created);
    setNewStuName('');
    setNewStuParent('');
    setNewStuPhone('');
    setShowAddStudent(false);
  };

  const handleCreateStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaffName.trim() || !newStaffRole.trim()) return;
    onAddStaff({
      id: `stf-${Date.now()}`,
      name: `${newStaffName.trim()} (Demo)`,
      roleTitle: newStaffRole.trim(),
      department: newStaffDept,
      qualification: newStaffQual.trim() || 'B.Ed. / TRCN',
      bio: 'Added during Stage 1 administrator dashboard preview.',
      employmentStatus: 'Full-Time',
    });
    setNewStaffName('');
    setNewStaffRole('');
    setNewStaffQual('');
    setShowAddStaff(false);
  };

  const handleSaveSiteConfig = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSiteConfig(draftConfig);
    setSiteSavedMsg(
      'Website details updated for this preview session! Click "Public Website" above to see your changes live.'
    );
  };

  return (
    <div className="space-y-6">
      {/* Admin Sub-Navigation Bar */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 overflow-x-auto">
        <div className="flex items-center gap-1 min-w-max">
          {ADMIN_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-navy-900 text-white'
                    : 'text-slate-600 hover:text-navy-950 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-gold-400' : 'text-slate-500'}`} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <p className="text-xs font-medium text-slate-500">Demo Students Enrolled</p>
              <p className="font-display text-3xl font-bold text-navy-950 mt-1 tabular-nums">
                {students.length}
              </p>
              <p className="text-xs text-slate-600 mt-1">Nursery · Primary · Secondary</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <p className="text-xs font-medium text-slate-500">Staff & Management</p>
              <p className="font-display text-3xl font-bold text-navy-950 mt-1 tabular-nums">
                {staff.length}
              </p>
              <p className="text-xs text-slate-600 mt-1">Active demonstration profiles</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <p className="text-xs font-medium text-slate-500">Demo Fee Collection</p>
              <p className="font-display text-3xl font-bold text-navy-950 mt-1 font-mono tabular-nums">
                {formatNaira(totalCollected)}
              </p>
              <p className="text-xs text-slate-600 mt-1 tabular-nums">
                Out of {formatNaira(totalBilled)} billed
              </p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <p className="text-xs font-medium text-slate-500">Admission Previews</p>
              <p className="font-display text-3xl font-bold text-navy-950 mt-1 tabular-nums">
                {applications.length}
              </p>
              <p className="text-xs text-slate-600 mt-1">Submitted via public form</p>
            </div>
          </div>

          {/* Pending Admission Applications */}
          <section className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-200">
              <div>
                <h3 className="font-display text-lg font-bold text-navy-950">
                  Recent Online Admission Applications (Session Preview)
                </h3>
                <p className="text-xs text-slate-500">
                  Applications submitted on the public Admissions form appear here immediately.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('site_editor')}
                className="text-xs font-semibold text-navy-900 hover:text-gold-600 underline underline-offset-4"
              >
                Manage Website Content
              </button>
            </div>

            {applications.length === 0 ? (
              <p className="text-sm text-slate-600 py-4">
                No applications submitted yet in this browser session. Submit the Online Admission
                Form on the public website to preview it here.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-2.5 pr-4 font-semibold">Ref ID</th>
                      <th className="py-2.5 px-3 font-semibold">Pupil Name</th>
                      <th className="py-2.5 px-3 font-semibold">Class</th>
                      <th className="py-2.5 px-3 font-semibold">Parent & Phone</th>
                      <th className="py-2.5 pl-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {applications.map((app) => (
                      <tr key={app.referenceId}>
                        <td className="py-3 pr-4 font-mono text-xs font-semibold text-navy-900">
                          {app.referenceId}
                        </td>
                        <td className="py-3 px-3 font-medium text-navy-950">{app.pupilName}</td>
                        <td className="py-3 px-3 text-slate-700">{app.targetClass}</td>
                        <td className="py-3 px-3 text-slate-600">
                          {app.parentName} · <span className="font-mono">{app.parentPhone}</span>
                        </td>
                        <td className="py-3 pl-3 text-xs font-medium text-amber-800">
                          {app.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: STUDENT REGISTRATION */}
      {activeTab === 'students' && (
        <section className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-bold text-navy-950">
                Student Registration & Directory (Demo)
              </h3>
              <p className="text-xs text-slate-500">
                Search pupils or register a demonstration student record in plain English.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddStudent((prev) => !prev)}
              className="min-h-[42px] px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white text-xs sm:text-sm font-semibold rounded-lg inline-flex items-center gap-2 self-start whitespace-nowrap"
            >
              <Plus className="w-4 h-4 text-gold-400" />
              {showAddStudent ? 'Close Registration Form' : 'Register New Student (Demo)'}
            </button>
          </div>

          {showAddStudent && (
            <form
              onSubmit={handleRegisterStudent}
              className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4"
            >
              <h4 className="font-display text-base font-bold text-navy-950">
                New Student Registration (Stage 1 Local Preview)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <input
                  type="text"
                  required
                  value={newStuName}
                  onChange={(e) => setNewStuName(e.target.value)}
                  placeholder="Student Full Name *"
                  className="min-h-[42px] px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
                />
                <select
                  value={newStuGender}
                  onChange={(e) => setNewStuGender(e.target.value as 'Male' | 'Female')}
                  className="min-h-[42px] px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                </select>
                <select
                  value={newStuSection}
                  onChange={(e) => setNewStuSection(e.target.value as AcademicSection)}
                  className="min-h-[42px] px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
                >
                  <option value="Nursery">Nursery</option>
                  <option value="Primary">Primary</option>
                  <option value="Secondary">Secondary</option>
                </select>
                <input
                  type="text"
                  value={newStuClass}
                  onChange={(e) => setNewStuClass(e.target.value)}
                  placeholder="Class (e.g., Primary 2)"
                  className="min-h-[42px] px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
                />
                <input
                  type="text"
                  required
                  value={newStuParent}
                  onChange={(e) => setNewStuParent(e.target.value)}
                  placeholder="Parent / Guardian Name *"
                  className="min-h-[42px] px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
                />
                <input
                  type="tel"
                  value={newStuPhone}
                  onChange={(e) => setNewStuPhone(e.target.value)}
                  placeholder="Parent Phone Number"
                  className="min-h-[42px] px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
                />
              </div>
              <button
                type="submit"
                className="min-h-[42px] px-5 py-2 bg-gold-400 hover:bg-gold-300 text-navy-950 text-sm font-semibold rounded-lg"
              >
                Save Student to Demo List
              </button>
            </form>
          )}

          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={studentSearch}
              onChange={(e) => setStudentSearch(e.target.value)}
              placeholder="Search by student name, ID, or class..."
              className="w-full min-h-[42px] pl-10 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100 text-navy-950 border-b border-slate-200">
                  <th className="py-3 px-3 font-semibold">Admission No.</th>
                  <th className="py-3 px-3 font-semibold">Student Name</th>
                  <th className="py-3 px-3 font-semibold">Section & Class</th>
                  <th className="py-3 px-3 font-semibold">House</th>
                  <th className="py-3 px-3 font-semibold">Parent / Guardian</th>
                  <th className="py-3 px-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredStudents.map((stu) => (
                  <tr key={stu.id} className="hover:bg-slate-50">
                    <td className="py-3 px-3 font-mono text-xs font-semibold text-navy-900">
                      {stu.admissionNo}
                    </td>
                    <td className="py-3 px-3 font-medium text-navy-950">{stu.fullName}</td>
                    <td className="py-3 px-3 text-slate-700">
                      {stu.section} · {stu.className}
                    </td>
                    <td className="py-3 px-3 text-slate-600">{stu.house}</td>
                    <td className="py-3 px-3 text-slate-600">{stu.parentName}</td>
                    <td className="py-3 px-3 text-xs font-semibold text-emerald-700">
                      {stu.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 3: STAFF MANAGEMENT */}
      {activeTab === 'staff' && (
        <section className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-bold text-navy-950">
                Staff & Management Registry (Demo)
              </h3>
              <p className="text-xs text-slate-500">
                Staff profiles created here also display on the public website Staff Directory.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddStaff((prev) => !prev)}
              className="min-h-[42px] px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white text-xs sm:text-sm font-semibold rounded-lg inline-flex items-center gap-2 self-start whitespace-nowrap"
            >
              <Plus className="w-4 h-4 text-gold-400" />
              {showAddStaff ? 'Close Form' : 'Add Staff Member (Demo)'}
            </button>
          </div>

          {showAddStaff && (
            <form
              onSubmit={handleCreateStaff}
              className="p-5 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
            >
              <input
                type="text"
                required
                value={newStaffName}
                onChange={(e) => setNewStaffName(e.target.value)}
                placeholder="Full Name *"
                className="min-h-[42px] px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
              />
              <input
                type="text"
                required
                value={newStaffRole}
                onChange={(e) => setNewStaffRole(e.target.value)}
                placeholder="Role Title *"
                className="min-h-[42px] px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
              />
              <select
                value={newStaffDept}
                onChange={(e) =>
                  setNewStaffDept(
                    e.target.value as 'Management' | 'Nursery & Primary' | 'Secondary'
                  )
                }
                className="min-h-[42px] px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
              >
                <option value="Management">Management</option>
                <option value="Nursery & Primary">Nursery & Primary</option>
                <option value="Secondary">Secondary</option>
              </select>
              <input
                type="text"
                value={newStaffQual}
                onChange={(e) => setNewStaffQual(e.target.value)}
                placeholder="Qualification (e.g. B.Ed.)"
                className="min-h-[42px] px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
              />
              <div className="sm:col-span-2 lg:col-span-4">
                <button
                  type="submit"
                  className="min-h-[42px] px-5 py-2 bg-gold-400 hover:bg-gold-300 text-navy-950 text-sm font-semibold rounded-lg"
                >
                  Add Staff to Demo Directory
                </button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100 text-navy-950 border-b border-slate-200">
                  <th className="py-3 px-3 font-semibold">Staff Name</th>
                  <th className="py-3 px-3 font-semibold">Role</th>
                  <th className="py-3 px-3 font-semibold">Department</th>
                  <th className="py-3 px-3 font-semibold">Qualification</th>
                  <th className="py-3 px-3 font-semibold">Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {staff.map((member) => (
                  <tr key={member.id} className="hover:bg-slate-50">
                    <td className="py-3 px-3 font-medium text-navy-950">{member.name}</td>
                    <td className="py-3 px-3 text-slate-700">{member.roleTitle}</td>
                    <td className="py-3 px-3 text-slate-600">{member.department}</td>
                    <td className="py-3 px-3 text-slate-600">{member.qualification}</td>
                    <td className="py-3 px-3 text-xs font-semibold text-navy-900">
                      {member.employmentStatus}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 4: CLASSES & SUBJECTS */}
      {activeTab === 'classes' && (
        <section className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-4">
          <div>
            <h3 className="font-display text-lg font-bold text-navy-950">
              Class Structure & Form Teacher Allocation (Demo)
            </h3>
            <p className="text-xs text-slate-500">
              Overview of Nursery, Primary, and Secondary class arms and subject counts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {classes.map((cls) => (
              <div
                key={cls.id}
                className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gold-600">{cls.section}</span>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    {cls.subjectsCount} Subjects
                  </span>
                </div>
                <h4 className="font-display text-lg font-bold text-navy-950">{cls.name}</h4>
                <p className="text-xs text-slate-600">Form Teacher: {cls.formTeacher}</p>
                <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs text-slate-700 tabular-nums">
                  <span>Demo Roll: {cls.enrolledDemoCount}</span>
                  <span>Max Capacity: {cls.capacity}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 5: FEES & PAYMENTS */}
      {activeTab === 'fees' && (
        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
            <Lock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <p>
              <strong>Payment Integration Status:</strong> Live bank transfers, Paystack/Flutterwave
              webhooks, and automated receipt issuance are reserved for Stage 2. Figures below are
              demonstration records.
            </p>
          </div>

          <section className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-4">
            <h3 className="font-display text-lg font-bold text-navy-950">
              Termly Fee Invoices Ledger (Demo)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-navy-950 border-b border-slate-200">
                    <th className="py-3 px-3 font-semibold">Invoice ID</th>
                    <th className="py-3 px-3 font-semibold">Student</th>
                    <th className="py-3 px-3 font-semibold">Class</th>
                    <th className="py-3 px-3 font-semibold text-right">Billed</th>
                    <th className="py-3 px-3 font-semibold text-right">Paid</th>
                    <th className="py-3 px-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {invoices.map((inv) => (
                    <tr key={inv.invoiceId}>
                      <td className="py-3 px-3 font-mono text-xs font-semibold text-navy-900">
                        {inv.invoiceId}
                      </td>
                      <td className="py-3 px-3 font-medium text-navy-950">{inv.studentName}</td>
                      <td className="py-3 px-3 text-slate-600">{inv.className}</td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums">
                        {formatNaira(inv.totalNaira)}
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums text-emerald-700">
                        {formatNaira(inv.amountPaidNaira)}
                      </td>
                      <td className="py-3 px-3 text-xs font-semibold">
                        <span
                          className={
                            inv.status === 'Paid'
                              ? 'text-emerald-700'
                              : inv.status === 'Partly Paid'
                              ? 'text-amber-700'
                              : 'text-red-700'
                          }
                        >
                          {inv.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-4">
            <h3 className="font-display text-lg font-bold text-navy-950">
              Recorded Payment Receipts (Demo)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-navy-950 border-b border-slate-200">
                    <th className="py-3 px-3 font-semibold">Receipt No.</th>
                    <th className="py-3 px-3 font-semibold">Student</th>
                    <th className="py-3 px-3 font-semibold">Method</th>
                    <th className="py-3 px-3 font-semibold">Date</th>
                    <th className="py-3 px-3 font-semibold text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {payments.map((pay) => (
                    <tr key={pay.receiptNo}>
                      <td className="py-3 px-3 font-mono text-xs font-semibold text-navy-900">
                        {pay.receiptNo}
                      </td>
                      <td className="py-3 px-3 font-medium text-navy-950">{pay.studentName}</td>
                      <td className="py-3 px-3 text-slate-600">{pay.method}</td>
                      <td className="py-3 px-3 font-mono text-xs text-slate-600">{pay.date}</td>
                      <td className="py-3 px-3 text-right font-mono font-bold tabular-nums text-navy-950">
                        {formatNaira(pay.amountNaira)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 6: TERMINAL REPORTS BROADSHEET */}
      {activeTab === 'reports' && (
        <section className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-4">
          <div>
            <h3 className="font-display text-lg font-bold text-navy-950">
              Academic Performance Broadsheet (CA 40 + Exam 60)
            </h3>
            <p className="text-xs text-slate-500">
              Live summary computed from current demonstration marks across all students.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100 text-navy-950 border-b border-slate-200">
                  <th className="py-3 px-3 font-semibold">Admission No.</th>
                  <th className="py-3 px-3 font-semibold">Student Name</th>
                  <th className="py-3 px-3 font-semibold">Class</th>
                  <th className="py-3 px-3 font-semibold text-right">Subjects</th>
                  <th className="py-3 px-3 font-semibold text-right">Term Avg (%)</th>
                  <th className="py-3 px-3 font-semibold">Position</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {students.map((stu) => {
                  const avg =
                    stu.scores.length > 0
                      ? (
                          stu.scores.reduce((acc, s) => acc + s.caScore + s.examScore, 0) /
                          stu.scores.length
                        ).toFixed(1)
                      : '0.0';
                  return (
                    <tr key={stu.id}>
                      <td className="py-3 px-3 font-mono text-xs font-semibold text-navy-900">
                        {stu.admissionNo}
                      </td>
                      <td className="py-3 px-3 font-medium text-navy-950">{stu.fullName}</td>
                      <td className="py-3 px-3 text-slate-600">{stu.className}</td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums">
                        {stu.scores.length}
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold tabular-nums text-navy-900">
                        {avg}%
                      </td>
                      <td className="py-3 px-3 text-slate-700">{stu.termAveragePosition}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 7: EASY NO-CODE WEBSITE CONTENT EDITOR */}
      {activeTab === 'site_editor' && (
        <section className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-5">
          <div>
            <h3 className="font-display text-lg font-bold text-navy-950">
              Easy Website Manager (No Programming Required)
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              School administrators can update key website messages, term dates, admission open
              status, and WhatsApp phone numbers using the simple boxes below.
            </p>
          </div>

          {siteSavedMsg && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{siteSavedMsg}</span>
              </div>
              <button
                type="button"
                onClick={onBackToPublic}
                className="text-xs font-bold underline underline-offset-4 text-navy-900"
              >
                View Updated Website
              </button>
            </div>
          )}

          <form onSubmit={handleSaveSiteConfig} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Current Academic Session
                </label>
                <input
                  type="text"
                  value={draftConfig.currentSession}
                  onChange={(e) =>
                    setDraftConfig({ ...draftConfig, currentSession: e.target.value })
                  }
                  className="w-full min-h-[42px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Current Term
                </label>
                <select
                  value={draftConfig.currentTerm}
                  onChange={(e) =>
                    setDraftConfig({ ...draftConfig, currentTerm: e.target.value })
                  }
                  className="w-full min-h-[42px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm"
                >
                  <option>First Term</option>
                  <option>Second Term</option>
                  <option>Third Term</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Homepage Welcome Headline
              </label>
              <input
                type="text"
                value={draftConfig.heroHeadline}
                onChange={(e) =>
                  setDraftConfig({ ...draftConfig, heroHeadline: e.target.value })
                }
                className="w-full min-h-[42px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Top Notice Bar Message (Admissions / Announcements)
              </label>
              <input
                type="text"
                value={draftConfig.admissionsNotice}
                onChange={(e) =>
                  setDraftConfig({ ...draftConfig, admissionsNotice: e.target.value })
                }
                className="w-full min-h-[42px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  WhatsApp Enquiry Number (with 234)
                </label>
                <input
                  type="text"
                  value={draftConfig.whatsappNumber}
                  onChange={(e) =>
                    setDraftConfig({ ...draftConfig, whatsappNumber: e.target.value })
                  }
                  className="w-full min-h-[42px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Next Resumption Date
                </label>
                <input
                  type="text"
                  value={draftConfig.nextResumptionDate}
                  onChange={(e) =>
                    setDraftConfig({ ...draftConfig, nextResumptionDate: e.target.value })
                  }
                  className="w-full min-h-[42px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm"
                />
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-2.5 min-h-[42px] px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm w-full cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draftConfig.admissionsOpen}
                    onChange={(e) =>
                      setDraftConfig({ ...draftConfig, admissionsOpen: e.target.checked })
                    }
                    className="w-4 h-4 accent-navy-900"
                  />
                  <span className="font-medium text-navy-950">Admissions Open</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="min-h-[44px] px-6 py-2.5 bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm rounded-lg transition-colors"
            >
              Update Website Content (Session Preview)
            </button>
          </form>
        </section>
      )}

      {/* TAB 8: STAGE 2 DATABASE & RBAC ARCHITECTURE */}
      {activeTab === 'architecture' && (
        <div className="space-y-6">
          <section className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-navy-950">
                Stage 2 Role-Based Access Control (RBAC) Blueprint
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Prepared permissions architecture for authenticating Administrators, Teachers,
                Parents, and Students in Stage 2 so no real student record is ever exposed publicly.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-navy-950 border-b border-slate-200">
                    <th className="py-3 px-3 font-semibold">Role</th>
                    <th className="py-3 px-3 font-semibold">Scope & Responsibilities</th>
                    <th className="py-3 px-3 font-semibold text-center">Edit Marks</th>
                    <th className="py-3 px-3 font-semibold text-center">Publish</th>
                    <th className="py-3 px-3 font-semibold text-center">Fees</th>
                    <th className="py-3 px-3 font-semibold text-center">Site CMS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {STAGE_2_RBAC_MATRIX.map((row) => (
                    <tr key={row.role}>
                      <td className="py-3 px-3 font-semibold text-navy-950 whitespace-nowrap">
                        {row.displayName}
                      </td>
                      <td className="py-3 px-3 text-xs text-slate-600 max-w-md">
                        {row.description}
                      </td>
                      <td className="py-3 px-3 text-center text-xs font-semibold">
                        {row.canEditMarks ? 'Yes' : 'No'}
                      </td>
                      <td className="py-3 px-3 text-center text-xs font-semibold">
                        {row.canPublishResults ? 'Yes' : 'No'}
                      </td>
                      <td className="py-3 px-3 text-center text-xs font-semibold">
                        {row.canManageFees ? 'Yes' : 'No'}
                      </td>
                      <td className="py-3 px-3 text-center text-xs font-semibold">
                        {row.canEditSiteContent ? 'Yes' : 'No'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-4">
            <h3 className="font-display text-lg font-bold text-navy-950">
              Stage 2 Secure Database Collections Schema
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {STAGE_2_DATABASE_SCHEMA.map((col) => (
                <div
                  key={col.collectionName}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-mono text-sm font-bold text-navy-900">
                      {col.collectionName}
                    </h4>
                    <span className="font-mono text-xs text-slate-500">PK: {col.primaryKey}</span>
                  </div>
                  <p className="text-xs text-slate-700">{col.purpose}</p>
                  <p className="text-xs text-slate-500 font-mono break-words">
                    Fields: {col.keyFields.join(', ')}
                  </p>
                  <p className="text-xs font-medium text-navy-900 pt-1 border-t border-slate-200">
                    Rule: {col.accessSummary}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
