import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  FileCheck2,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { IMAGE_ASSETS } from '../../data/demoData';
import type {
  AcademicSection,
  AdmissionApplication,
  GalleryItem,
  NewsEventItem,
  PortalRole,
  SchoolAnnouncement,
  SiteContentConfig,
  StaffProfile,
} from '../../types/school';
import { ResilientImage } from '../ui/ResilientImage';
import { SchoolCrest } from '../ui/SchoolCrest';

interface PublicWebsiteProps {
  siteConfig: SiteContentConfig;
  staff: StaffProfile[];
  newsEvents: NewsEventItem[];
  gallery: GalleryItem[];
  announcements: SchoolAnnouncement[];
  onOpenPortal: (role: PortalRole) => void;
  onAddApplication: (application: AdmissionApplication) => void;
}

const ACADEMIC_DETAILS: Record<
  AcademicSection,
  {
    title: string;
    ageRange: string;
    classes: string[];
    overview: string;
    highlights: string[];
    image: string;
    imageAlt: string;
  }
> = {
  Nursery: {
    title: 'Early Years & Nursery Wing',
    ageRange: 'Ages 2 – 5 Years',
    classes: ['Creche', 'Pre-Nursery', 'Nursery 1', 'Nursery 2'],
    overview:
      'A warm, structured Montessori-inspired foundation in Oroma Etiti Anam focused on phonics, early numeracy, social habits, motor coordination, and joyful discovery.',
    highlights: [
      'Jolly Phonics literacy & guided picture reading',
      'Hands-on Montessori counting & sensorial trays',
      'Clean, ventilated classrooms with attentive caregivers',
      'Daily health, hygiene, and character formation habits',
    ],
    image: IMAGE_ASSETS.nurseryPrimary,
    imageAlt: 'Young Nigerian nursery and primary pupils reading together in uniform',
  },
  Primary: {
    title: 'Primary Education (Basic 1–6)',
    ageRange: 'Ages 6 – 11 Years',
    classes: ['Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5', 'Primary 6'],
    overview:
      'Rigorous foundational mastery in English Studies, Mathematics, Basic Science & Technology, Civic Values, and Igbo Language preparing pupils for top secondary placement.',
    highlights: [
      'Weekly spelling, mental arithmetic, and reading clinics',
      '40 marks Continuous Assessment + 60 marks Examination',
      'Practical computer appreciation & creative arts',
      'Common Entrance & Junior Secondary transition coaching',
    ],
    image: IMAGE_ASSETS.nurseryPrimary,
    imageAlt: 'Primary pupils engaged in classroom numeracy and reading activities',
  },
  Secondary: {
    title: 'Junior & Senior Secondary (JSS 1–3 & SSS 1–3)',
    ageRange: 'Ages 11 – 17 Years',
    classes: ['JSS 1', 'JSS 2', 'JSS 3', 'SSS 1', 'SSS 2', 'SSS 3'],
    overview:
      'Comprehensive Junior and Senior Secondary streams (Science, Arts, and Commercial) built for academic excellence in BECE, WAEC, NECO, and JAMB UTME.',
    highlights: [
      'Equipped Physics, Chemistry, Biology & Agricultural Science practicals',
      'Dedicated Mathematics & English mastery clinics',
      'Digital literacy, debate society, and leadership prefectship',
      'Structured 40% CA and 60% Examination transparent grading',
    ],
    image: IMAGE_ASSETS.secondaryLab,
    imageAlt: 'Secondary school students performing microscope experiments in science laboratory',
  },
};

