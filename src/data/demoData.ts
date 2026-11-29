import type {
  ClassArm,
  FeeInvoice,
  GalleryItem,
  NewsEventItem,
  PaymentEntry,
  SchoolAnnouncement,
  SiteContentConfig,
  StaffProfile,
  StudentRecord,
} from '../types/school';

export const IMAGE_ASSETS = {
  heroCampus: '/src/assets/images/hero_campus_welcome_1795889145693.jpg',
  nurseryPrimary: '/src/assets/images/academics_nursery_primary_1795889147617.jpg',
  secondaryLab: '/src/assets/images/academics_secondary_lab_1795889147483.jpg',
  culturalSports: '/src/assets/images/gallery_cultural_sports_1795889147618.jpg',
  principalPortrait: '/src/assets/images/leadership_principal_portrait_1795889147480.jpg',
};

export const INITIAL_SITE_CONFIG: SiteContentConfig = {
  schoolName: "Zoe's International School",
  motto: 'Producing Sound Minds',
  locationLine: 'Oroma Etiti Anam, Anambra West LGA, Anambra State, Nigeria',
  heroHeadline: 'Producing Sound Minds in the Heart of Anam',
  heroSubtext:
    'Providing disciplined Nursery, Primary, and Secondary education grounded in academic rigour, moral character, and modern digital literacy for families across Oroma Etiti Anam and Anambra West.',
  currentSession: '2026/2027 Academic Session',
  currentTerm: 'First Term',
  admissionsOpen: true,
  admissionsNotice:
    'Admission forms are currently open for Nursery, Primary 1–6, JSS 1–2, and SSS 1–2 for the 2026/2027 session.',
  whatsappNumber: '2348000000000',
  officePhone: '+234 800 000 0000 (Demo Line)',
  officeEmail: 'admissions@zoesinternationalschool.edu.ng',
  nextResumptionDate: 'Monday, 11 January 2027',
};

