/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AdminDashboard } from './components/portals/AdminDashboard';
import { ParentPortal } from './components/portals/ParentPortal';
import { PortalShell } from './components/portals/PortalShell';
import { ResultsPortal } from './components/portals/ResultsPortal';
import { TeacherDashboard } from './components/portals/TeacherDashboard';
import { PublicHeader } from './components/public/PublicHeader';
import { PublicWebsite } from './components/public/PublicWebsite';
import {
  DEMO_ANNOUNCEMENTS,
  DEMO_CLASSES,
  DEMO_GALLERY,
  DEMO_INVOICES,
  DEMO_NEWS_EVENTS,
  DEMO_PAYMENTS,
  DEMO_STAFF,
  DEMO_STUDENTS,
  INITIAL_SITE_CONFIG,
} from './data/demoData';
import type {
  AdmissionApplication,
  PortalRole,
  SiteContentConfig,
  StaffProfile,
  StudentRecord,
} from './types/school';

export default function App() {
  const [viewMode, setViewMode] = useState<'public' | 'portal'>('public');
  const [activePortalRole, setActivePortalRole] = useState<PortalRole>('results');

  // Shared Stage 1 demonstration state (in-memory browser preview)
  const [siteConfig, setSiteConfig] = useState<SiteContentConfig>(INITIAL_SITE_CONFIG);
  const [students, setStudents] = useState<StudentRecord[]>(DEMO_STUDENTS);
  const [staff, setStaff] = useState<StaffProfile[]>(DEMO_STAFF);
  const [applications, setApplications] = useState<AdmissionApplication[]>([]);

  const handleOpenPortal = (role: PortalRole = 'results') => {
    setActivePortalRole(role);
    setViewMode('portal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToPublic = () => {
    setViewMode('public');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateScore = (
    studentId: string,
    subjectCode: string,
    caScore: number,
    examScore: number,
    teacherRemark: string
  ) => {
    setStudents((prev) =>
      prev.map((stu) => {
        if (stu.id !== studentId) return stu;
        return {
          ...stu,
          scores: stu.scores.map((sc) =>
            sc.subjectCode === subjectCode
              ? { ...sc, caScore, examScore, teacherRemark }
              : sc
          ),
        };
      })
    );
  };

  const handleAddStudent = (newStudent: StudentRecord) => {
    setStudents((prev) => [newStudent, ...prev]);
  };

  const handleAddStaff = (newMember: StaffProfile) => {
    setStaff((prev) => [...prev, newMember]);
  };

  const handleAddApplication = (application: AdmissionApplication) => {
    setApplications((prev) => [application, ...prev]);
  };

  if (viewMode === 'portal') {
    return (
      <PortalShell
        activeRole={activePortalRole}
        onSelectRole={setActivePortalRole}
        onBackToPublic={handleBackToPublic}
        siteConfig={siteConfig}
      >
        {activePortalRole === 'results' && (
          <ResultsPortal students={students} siteConfig={siteConfig} />
        )}
        {activePortalRole === 'parent' && (
          <ParentPortal
            students={students}
            invoices={DEMO_INVOICES}
            announcements={DEMO_ANNOUNCEMENTS}
            siteConfig={siteConfig}
            onSwitchToResults={handleOpenPortal}
          />
        )}
        {activePortalRole === 'teacher' && (
          <TeacherDashboard
            students={students}
            siteConfig={siteConfig}
            onUpdateScore={handleUpdateScore}
          />
        )}
        {activePortalRole === 'admin' && (
          <AdminDashboard
            students={students}
            staff={staff}
            classes={DEMO_CLASSES}
            invoices={DEMO_INVOICES}
            payments={DEMO_PAYMENTS}
            applications={applications}
            siteConfig={siteConfig}
            onAddStudent={handleAddStudent}
            onAddStaff={handleAddStaff}
            onUpdateSiteConfig={setSiteConfig}
            onBackToPublic={handleBackToPublic}
          />
        )}
      </PortalShell>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <PublicHeader
        schoolName={siteConfig.schoolName}
        onOpenPortal={handleOpenPortal}
      />
      <PublicWebsite
        siteConfig={siteConfig}
        staff={staff}
        newsEvents={DEMO_NEWS_EVENTS}
        gallery={DEMO_GALLERY}
        announcements={DEMO_ANNOUNCEMENTS}
        onOpenPortal={handleOpenPortal}
        onAddApplication={handleAddApplication}
      />
    </div>
  );
}