export const PublicWebsite: React.FC<PublicWebsiteProps> = ({
  siteConfig,
  staff,
  newsEvents,
  gallery,
  announcements,
  onOpenPortal,
  onAddApplication,
}) => {
  const [activeAcademic, setActiveAcademic] = useState<AcademicSection>('Nursery');
  const [staffFilter, setStaffFilter] = useState<'All' | 'Management' | 'Nursery & Primary' | 'Secondary'>('All');
  const [newsFilter, setNewsFilter] = useState<'All' | NewsEventItem['category']>('All');
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);

  // Admission Application Form State
  const [pupilName, setPupilName] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female'>('Female');
  const [targetSection, setTargetSection] = useState<AcademicSection>('Primary');
  const [targetClass, setTargetClass] = useState('Primary 1');
  const [previousSchool, setPreviousSchool] = useState('');
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [address, setAddress] = useState('');
  const [admissionSubmitted, setAdmissionSubmitted] = useState<AdmissionApplication | null>(null);
  const [admissionError, setAdmissionError] = useState('');

  // Quick Enquiry Form State
  const [enquiryName, setEnquiryName] = useState('');
  const [enquiryPhone, setEnquiryPhone] = useState('');
  const [enquiryTopic, setEnquiryTopic] = useState('Admissions & School Fees');
  const [enquiryMessage, setEnquiryMessage] = useState('');
  const [enquirySent, setEnquirySent] = useState(false);

  const filteredStaff =
    staffFilter === 'All' ? staff : staff.filter((member) => member.department === staffFilter);

  const filteredNews =
    newsFilter === 'All' ? newsEvents : newsEvents.filter((item) => item.category === newsFilter);

  const handleSectionChange = (sec: AcademicSection) => {
    setTargetSection(sec);
    if (sec === 'Nursery') setTargetClass('Nursery 1');
    if (sec === 'Primary') setTargetClass('Primary 1');
    if (sec === 'Secondary') setTargetClass('JSS 1');
  };

  const handleAdmissionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAdmissionError('');

    if (!pupilName.trim() || !parentName.trim() || !parentPhone.trim() || !dob) {
      setAdmissionError('Please fill in the pupil name, date of birth, parent name, and phone number.');
      return;
    }

    const refId = `ZIS-ADM-${Math.floor(100000 + Math.random() * 900000)}`;
    const newApp: AdmissionApplication = {
      referenceId: refId,
      submittedAt: new Date().toLocaleDateString('en-NG', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      pupilName: pupilName.trim(),
      dateOfBirth: dob,
      gender,
      targetSection,
      targetClass,
      previousSchool: previousSchool.trim() || 'First School Entry',
      parentName: parentName.trim(),
      parentPhone: parentPhone.trim(),
      parentEmail: parentEmail.trim() || 'Not provided',
      residentialAddress: address.trim() || 'Oroma Etiti Anam',
      status: 'Preview Recorded (Stage 1 Demo)',
    };

    onAddApplication(newApp);
    setAdmissionSubmitted(newApp);
    setPupilName('');
    setDob('');
    setPreviousSchool('');
    setParentName('');
    setParentPhone('');
    setParentEmail('');
    setAddress('');
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiryName.trim() || !enquiryPhone.trim() || !enquiryMessage.trim()) return;
    setEnquirySent(true);
    setEnquiryName('');
    setEnquiryPhone('');
    setEnquiryMessage('');
  };

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    `Hello ${siteConfig.schoolName}, I would like to make an enquiry about admissions for the ${siteConfig.currentSession}.`
  )}`;

  const currentAcademic = ACADEMIC_DETAILS[activeAcademic];

  return (
    <main className="bg-slate-50 text-slate-900">
      {/* Live School Notice Strip (No-Code Admin Editable) */}
      <div className="bg-navy-950 text-white border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-gold-400">{siteConfig.currentSession}</span>
            <span className="text-slate-400" aria-hidden="true">·</span>
            <span className="text-slate-200">{siteConfig.admissionsNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => onOpenPortal('admin')}
            className="text-left sm:text-right text-gold-300 hover:text-gold-200 font-medium underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Stage 1 Preview · Portal Hub
          </button>
        </div>
      </div>

      {/* 1. HERO & WELCOME SECTION */}
      <section id="home" className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-5">
                <SchoolCrest className="w-11 h-11 shrink-0" />
                <div className="text-xs sm:text-sm text-slate-600 leading-snug">
                  <p className="font-semibold text-navy-900">Motto: {siteConfig.motto}</p>
                  <p>{siteConfig.locationLine}</p>
                </div>
              </div>

              <h1
                className="font-display font-bold text-navy-950 tracking-tight leading-[1.1] mb-5"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.5rem)', textWrap: 'balance' }}
              >
                {siteConfig.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl">
                {siteConfig.heroSubtext}
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-8">
                <a
                  href="#admissions"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-xs"
                >
                  Apply for Admission
                  <ArrowRight className="w-4 h-4 text-gold-400" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenPortal('results')}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 bg-gold-400 hover:bg-gold-300 text-navy-950 font-semibold text-sm rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Check Student Results
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 bg-white hover:bg-slate-50 text-navy-900 border border-slate-300 font-medium text-sm rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-700" />
                  WhatsApp Enquiry
                </a>
              </div>

              <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600">
                <span>Nursery, Primary & Secondary</span>
                <span aria-hidden="true">·</span>
                <span>40% CA / 60% Exam Standard</span>
                <span aria-hidden="true">·</span>
                <span>Next Resumption: {siteConfig.nextResumptionDate}</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-2xl overflow-hidden border border-slate-200 bg-navy-900">
                <ResilientImage
                  src={IMAGE_ASSETS.heroCampus}
                  alt="Zoe's International School campus in Oroma Etiti Anam, Anambra West LGA"
                  fallbackTitle="Zoe's International School Campus · Oroma Etiti Anam"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent flex items-end p-6">
                  <div className="text-white">
                    <p className="text-xs font-medium text-gold-300 mb-1">
                      Oroma Etiti Anam · Anambra West LGA
                    </p>
                    <p className="font-display text-lg sm:text-xl font-semibold">
                      A disciplined, serene learning campus built for academic excellence.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Key Facts Strip below Hero Split */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-slate-200">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs font-medium text-slate-500 mb-1">Academic Wings</p>
              <p className="font-display text-xl sm:text-2xl font-bold text-navy-900 tabular-nums">
                3 Sections
              </p>
              <p className="text-xs text-slate-600 mt-1">Nursery · Primary · Secondary</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs font-medium text-slate-500 mb-1">Assessment Structure</p>
              <p className="font-display text-xl sm:text-2xl font-bold text-navy-900 tabular-nums">
                40 CA + 60 Exam
              </p>
              <p className="text-xs text-slate-600 mt-1">100 marks transparent grading</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs font-medium text-slate-500 mb-1">External Exams</p>
              <p className="font-display text-xl sm:text-2xl font-bold text-navy-900">
                BECE · WAEC · NECO
              </p>
              <p className="text-xs text-slate-600 mt-1">Structured science & arts prep</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs font-medium text-slate-500 mb-1">Digital Portals</p>
              <p className="font-display text-xl sm:text-2xl font-bold text-navy-900">
                4 Role Portals
              </p>
              <p className="text-xs text-slate-600 mt-1">Results · Parent · Teacher · Admin</p>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK PORTAL ACCESS STRIP */}
      <section className="bg-navy-900 text-white py-10 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-gold-400 mb-1">
                School Management System · Stage 1 Interactive Preview
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Dedicated Portals for Students, Parents, Teachers & Administrators
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md">
              Explore every dashboard workflow using clearly labelled demonstration records before
              live database and payment activation in Stage 2.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                role: 'results' as PortalRole,
                title: 'Student Results Portal',
                desc: 'Verify terminal report cards with CA (40) + Exam (60) scores and print slips.',
                icon: FileCheck2,
                cta: 'Open Results Portal',
              },
              {
                role: 'parent' as PortalRole,
                title: 'Parent Portal',
                desc: 'Track children’s academic progress, termly fee invoices, and school notices.',
                icon: Users,
                cta: 'Open Parent Portal',
              },
              {
                role: 'teacher' as PortalRole,
                title: 'Teacher Dashboard',
                desc: 'Enter Continuous Assessment (0–40) and Examination (0–60) marks per subject.',
                icon: BookOpen,
                cta: 'Open Teacher Portal',
              },
              {
                role: 'admin' as PortalRole,
                title: 'Administrator Dashboard',
                desc: 'Manage students, staff, classes, fees, site content, and Stage 2 architecture.',
                icon: ShieldCheck,
                cta: 'Open Admin Console',
              },
            ].map((portal) => {
              const Icon = portal.icon;
              return (
                <button
                  key={portal.role}
                  type="button"
                  onClick={() => onOpenPortal(portal.role)}
                  className="text-left p-5 rounded-xl bg-navy-800/70 hover:bg-navy-800 border border-navy-700 hover:border-gold-400/70 transition-colors flex flex-col justify-between gap-4 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-gold-400/15 border border-gold-400/30 flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5 text-gold-400" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white mb-1.5">
                      {portal.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{portal.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400 group-hover:text-gold-300">
                    {portal.cta}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. ABOUT THE SCHOOL, VISION, MISSION & HISTORY */}
      <section id="about" className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-gold-600 mb-1">About Zoe’s International School</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Rooted in Oroma Etiti Anam, Building Sound Minds for Tomorrow
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200">
                <h3 className="font-display text-xl font-bold text-navy-900 mb-3">
                  Our Founding Story & Heritage
                </h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Established in Oroma Etiti Anam, Anambra West Local Government Area of Anambra State,
                  Zoe’s International School was born from a clear conviction: families in Anam deserve
                  international-quality Nursery, Primary, and Secondary education right in their own
                  community without compromising discipline, moral upbringing, or modern technology.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Guided by our enduring motto, <strong className="text-navy-900">“Producing Sound Minds”</strong>,
                  we combine the Nigerian Federal Ministry of Education curriculum with structured phonics,
                  practical science instruction, Igbo cultural pride, and accountable termly assessment.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200">
                  <p className="text-xs font-semibold text-gold-600 mb-2">Our Vision</p>
                  <h3 className="font-display text-lg font-bold text-navy-900 mb-2">
                    A Beacon of Intellectual & Moral Excellence
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    To raise confident, God-fearing, and intellectually sound young leaders in Anambra
                    West LGA who excel in national examinations and contribute positively to society.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-200">
                  <p className="text-xs font-semibold text-gold-600 mb-2">Our Mission</p>
                  <h3 className="font-display text-lg font-bold text-navy-900 mb-2">
                    Holistic Learning & Sound Character
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    To deliver attentive classroom instruction, hands-on science and digital skills,
                    and transparent parent-teacher collaboration across Nursery, Primary, and Secondary wings.
                  </p>
                </div>
              </div>
            </div>

            {/* Principal's Welcome Note */}
            <div className="lg:col-span-5 bg-navy-900 text-white p-6 sm:p-8 rounded-2xl border border-navy-800">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-20 h-20 rounded-xl overflow-hidden border-2 border-gold-400 shrink-0">
                  <ResilientImage
                    src={IMAGE_ASSETS.principalPortrait}
                    alt="School Principal portrait"
                    fallbackTitle="Principal"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gold-400">Principal’s Welcome</p>
                  <h3 className="font-display text-lg font-bold">Dr. Mrs. Ngozi Uchechukwu</h3>
                  <p className="text-xs text-slate-300">Principal (Demonstration Profile)</p>
                </div>
              </div>
              <blockquote className="text-sm sm:text-base text-slate-200 leading-relaxed mb-5">
                “Every child entrusted to Zoe’s International School is known by name, mentored in
                discipline, and challenged to think clearly. Whether in Nursery phonics or Senior
                Secondary science practicals, our focus remains singular: producing sound minds.”
              </blockquote>
              <div className="pt-4 border-t border-navy-700 grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="font-display text-lg font-bold text-gold-400">Integrity</p>
                  <p className="text-xs text-slate-300">Moral Core</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-gold-400">Diligence</p>
                  <p className="text-xs text-slate-300">Study Culture</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-gold-400">Service</p>
                  <p className="text-xs text-slate-300">Anam Pride</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. NURSERY, PRIMARY AND SECONDARY ACADEMIC SECTIONS */}
      <section id="academics" className="py-14 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-sm font-semibold text-gold-600 mb-1">Academic Structure</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Nursery, Primary & Secondary Programmes
              </h2>
            </div>

            {/* Interactive Segmented Control */}
            <div
              className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 self-start lg:self-auto"
              role="tablist"
              aria-label="Academic Sections"
            >
              {(['Nursery', 'Primary', 'Secondary'] as AcademicSection[]).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  role="tab"
                  aria-selected={activeAcademic === sec}
                  onClick={() => setActiveAcademic(sec)}
                  className={`min-h-[40px] px-4 sm:px-5 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    activeAcademic === sec
                      ? 'bg-navy-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  {sec} Section
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-slate-50 p-5 sm:p-8 rounded-2xl border border-slate-200">
            <div className="lg:col-span-6">
              <div className="h-64 sm:h-80 lg:h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-200">
                <ResilientImage
                  src={currentAcademic.image}
                  alt={currentAcademic.imageAlt}
                  fallbackTitle={currentAcademic.title}
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 mb-2">
                  <span className="text-navy-900 font-semibold">{activeAcademic} Wing</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentAcademic.ageRange}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-navy-950 mb-3">
                  {currentAcademic.title}
                </h3>

                <p className="text-slate-600 leading-relaxed mb-5">{currentAcademic.overview}</p>

                <div className="mb-5">
                  <p className="text-xs font-semibold text-slate-500 mb-2">Classes Offered</p>
                  <div className="flex flex-wrap gap-2">
                    {currentAcademic.classes.map((cls) => (
                      <span
                        key={cls}
                        className="px-3 py-1.5 text-xs font-semibold text-navy-900 bg-white border border-slate-200 rounded-md"
                      >
                        {cls}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {currentAcademic.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Explicit Assessment Structure Callout */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-navy-900">
                    Official Assessment Structure
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Continuous Assessment (CA): <strong className="tabular-nums">40 marks</strong> ·
                    Term Examination: <strong className="tabular-nums">60 marks</strong> · Total:{' '}
                    <strong className="tabular-nums">100 marks</strong>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenPortal('teacher')}
                  className="text-xs font-semibold text-navy-900 hover:text-gold-600 underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  Preview Marks Sheet
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. STAFF & MANAGEMENT PROFILES */}
      <section id="staff" className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-sm font-semibold text-gold-600 mb-1">
                Leadership & Faculty · Demonstration Directory
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight">
                Management & Teaching Staff
              </h2>
            </div>

            <div className="flex flex-wrap gap-1 p-1 bg-white rounded-xl border border-slate-200 self-start">
              {(['All', 'Management', 'Nursery & Primary', 'Secondary'] as const).map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setStaffFilter(dept)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    staffFilter === dept
                      ? 'bg-navy-900 text-white'
                      : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStaff.map((member) => (
              <article
                key={member.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start gap-4 mb-4">
                    {member.photoUrl ? (
                      <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-200 shrink-0">
                        <ResilientImage src={member.photoUrl} alt={member.name} />
                      </div>
                    ) : (
                      <div className="w-16 h-16 rounded-xl bg-navy-900 text-gold-400 font-display font-bold text-lg flex items-center justify-center shrink-0">
                        {member.name
                          .split(' ')
                          .slice(0, 2)
                          .map((n) => n[0])
                          .join('')}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-gold-600 mb-0.5">
                        {member.department} · {member.employmentStatus}
                      </p>
                      <h3 className="font-display text-lg font-bold text-navy-950 leading-snug">
                        {member.name}
                      </h3>
                      <p className="text-sm font-medium text-slate-700">{member.roleTitle}</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between gap-2">
                  <span className="truncate">{member.qualification}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ONLINE ADMISSION APPLICATION & ENQUIRY FORMS */}
      <section id="admissions" className="py-14 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-gold-600 mb-1">Admissions & Enquiries</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight mb-3"
              style={{ textWrap: 'balance' }}
            >
              Apply Online for {siteConfig.currentSession}
            </h2>
            <p className="text-slate-600">
              Complete the online admission form below or send an enquiry directly to the school
              office. Stage 1 preview saves your application locally in this browser session so the
              administrator can review the workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Admission Application Form */}
            <div className="lg:col-span-7 bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6 pb-4 border-b border-slate-200">
                <div>
                  <h3 className="font-display text-xl font-bold text-navy-950">
                    Online Admission Application Form
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Nursery · Primary · Junior & Senior Secondary
                  </p>
                </div>
                <span className="text-xs font-semibold text-navy-900">
                  {siteConfig.admissionsOpen ? 'Status: Open for Intake' : 'Status: Closed'}
                </span>
              </div>

              {admissionSubmitted ? (
                <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display text-lg font-bold text-navy-950">
                        Application Preview Recorded
                      </h4>
                      <p className="text-sm text-slate-600 mt-1">
                        Thank you, <strong>{admissionSubmitted.parentName}</strong>. Your
                        demonstration application for <strong>{admissionSubmitted.pupilName}</strong>{' '}
                        ({admissionSubmitted.targetClass}) has been logged locally for this Stage 1
                        preview.
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-sm space-y-1">
                    <p>
                      <span className="text-slate-500">Reference ID:</span>{' '}
                      <strong className="font-mono text-navy-900">
                        {admissionSubmitted.referenceId}
                      </strong>
                    </p>
                    <p>
                      <span className="text-slate-500">Notice:</span> Live online submission to the
                      school database will be enabled in Stage 2. You may view this entry inside the
                      Administrator Dashboard right now.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setAdmissionSubmitted(null)}
                      className="min-h-[44px] px-4 py-2 bg-navy-900 text-white text-sm font-semibold rounded-lg hover:bg-navy-800 transition-colors"
                    >
                      Submit Another Application
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenPortal('admin')}
                      className="min-h-[44px] px-4 py-2 bg-gold-400 text-navy-950 text-sm font-semibold rounded-lg hover:bg-gold-300 transition-colors"
                    >
                      View in Admin Dashboard
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAdmissionSubmit} className="space-y-4" noValidate>
                  {admissionError && (
                    <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
                      {admissionError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="adm-pupil" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Pupil / Student Full Name *
                      </label>
                      <input
                        id="adm-pupil"
                        type="text"
                        required
                        value={pupilName}
                        onChange={(e) => setPupilName(e.target.value)}
                        placeholder="e.g., Ebuka Chisom Okonkwo"
                        className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-2 focus:outline-navy-900"
                      />
                    </div>
                    <div>
                      <label htmlFor="adm-dob" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Date of Birth *
                      </label>
                      <input
                        id="adm-dob"
                        type="date"
                        required
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-2 focus:outline-navy-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="adm-gender" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Gender
                      </label>
                      <select
                        id="adm-gender"
                        value={gender}
                        onChange={(e) => setGender(e.target.value as 'Male' | 'Female')}
                        className="w-full min-h-[44px] px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-2 focus:outline-navy-900"
                      >
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="adm-section" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Academic Section
                      </label>
                      <select
                        id="adm-section"
                        value={targetSection}
                        onChange={(e) => handleSectionChange(e.target.value as AcademicSection)}
                        className="w-full min-h-[44px] px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-2 focus:outline-navy-900"
                      >
                        <option value="Nursery">Nursery</option>
                        <option value="Primary">Primary</option>
                        <option value="Secondary">Secondary</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="adm-class" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Class Applying For
                      </label>
                      <select
                        id="adm-class"
                        value={targetClass}
                        onChange={(e) => setTargetClass(e.target.value)}
                        className="w-full min-h-[44px] px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-2 focus:outline-navy-900"
                      >
                        {ACADEMIC_DETAILS[targetSection].classes.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="adm-prev" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Previous School Attended (if transferring)
                    </label>
                    <input
                      id="adm-prev"
                      type="text"
                      value={previousSchool}
                      onChange={(e) => setPreviousSchool(e.target.value)}
                      placeholder="Leave blank for first-time Nursery entry"
                      className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-2 focus:outline-navy-900"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="adm-parent" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Parent / Guardian Full Name *
                      </label>
                      <input
                        id="adm-parent"
                        type="text"
                        required
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder="e.g., Mr. Ikechukwu Nnaji"
                        className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-2 focus:outline-navy-900"
                      />
                    </div>
                    <div>
                      <label htmlFor="adm-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Parent Phone / WhatsApp *
                      </label>
                      <input
                        id="adm-phone"
                        type="tel"
                        required
                        value={parentPhone}
                        onChange={(e) => setParentPhone(e.target.value)}
                        placeholder="e.g., 0803 000 0000"
                        className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-2 focus:outline-navy-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="adm-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Email Address (optional)
                      </label>
                      <input
                        id="adm-email"
                        type="email"
                        value={parentEmail}
                        onChange={(e) => setParentEmail(e.target.value)}
                        placeholder="parent@example.com"
                        className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-2 focus:outline-navy-900"
                      />
                    </div>
                    <div>
                      <label htmlFor="adm-addr" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Residential Community / Address
                      </label>
                      <input
                        id="adm-addr"
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Oroma Etiti Anam / Anambra West"
                        className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-2 focus:outline-navy-900"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                      Stage 1 Demo: Application is stored locally in your browser preview.
                    </p>
                    <button
                      type="submit"
                      className="min-h-[44px] px-6 py-2.5 bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      Submit Application Preview
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* General Enquiry Form & Admission Checklist */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-navy-900 text-white p-6 rounded-2xl border border-navy-800">
                <h3 className="font-display text-lg font-bold mb-3">
                  Admission Requirements at a Glance
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <Award className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <span>2 recent passport photographs of the pupil or student.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Award className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <span>Photocopy of birth certificate or immunization card (Nursery/Primary).</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Award className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <span>Most recent term result / transfer certificate for transfer students.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Award className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <span>Diagnostic placement assessment in English & Mathematics.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h3 className="font-display text-lg font-bold text-navy-950 mb-1">
                  Quick Enquiry Form
                </h3>
                <p className="text-xs text-slate-600 mb-4">
                  Ask about tuition schedules, school bus routes, or transfer placement.
                </p>

                {enquirySent ? (
                  <div className="bg-white p-4 rounded-xl border border-slate-200 text-sm space-y-2">
                    <p className="font-semibold text-navy-900">Enquiry Logged (Stage 1 Demo)</p>
                    <p className="text-slate-600">
                      For immediate assistance in real time, please use the direct WhatsApp Enquiry
                      link in the Contact section below.
                    </p>
                    <button
                      type="button"
                      onClick={() => setEnquirySent(false)}
                      className="text-xs font-semibold text-navy-900 underline underline-offset-4"
                    >
                      Send another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleEnquirySubmit} className="space-y-3">
                    <input
                      type="text"
                      required
                      value={enquiryName}
                      onChange={(e) => setEnquiryName(e.target.value)}
                      placeholder="Your Full Name *"
                      aria-label="Your Full Name"
                      className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-slate-300 rounded-lg text-sm"
                    />
                    <input
                      type="tel"
                      required
                      value={enquiryPhone}
                      onChange={(e) => setEnquiryPhone(e.target.value)}
                      placeholder="Phone Number *"
                      aria-label="Phone Number"
                      className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-slate-300 rounded-lg text-sm"
                    />
                    <select
                      value={enquiryTopic}
                      onChange={(e) => setEnquiryTopic(e.target.value)}
                      aria-label="Enquiry Topic"
                      className="w-full min-h-[44px] px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
                    >
                      <option>Admissions & School Fees</option>
                      <option>Nursery & Primary Placement</option>
                      <option>Secondary WAEC/NECO Transfer</option>
                      <option>General School Information</option>
                    </select>
                    <textarea
                      rows={3}
                      required
                      value={enquiryMessage}
                      onChange={(e) => setEnquiryMessage(e.target.value)}
                      placeholder="Write your question here..."
                      aria-label="Enquiry Message"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm"
                    />
                    <button
                      type="submit"
                      className="w-full min-h-[44px] px-4 py-2.5 bg-gold-400 hover:bg-gold-300 text-navy-950 font-semibold text-sm rounded-lg transition-colors"
                    >
                      Send Enquiry Preview
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SCHOOL NEWS, EVENTS & PHOTO GALLERY */}
      <section id="news" className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-sm font-semibold text-gold-600 mb-1">
                Campus Life · Demonstration Highlights
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight">
                School News, Events & Photo Gallery
              </h2>
            </div>

            <div className="flex flex-wrap gap-1 p-1 bg-white rounded-xl border border-slate-200 self-start">
              {(['All', 'Academics', 'Cultural & Sports', 'Admissions'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setNewsFilter(cat)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    newsFilter === cat
                      ? 'bg-navy-900 text-white'
                      : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* News Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredNews.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col"
                >
                  <div className="h-48 overflow-hidden bg-navy-900">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.title}
                      fallbackTitle={item.title}
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                        <span className="font-semibold text-gold-600">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.date}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-navy-950 leading-snug mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Notice Board & Upcoming Events */}
            <aside className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="font-display text-lg font-bold text-navy-950">
                  Official Notice Board
                </h3>
                <Calendar className="w-4 h-4 text-gold-600" />
              </div>
              <div className="space-y-4">
                {announcements.map((ann) => (
                  <div key={ann.id} className="pb-4 border-b border-slate-100 last:border-b-0 last:pb-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                      <span>{ann.date}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-navy-900">{ann.audience}</span>
                    </div>
                    <h4 className="font-semibold text-sm text-navy-950 mb-1">{ann.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{ann.summary}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>

          {/* Photo Gallery Strip */}
          <div className="mt-12">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-2xl font-bold text-navy-950">Campus Photo Gallery</h3>
              <p className="text-xs sm:text-sm text-slate-500">Tap any photo to enlarge</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {gallery.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setSelectedGalleryItem(photo)}
                  className="group text-left bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-navy-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
                >
                  <div className="h-44 overflow-hidden">
                    <ResilientImage
                      src={photo.imageUrl}
                      alt={photo.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3.5">
                    <p className="text-xs font-medium text-gold-600 mb-0.5">{photo.category}</p>
                    <p className="text-sm font-semibold text-navy-950 truncate">{photo.title}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONTACT INFORMATION & WHATSAPP ENQUIRY LINK */}
      <section id="contact" className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-navy-950 text-white p-6 sm:p-10 rounded-2xl flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-semibold text-gold-400 mb-2">
                  Visit or Reach the School Office
                </p>
                <h2 className="font-display text-3xl font-bold mb-4">
                  Contact Zoe’s International School
                </h2>
                <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
                  Our administrative office welcomes parents, guardians, and prospective families
                  seeking admissions, academic guidance, or fee schedule clarifications.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Campus Address</p>
                    <p className="text-slate-300 mt-0.5">
                      Oroma Etiti Anam, Anambra West LGA, Anambra State, Nigeria
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Office Hours</p>
                    <p className="text-slate-300 mt-0.5">Mon – Fri: 7:30 AM – 3:30 PM (WAT)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Telephone</p>
                    <p className="text-slate-300 mt-0.5 tabular-nums">{siteConfig.officePhone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Official Email</p>
                    <p className="text-slate-300 mt-0.5 break-all">{siteConfig.officeEmail}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-navy-800 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 bg-gold-400 hover:bg-gold-300 text-navy-950 font-semibold text-sm rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp (Enquiry)
                </a>
                <span className="text-xs text-slate-400">
                  Demo contact number — editable without coding inside Admin Settings.
                </span>
              </div>
            </div>

            {/* Easy Admin & Portal Readiness Card */}
            <div className="lg:col-span-5 bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 flex flex-col justify-between gap-6">
              <div>
                <div className="w-11 h-11 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center mb-4">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl font-bold text-navy-950 mb-2">
                  Built for School Staff Without Coding Knowledge
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  The school administrator can update announcements, resumption dates, admission
                  status, and WhatsApp contact details using simple plain-English forms inside the
                  Administrator Dashboard.
                </p>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0" />
                    <span>Stage 1: Public site + 4 Management Dashboards (Demo Data)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0" />
                    <span>Stage 2 Ready: Secure Auth, Database & Online Payments</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenPortal('admin')}
                className="w-full min-h-[44px] px-5 py-3 bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm rounded-lg transition-colors"
              >
                Open Administrator Dashboard
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* QUIET FOOTER */}
      <footer className="bg-navy-950 text-slate-300 border-t border-navy-900 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <SchoolCrest className="w-9 h-9 shrink-0" />
            <div>
              <p className="font-display text-base font-bold text-white">
                {siteConfig.schoolName}
              </p>
              <p className="text-xs text-slate-400">
                {siteConfig.motto} · Oroma Etiti Anam, Anambra West LGA, Anambra State
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#academics" className="hover:text-white transition-colors">
              Academics
            </a>
            <a href="#admissions" className="hover:text-white transition-colors">
              Admissions
            </a>
            <button
              type="button"
              onClick={() => onOpenPortal('results')}
              className="text-gold-400 hover:text-gold-300 font-medium"
            >
              Results Portal
            </button>
            <button
              type="button"
              onClick={() => onOpenPortal('parent')}
              className="hover:text-white transition-colors"
            >
              Parent Portal
            </button>
          </div>
        </div>
      </footer>

      {/* Gallery Lightbox Modal */}
      {selectedGalleryItem && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedGalleryItem.title}
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden border border-slate-200">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-gold-600">{selectedGalleryItem.category}</p>
                <h3 className="font-display font-bold text-navy-950">
                  {selectedGalleryItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGalleryItem(null)}
                className="w-10 h-10 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-700"
                aria-label="Close photo preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="h-72 sm:h-96 bg-slate-900">
              <ResilientImage
                src={selectedGalleryItem.imageUrl}
                alt={selectedGalleryItem.title}
              />
            </div>
            <div className="p-4 text-sm text-slate-600">{selectedGalleryItem.caption}</div>
          </div>
        </div>
      )}
    </main>
  );
};
