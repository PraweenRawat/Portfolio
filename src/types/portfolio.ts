export type StationId = 'hero' | 'works' | 'about' | 'contact';

export type HeroVisualMode = 'loss-surface' | 'vector-clusters' | 'attention-dag';

export type DomainFamily = 'all' | 'ml-nlp' | 'forecasting-tabular' | 'data-eng-bi';

export type StudyStatus = 'completed' | 'in-progress' | 'placeholder';

export type VisualVariant = 'manifold' | 'forecast' | 'pipeline' | 'embedding';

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
  visualVariant: VisualVariant;
  repoUrl: string | null;
  liveUrl: string | null;
  bentoSpan: 'wide' | 'standard';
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
  initials: string;
  roleHeadline: string;
  subRole: string;
  secondaryFocus: string;
  locationLabel: string;
  timezone: string;
  availability: string;
  tagline: string;
  aboutIntro: string;
  email: string | null;
  emailPlaceholderLabel: string;
  githubUrl: string | null;
  linkedinUrl: string | null;
  kaggleOrScholarUrl: string | null;
  resumePdfPath: string | null;
  portraitImage: string | null;
}

export interface MethodologyTile {
  eyebrow: string;
  title: string;
  principles: string[];
}

export interface PortfolioData {
  profile: ProfileData;
  rotatingFocusDisciplines: string[];
  projects: ProjectStudy[];
  methodologyTile: MethodologyTile;
  education: EducationSlot[];
  credentials: CredentialSlot[];
  skills: SkillGroup[];
}
