export type AcademicSection = 'Nursery' | 'Primary' | 'Secondary';

export type PortalRole = 'results' | 'parent' | 'teacher' | 'admin';

export type UserAccessRole = 'admin' | 'teacher' | 'parent' | 'student';

export interface SubjectScore {
  subjectCode: string;
  subjectName: string;
  caScore: number; // Maximum 40 marks
  examScore: number; // Maximum 60 marks
  teacherRemark: string;
}

export interface StudentRecord {
  id: string;
  admissionNo: string;
  fullName: string;
  gender: 'Male' | 'Female';
  section: AcademicSection;
  className: string;
  parentName: string;
  parentPhone: string;
  house: 'Navy House' | 'Gold House';
  status: 'Active' | 'Graduated' | 'Pending';
  attendancePresent: number;
  attendanceTotal: number;
  termAveragePosition: string;
  classTeacherRemark: string;
  principalRemark: string;
  scores: SubjectScore[];
}

export interface StaffProfile {
  id: string;
  name: string;
  roleTitle: string;
  department: 'Management' | 'Nursery & Primary' | 'Secondary';
  qualification: string;
  bio: string;
  photoUrl?: string;
  subjectsTaught?: string[];
  employmentStatus: 'Full-Time' | 'Part-Time';
}

export interface FeeLineItem {
  label: string;
  amountNaira: number;
}

export interface FeeInvoice {
  invoiceId: string;
  studentAdmissionNo: string;
  studentName: string;
  className: string;
  term: string;
  session: string;
  items: FeeLineItem[];
  totalNaira: number;
  amountPaidNaira: number;
  status: 'Paid' | 'Partly Paid' | 'Unpaid';
  dueDate: string;
}

export interface PaymentEntry {
  receiptNo: string;
  invoiceId: string;
  studentName: string;
  amountNaira: number;
  method: 'Bank Transfer (Demo)' | 'School Bursary Cash (Demo)' | 'POS Terminal (Demo)';
  date: string;
  recordedBy: string;
}

export interface SchoolAnnouncement {
  id: string;
  title: string;
  date: string;
  audience: 'All Parents & Staff' | 'Primary & Nursery' | 'Secondary' | 'Staff Only';
  summary: string;
}

export interface NewsEventItem {
  id: string;
  title: string;
  category: 'Academics' | 'Cultural & Sports' | 'Community' | 'Admissions';
  date: string;
  summary: string;
  imageUrl?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Campus' | 'Classroom' | 'Science & ICT' | 'Sports & Culture';
  caption: string;
  imageUrl: string;
}

export interface ClassArm {
  id: string;
  name: string;
  section: AcademicSection;
  formTeacher: string;
  capacity: number;
  enrolledDemoCount: number;
  subjectsCount: number;
}

export interface AdmissionApplication {
  referenceId: string;
  submittedAt: string;
  pupilName: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female';
  targetSection: AcademicSection;
  targetClass: string;
  previousSchool: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  residentialAddress: string;
  status: 'Preview Recorded (Stage 1 Demo)';
}

export interface SiteContentConfig {
  schoolName: string;
  motto: string;
  locationLine: string;
  heroHeadline: string;
  heroSubtext: string;
  currentSession: string;
  currentTerm: string;
  admissionsOpen: boolean;
  admissionsNotice: string;
  whatsappNumber: string;
  officePhone: string;
  officeEmail: string;
  nextResumptionDate: string;
}