export function calculateGrade(total: number): { grade: string; remark: string } {
  if (total >= 75) return { grade: 'A1', remark: 'Excellent' };
  if (total >= 70) return { grade: 'B2', remark: 'Very Good' };
  if (total >= 65) return { grade: 'B3', remark: 'Good' };
  if (total >= 60) return { grade: 'C4', remark: 'Credit' };
  if (total >= 55) return { grade: 'C5', remark: 'Credit' };
  if (total >= 50) return { grade: 'C6', remark: 'Credit' };
  if (total >= 45) return { grade: 'D7', remark: 'Pass' };
  if (total >= 40) return { grade: 'E8', remark: 'Pass' };
  return { grade: 'F9', remark: 'Needs Improvement' };
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export const DEMO_STUDENTS: StudentRecord[] = [
  {
    id: 'stu-demo-1',
    admissionNo: 'ZIS/DEMO/001',
    fullName: 'Chinedu Emmanuel Okafor (Demo)',
    gender: 'Male',
    section: 'Secondary',
    className: 'JSS 2A',
    parentName: 'Chief & Mrs. Chukwuma Okafor (Demo Parent)',
    parentPhone: '+234 800 111 0001',
    house: 'Navy House',
    status: 'Active',
    attendancePresent: 61,
    attendanceTotal: 64,
    termAveragePosition: '2nd out of 28',
    classTeacherRemark:
      'Chinedu demonstrates consistent focus in Mathematics and Basic Science. Keep up the exemplary conduct.',
    principalRemark: 'An outstanding demonstration performance. A true ambassador of Sound Minds.',
    scores: [
      { subjectCode: 'ENG', subjectName: 'English Language', caScore: 34, examScore: 51, teacherRemark: 'Strong comprehension' },
      { subjectCode: 'MTH', subjectName: 'Mathematics', caScore: 37, examScore: 54, teacherRemark: 'Excellent problem solving' },
      { subjectCode: 'BSC', subjectName: 'Basic Science', caScore: 35, examScore: 49, teacherRemark: 'Active in lab practicals' },
      { subjectCode: 'ICT', subjectName: 'Computer & Digital Literacy', caScore: 36, examScore: 52, teacherRemark: 'Very attentive' },
      { subjectCode: 'CRS', subjectName: 'Christian Religious Studies', caScore: 33, examScore: 47, teacherRemark: 'Commendable moral discipline' },
      { subjectCode: 'IGB', subjectName: 'Igbo Language', caScore: 32, examScore: 46, teacherRemark: 'Fluent oral reading' },
      { subjectCode: 'CIV', subjectName: 'Civic Education', caScore: 34, examScore: 48, teacherRemark: 'Participates actively' },
      { subjectCode: 'AGR', subjectName: 'Agricultural Science', caScore: 31, examScore: 45, teacherRemark: 'Good project work' },
    ],
  },
  {
    id: 'stu-demo-2',
    admissionNo: 'ZIS/DEMO/002',
    fullName: 'Amaka Grace Okafor (Demo)',
    gender: 'Female',
    section: 'Primary',
    className: 'Primary 4B',
    parentName: 'Chief & Mrs. Chukwuma Okafor (Demo Parent)',
    parentPhone: '+234 800 111 0001',
    house: 'Gold House',
    status: 'Active',
    attendancePresent: 63,
    attendanceTotal: 64,
    termAveragePosition: '1st out of 24',
    classTeacherRemark:
      'Amaka leads her class in reading fluency and neatness. Always willing to assist classmates.',
    principalRemark: 'Remarkable progress across all foundation subjects. Well done.',
    scores: [
      { subjectCode: 'ENG', subjectName: 'English Studies & Phonics', caScore: 38, examScore: 55, teacherRemark: 'Exceptional reading' },
      { subjectCode: 'MTH', subjectName: 'Mathematics', caScore: 36, examScore: 52, teacherRemark: 'Accurate calculations' },
      { subjectCode: 'BST', subjectName: 'Basic Science & Technology', caScore: 35, examScore: 50, teacherRemark: 'Curious learner' },
      { subjectCode: 'NVE', subjectName: 'National Values Education', caScore: 34, examScore: 49, teacherRemark: 'Polite and respectful' },
      { subjectCode: 'CRS', subjectName: 'Christian Religious Studies', caScore: 37, examScore: 51, teacherRemark: 'Excellent memory verses' },
      { subjectCode: 'IGB', subjectName: 'Igbo Language', caScore: 35, examScore: 48, teacherRemark: 'Good writing skills' },
    ],
  },
  {
    id: 'stu-demo-3',
    admissionNo: 'ZIS/DEMO/003',
    fullName: 'Ngozi Blessing Nwachukwu (Demo)',
    gender: 'Female',
    section: 'Secondary',
    className: 'SSS 1 Science',
    parentName: 'Mr. & Mrs. Obioma Nwachukwu (Demo Parent)',
    parentPhone: '+234 800 111 0002',
    house: 'Navy House',
    status: 'Active',
    attendancePresent: 59,
    attendanceTotal: 64,
    termAveragePosition: '4th out of 22',
    classTeacherRemark:
      'Diligent senior secondary student showing strong aptitude in Biology and Chemistry.',
    principalRemark: 'Maintain steady preparation for upcoming external examinations.',
    scores: [
      { subjectCode: 'ENG', subjectName: 'English Language', caScore: 31, examScore: 46, teacherRemark: 'Good essay structure' },
      { subjectCode: 'MTH', subjectName: 'Mathematics', caScore: 33, examScore: 47, teacherRemark: 'Steady improvement' },
      { subjectCode: 'BIO', subjectName: 'Biology', caScore: 36, examScore: 52, teacherRemark: 'Detailed lab diagrams' },
      { subjectCode: 'CHM', subjectName: 'Chemistry', caScore: 34, examScore: 48, teacherRemark: 'Strong titration work' },
      { subjectCode: 'PHY', subjectName: 'Physics', caScore: 30, examScore: 44, teacherRemark: 'Practice more numericals' },
      { subjectCode: 'CIV', subjectName: 'Civic Education', caScore: 35, examScore: 50, teacherRemark: 'Well reasoned answers' },
    ],
  },
  {
    id: 'stu-demo-4',
    admissionNo: 'ZIS/DEMO/004',
    fullName: 'Kosisochukwu David Eze (Demo)',
    gender: 'Male',
    section: 'Nursery',
    className: 'Nursery 2 Diamond',
    parentName: 'Mrs. Chinwe Eze (Demo Parent)',
    parentPhone: '+234 800 111 0003',
    house: 'Gold House',
    status: 'Active',
    attendancePresent: 60,
    attendanceTotal: 64,
    termAveragePosition: '3rd out of 18',
    classTeacherRemark:
      'Cheerful learner who enjoys letter sounds, counting beads, and creative drawing.',
    principalRemark: 'Warm and confident early-years growth.',
    scores: [
      { subjectCode: 'LTR', subjectName: 'Letter Work & Phonics', caScore: 36, examScore: 51, teacherRemark: 'Identifies sounds clearly' },
      { subjectCode: 'NUM', subjectName: 'Number Work', caScore: 35, examScore: 50, teacherRemark: 'Counts 1 to 100 well' },
      { subjectCode: 'SHB', subjectName: 'Social Habits & Health', caScore: 37, examScore: 53, teacherRemark: 'Very neat and friendly' },
      { subjectCode: 'RHY', subjectName: 'Rhymes & Creative Art', caScore: 38, examScore: 54, teacherRemark: 'Expressive colouring' },
    ],
  },
];

export const DEMO_STAFF: StaffProfile[] = [
  {
    id: 'stf-1',
    name: 'Dr. Mrs. Ngozi Uchechukwu (Demo)',
    roleTitle: 'School Principal & Academic Head',
    department: 'Management',
    qualification: 'Ph.D. Educational Administration, M.Ed., B.Ed.',
    bio: 'Over 18 years leading holistic school development across Anambra State, championing disciplined instruction and parent-school partnership in Oroma Etiti Anam.',
    photoUrl: IMAGE_ASSETS.principalPortrait,
    employmentStatus: 'Full-Time',
  },
  {
    id: 'stf-2',
    name: 'Rev. Engr. Chukwudi Aniekwe (Demo)',
    roleTitle: 'Proprietor & Board Chairman',
    department: 'Management',
    qualification: 'M.Eng., PGDE',
    bio: 'Founded Zoe’s International School to bring international-standard Nursery, Primary, and Secondary education closer to families in Anambra West LGA.',
    employmentStatus: 'Full-Time',
  },
  {
    id: 'stf-3',
    name: 'Mrs. Chidinma Okonkwo (Demo)',
    roleTitle: 'Head Teacher, Nursery & Primary',
    department: 'Nursery & Primary',
    qualification: 'B.Ed. Early Childhood & Primary Education',
    bio: 'Montessori-trained educator overseeing early literacy, phonics mastery, and nurturing pastoral care for young pupils.',
    subjectsTaught: ['English Studies', 'Phonics'],
    employmentStatus: 'Full-Time',
  },
  {
    id: 'stf-4',
    name: 'Mr. Emeka Nwosu (Demo)',
    roleTitle: 'Senior Mathematics & Physics Master',
    department: 'Secondary',
    qualification: 'B.Sc. (Ed.) Mathematics, TRCN Certified',
    bio: 'Coordinates JSS and SSS mathematics clinics, WAEC/NECO practical readiness, and the school ICT coding club.',
    subjectsTaught: ['Mathematics', 'Physics'],
    employmentStatus: 'Full-Time',
  },
  {
    id: 'stf-5',
    name: 'Miss Ifeoma Obi (Demo)',
    roleTitle: 'Biology & Basic Science Educator',
    department: 'Secondary',
    qualification: 'B.Sc. Biochemistry, PGDE',
    bio: 'Leads hands-on laboratory sessions and agricultural science projects tailored to the Anam riverine ecosystem.',
    subjectsTaught: ['Biology', 'Basic Science'],
    employmentStatus: 'Full-Time',
  },
  {
    id: 'stf-6',
    name: 'Mr. Onyeka Madu (Demo)',
    roleTitle: 'School Bursar & Accounts Officer',
    department: 'Management',
    qualification: 'HND Accountancy, ICAN (In View)',
    bio: 'Manages transparent fee schedules, parent receipts, and termly financial reporting for the school board.',
    employmentStatus: 'Full-Time',
  },
];

export const DEMO_INVOICES: FeeInvoice[] = [
  {
    invoiceId: 'INV-2026-001',
    studentAdmissionNo: 'ZIS/DEMO/001',
    studentName: 'Chinedu Emmanuel Okafor (Demo)',
    className: 'JSS 2A',
    term: 'First Term',
    session: '2026/2027',
    items: [
      { label: 'Secondary Tuition Fee', amountNaira: 45000 },
      { label: 'Science Lab & ICT Practical Levy', amountNaira: 8500 },
      { label: 'Continuous Assessment & Exam Stationery', amountNaira: 4500 },
      { label: 'PTA Development Levy', amountNaira: 3000 },
    ],
    totalNaira: 61000,
    amountPaidNaira: 61000,
    status: 'Paid',
    dueDate: '2026-10-15',
  },
  {
    invoiceId: 'INV-2026-002',
    studentAdmissionNo: 'ZIS/DEMO/002',
    studentName: 'Amaka Grace Okafor (Demo)',
    className: 'Primary 4B',
    term: 'First Term',
    session: '2026/2027',
    items: [
      { label: 'Primary Tuition Fee', amountNaira: 35000 },
      { label: 'Textbooks & Phonics Workbook Pack', amountNaira: 12000 },
      { label: 'Examination & Continuous Assessment', amountNaira: 3500 },
      { label: 'PTA Development Levy', amountNaira: 3000 },
    ],
    totalNaira: 53500,
    amountPaidNaira: 35000,
    status: 'Partly Paid',
    dueDate: '2026-11-30',
  },
  {
    invoiceId: 'INV-2026-003',
    studentAdmissionNo: 'ZIS/DEMO/003',
    studentName: 'Ngozi Blessing Nwachukwu (Demo)',
    className: 'SSS 1 Science',
    term: 'First Term',
    session: '2026/2027',
    items: [
      { label: 'Senior Secondary Tuition Fee', amountNaira: 52000 },
      { label: 'Biology, Chemistry & Physics Practicals', amountNaira: 11000 },
      { label: 'Examination & Dossier Fee', amountNaira: 5000 },
    ],
    totalNaira: 68000,
    amountPaidNaira: 0,
    status: 'Unpaid',
    dueDate: '2026-11-30',
  },
];

export const DEMO_PAYMENTS: PaymentEntry[] = [
  {
    receiptNo: 'RCP-DEMO-8821',
    invoiceId: 'INV-2026-001',
    studentName: 'Chinedu Emmanuel Okafor (Demo)',
    amountNaira: 61000,
    method: 'Bank Transfer (Demo)',
    date: '2026-09-18',
    recordedBy: 'Mr. Onyeka Madu (Bursar)',
  },
  {
    receiptNo: 'RCP-DEMO-8845',
    invoiceId: 'INV-2026-002',
    studentName: 'Amaka Grace Okafor (Demo)',
    amountNaira: 35000,
    method: 'School Bursary Cash (Demo)',
    date: '2026-10-04',
    recordedBy: 'Mr. Onyeka Madu (Bursar)',
  },
];

export const DEMO_ANNOUNCEMENTS: SchoolAnnouncement[] = [
  {
    id: 'ann-1',
    title: 'First Term Examination & 40/60 Continuous Assessment Compilation',
    date: '2026-11-24',
    audience: 'All Parents & Staff',
    summary:
      'Parents are kindly reminded that First Term examinations run smoothly with 40% Continuous Assessment and 60% Examination weighting. Report cards will be ready before Christmas break.',
  },
  {
    id: 'ann-2',
    title: 'PTA General Meeting — Oroma Etiti Anam Main Hall',
    date: '2026-12-05',
    audience: 'All Parents & Staff',
    summary:
      'All parents and guardians are invited to the end-of-term PTA meeting at 10:00 AM prompt to review infrastructure upgrades and second-term calendar.',
  },
  {
    id: 'ann-3',
    title: 'JSS 3 & SSS 3 Extra Tutorial Clinic Schedule',
    date: '2026-11-18',
    audience: 'Secondary',
    summary:
      'Afternoon revision clinics for BECE, WAEC, and NECO candidates hold Mondays through Thursdays from 2:30 PM to 4:00 PM.',
  },
];

export const DEMO_NEWS_EVENTS: NewsEventItem[] = [
  {
    id: 'news-1',
    title: 'Annual Inter-House Sports & Cultural Day Celebrated in Grand Style',
    category: 'Cultural & Sports',
    date: 'November 14, 2026',
    summary:
      'Navy House and Gold House competed across track relays, march-past parades, and traditional Anam cultural dances before cheering parents and community elders.',
    imageUrl: IMAGE_ASSETS.culturalSports,
  },
  {
    id: 'news-2',
    title: 'New Modern Science Laboratory Commissioned for Secondary Section',
    category: 'Academics',
    date: 'October 22, 2026',
    summary:
      'Senior Secondary students now enjoy dedicated apparatus for Physics, Chemistry, and Biology practicals in preparation for WAEC and NECO examinations.',
    imageUrl: IMAGE_ASSETS.secondaryLab,
  },
  {
    id: 'news-3',
    title: 'Early Literacy & Phonics Workshop for Nursery and Primary Teachers',
    category: 'Academics',
    date: 'September 29, 2026',
    summary:
      'Our early-years teaching team completed a refresher workshop on interactive phonics and Montessori numeracy tools.',
    imageUrl: IMAGE_ASSETS.nurseryPrimary,
  },
  {
    id: 'news-4',
    title: '2026/2027 Entrance Screening Dates Announced for New Intakes',
    category: 'Admissions',
    date: 'September 10, 2026',
    summary:
      'Prospective families across Oroma Etiti Anam and neighbouring communities can now submit admission enquiries online or collect forms at the school bursary.',
    imageUrl: IMAGE_ASSETS.heroCampus,
  },
];

export const DEMO_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Main Academic Block & Courtyard',
    category: 'Campus',
    caption: 'Students arriving for morning assembly at Zoe’s International School, Oroma Etiti Anam.',
    imageUrl: IMAGE_ASSETS.heroCampus,
  },
  {
    id: 'gal-2',
    title: 'Montessori & Primary Reading Session',
    category: 'Classroom',
    caption: 'Guided reading and tactile numeracy learning in our sunlit Nursery & Primary wing.',
    imageUrl: IMAGE_ASSETS.nurseryPrimary,
  },
  {
    id: 'gal-3',
    title: 'Secondary Science Practicals',
    category: 'Science & ICT',
    caption: 'Microscopy and titration practicals building confident future scientists and engineers.',
    imageUrl: IMAGE_ASSETS.secondaryLab,
  },
  {
    id: 'gal-4',
    title: 'Navy House vs Gold House Sports Day',
    category: 'Sports & Culture',
    caption: 'Team spirit, discipline, and community celebration during our annual Inter-House Sports Day.',
    imageUrl: IMAGE_ASSETS.culturalSports,
  },
];

