export interface OverviewStat {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  department: string;
  institution: string;
  summary: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
}

export interface DoctorProfile {
  name: string;
  title: string;
  role: string;
  department: string;
  hospital: string;
  city: string;
  state: string;
  country: string;
  address: string;
  hospitalAddress: string;
  email: string;
  phones: string[];
  portrait: string;
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  overviewStats: OverviewStat[];
  shortBio: string;
  fullBio: string[];
  experience: ExperienceItem[];
  education: EducationItem[];
  qualificationsAndMemberships: string[];
  clinicalSkills: string[];
  internationalExposure: {
    heading: string;
    caption: string;
    description: string;
    image: string;
  };
  consultationDetails: {
    institution: string;
    designation: string;
    note: string;
  };
}

export interface Publication {
  id: number;
  title: string;
  authors: string;
  journal: string;
  year: number;
  volumeIssue?: string;
  doi?: string;
  pmid?: string;
  pmcid?: string;
  url: string;
  featured: boolean;
}

export interface SpecialtyFAQ {
  q: string;
  a: string;
}

export interface Specialty {
  slug: string;
  title: string;
  shortTitle: string;
  featuredOnHome: boolean;
  homeOrder: number;
  cardSummary: string;
  image: string;
  imageCaption: string;
  intro: string;
  symptoms: string[];
  causes: string[];
  diagnosis: string[];
  treatmentOptions: string[];
  recovery: string;
  faqs: SpecialtyFAQ[];
  imageExists?: boolean;
}

export interface ResearchData {
  dissertation: {
    degree: string;
    institution: string;
    title: string;
  };
  ongoingResearch: {
    id: number;
    title: string;
    area: string;
    status: string;
  }[];
  conferencePresentations: {
    id: number;
    title: string;
    conference: string;
    year: number;
    location: string;
    scope: string;
  }[];
  academicActivities: {
    title: string;
    location: string;
    year: string;
    role: string;
  }[];
  teachingExperience: string[];
}

export type GalleryCategory =
  | "Professional Gallery"
  | "International Fellowship"
  | "Academic Activities"
  | "Conference Presentations";

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  title: string;
  caption: string;
  image: string;
  available: boolean;
  featured?: boolean;
  placeholderNote?: string;
}
