export type StationId = 'hero' | 'works' | 'about' | 'contact';

export type DomainFamily = 'all' | 'ml-nlp' | 'forecasting-tabular' | 'data-eng-bi';

export type StudyStatus = 'completed' | 'in-progress' | 'placeholder';

export interface ProjectStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  domain: string;
  domainFamily: Exclude<DomainFamily, 'all'>;
  status: StudyStatus;
  statusLabel: string;
  headlineMetric: string | null;
  datasetScale: string | null;
  summary: string;
  pipeline: string[];
  tags: string[];
  problemStatement: string;
  datasetNotes: string;
  preprocessingNotes?: string[];
  edaNotes?: string[];
  methodologyNotes: string[];
  validationAndMetrics: string[];
  visualizationNotes?: string[];
  findingsNotes?: string[];
  limitationsAndTradeoffs: string[];
  coverImage: string | null;
  repoUrl: string | null;
  liveUrl: string | null;
}

export interface EducationSlot {
  id: string;
  institution: string;
  degree: string;
  location: string;
  period: string;
  enrollmentStatus: string;
  status: 'verified' | 'placeholder';
  notes: string | null;
}

export interface CredentialSlot {
  id: string;
  issuer: string;
  title: string;
  date: string | null;
  verifyId: string | null;
  verifyUrl: string | null;
  status: 'verified' | 'reported' | 'placeholder';
}

export type SkillCategoryIcon = 'code' | 'database' | 'chart' | 'brain';

export interface SkillGroup {
  category: string;
  icon: SkillCategoryIcon;
  items: string[];
}

export interface ProfileData {
  name: string;
  subRole: string;
  secondaryFocus: string;
  locationLabel: string;
  availability: string;
  tagline: string;
  aboutIntro: string;
  email: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  kaggleOrScholarUrl: string | null;
  resumePdfPath: string | null;
  portraitImage: string | null;
}

export interface PortfolioData {
  profile: ProfileData;
  projects: ProjectStudy[];
  education: EducationSlot[];
  credentials: CredentialSlot[];
  skills: SkillGroup[];
}