export const DEMO_CLASSES: ClassArm[] = [
  { id: 'cls-1', name: 'Creche & Pre-Nursery', section: 'Nursery', formTeacher: 'Mrs. Uju Nweke (Demo)', capacity: 20, enrolledDemoCount: 15, subjectsCount: 5 },
  { id: 'cls-2', name: 'Nursery 1 & 2', section: 'Nursery', formTeacher: 'Mrs. Chidinma Okonkwo (Demo)', capacity: 25, enrolledDemoCount: 18, subjectsCount: 6 },
  { id: 'cls-3', name: 'Primary 1 – 3', section: 'Primary', formTeacher: 'Miss Amara Oguejiofor (Demo)', capacity: 30, enrolledDemoCount: 24, subjectsCount: 9 },
  { id: 'cls-4', name: 'Primary 4 – 6', section: 'Primary', formTeacher: 'Mr. Chukwuma Nnadi (Demo)', capacity: 30, enrolledDemoCount: 26, subjectsCount: 10 },
  { id: 'cls-5', name: 'JSS 1 – JSS 3', section: 'Secondary', formTeacher: 'Mr. Emeka Nwosu (Demo)', capacity: 35, enrolledDemoCount: 28, subjectsCount: 12 },
  { id: 'cls-6', name: 'SSS 1 – SSS 3', section: 'Secondary', formTeacher: 'Miss Ifeoma Obi (Demo)', capacity: 30, enrolledDemoCount: 22, subjectsCount: 11 },
];
