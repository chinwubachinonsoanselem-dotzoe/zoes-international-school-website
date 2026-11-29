import type { UserAccessRole } from '../types/school';

export interface RolePermissionMatrix {
  role: UserAccessRole;
  displayName: string;
  description: string;
  canViewAllStudents: boolean;
  canRegisterStudents: boolean;
  canEditMarks: boolean;
  canPublishResults: boolean;
  canManageFees: boolean;
  canEditSiteContent: boolean;
  ownChildrenOnly: boolean;
}

export interface DatabaseCollectionSpec {
  collectionName: string;
  purpose: string;
  primaryKey: string;
  keyFields: string[];
  accessSummary: string;
}

export const STAGE_2_RBAC_MATRIX: RolePermissionMatrix[] = [
  {
    role: 'admin',
    displayName: 'School Administrator / Proprietor',
    description:
      'Full institutional governance: student registration, staff accounts, fee schedules, payment verification, result publication, and non-technical website content updates.',
    canViewAllStudents: true,
    canRegisterStudents: true,
    canEditMarks: true,
    canPublishResults: true,
    canManageFees: true,
    canEditSiteContent: true,
    ownChildrenOnly: false,
  },
  {
    role: 'teacher',
    displayName: 'Subject & Form Teacher',
    description:
      'Scoped to assigned classes and subjects. Enters CA (max 40) and Examination (max 60) scores, attendance, and class teacher remarks before admin approval.',
    canViewAllStudents: false,
    canRegisterStudents: false,
    canEditMarks: true,
    canPublishResults: false,
    canManageFees: false,
    canEditSiteContent: false,
    ownChildrenOnly: false,
  },
  {
    role: 'parent',
    displayName: 'Parent / Guardian',
    description:
      'Authenticated access strictly limited to linked wards. Views published terminal report cards, fee invoices, payment receipts, and official notices.',
    canViewAllStudents: false,
    canRegisterStudents: false,
    canEditMarks: false,
    canPublishResults: false,
    canManageFees: false,
    canEditSiteContent: false,
    ownChildrenOnly: true,
  },
  {
    role: 'student',
    displayName: 'Student (Results Access)',
    description:
      'Read-only access to personal published terminal results and term timetable using unique Admission ID and secure PIN/authentication.',
    canViewAllStudents: false,
    canRegisterStudents: false,
    canEditMarks: false,
    canPublishResults: false,
    canManageFees: false,
    canEditSiteContent: false,
    ownChildrenOnly: true,
  },
];

export const STAGE_2_DATABASE_SCHEMA: DatabaseCollectionSpec[] = [
  {
    collectionName: 'users',
    purpose: 'Authenticated user accounts and role claims (admin, teacher, parent, student).',
    primaryKey: 'uid',
    keyFields: ['uid', 'email', 'phone', 'role', 'linkedStudentIds[]', 'assignedClassIds[]', 'isActive'],
    accessSummary: 'Users read own profile; only Admin creates/updates role assignments.',
  },
  {
    collectionName: 'students',
    purpose: 'Master pupil and student registry across Nursery, Primary, and Secondary sections.',
    primaryKey: 'admissionNo',
    keyFields: ['admissionNo', 'fullName', 'gender', 'section', 'classId', 'parentUid', 'house', 'status'],
    accessSummary: 'Admin full CRUD; Teachers read assigned classes; Parents read own linked wards only.',
  },
  {
    collectionName: 'assessments',
    purpose: 'Termly CA (40 marks) and Examination (60 marks) score records per student and subject.',
    primaryKey: '{session}_{term}_{admissionNo}_{subjectCode}',
    keyFields: ['studentId', 'classId', 'subjectCode', 'caScore (0-40)', 'examScore (0-60)', 'total (0-100)', 'isPublished'],
    accessSummary: 'Teachers write scores for assigned subjects prior to lock; Parents/Students read only when isPublished === true.',
  },
  {
    collectionName: 'invoices_and_payments',
    purpose: 'Termly school fee invoices, bursary cash logs, and verified online payment gateway transactions.',
    primaryKey: 'invoiceId',
    keyFields: ['invoiceId', 'admissionNo', 'term', 'lineItems[]', 'totalNaira', 'amountPaidNaira', 'gatewayRef', 'verifiedByAdmin'],
    accessSummary: 'Admin/Bursar full financial management; Parents read own children invoices & receipts.',
  },
  {
    collectionName: 'admissions_and_enquiries',
    purpose: 'Online admission applications and prospective parent enquiries submitted from the public website.',
    primaryKey: 'referenceId',
    keyFields: ['referenceId', 'pupilName', 'targetClass', 'parentPhone', 'submittedAt', 'reviewStatus'],
    accessSummary: 'Public write-only create with server validation; Admin read/update.',
  },
  {
    collectionName: 'site_content',
    purpose: 'No-code CMS document allowing the administrator to update announcements, term dates, news, and contact links.',
    primaryKey: 'settings_default',
    keyFields: ['heroHeadline', 'currentSession', 'currentTerm', 'admissionsOpen', 'whatsappNumber', 'announcements[]'],
    accessSummary: 'Public read-only; Admin write access via simple dashboard forms.',
  },
];
