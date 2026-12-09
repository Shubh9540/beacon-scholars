export interface NavLink {
  id: string;
  label: string;
  href: string;
  children?: NavLink[];
}

export interface HeaderData {
  logo: string;
  logoAlt: string;
  navLinks: NavLink[];
  ctaLabel: string;
  ctaHref: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

export interface HeroData {
  eyebrow: string;
  headlineWhite: string;
  headlineAccent: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  image: string;
  imageAlt: string;
  highlights: {
    id: string;
    value: string;
    label: string;
  }[];
}

export interface JourneyStep {
  id: string;
  stepNumber: string;
  icon: 'admissions' | 'mentorship' | 'labs' | 'career';
  title: string;
  description: string;
}

export interface JourneyData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  steps: JourneyStep[];
}

export interface AffiliationPartner {
  id: string;
  name: string;
  shortCode: string;
  category: string;
  recognition: string;
  description: string;
  websiteLabel: string;
  established: string;
  accreditationCode: string;
  fullDetails: string;
  benefits: string[];
}

export interface AffiliationsData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  detailLinkLabel: string;
  partners: AffiliationPartner[];
}

export interface AboutShowcaseItem {
  id: string;
  image: string;
  alt: string;
  styleLabel: string;
}

export interface AboutUsData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  highlightBrand: string;
  paragraph1: string;
  paragraph2: string;
  paragraph3?: string;
  ctaLabel: string;
  ctaHref: string;
  showcaseImages: AboutShowcaseItem[];
}

export interface ProgramItem {
  id: string;
  title: string;
  level: string;
  duration: string;
  affiliation: string;
  eligibility: string;
  description: string;
  overview: string;
  highlights: string[];
  careers: string[];
  image: string;
  alt: string;
}

export interface ServicesData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  viewAllLabel: string;
  viewAllHref: string;
  detailCtaLabel: string;
  items: ProgramItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  program: string;
  graduationYear: string;
  quote: string;
  highlight: string;
}

export interface TestimonialsData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  prevLabel: string;
  nextLabel: string;
  items: TestimonialItem[];
}

export interface WhyChooseFeature {
  id: string;
  icon: 'instructors' | 'styles' | 'batches' | 'supportive';
  title: string;
  description: string;
}

export interface WhyChooseUsData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  tagline: string;
  bullets: string[];
  centerImage: string;
  centerImageAlt: string;
  features: WhyChooseFeature[];
}

export interface CounterStat {
  id: string;
  icon: 'students' | 'instructors' | 'years' | 'awards';
  value: string;
  label: string;
}

export interface CounterData {
  stats: CounterStat[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  qualification: string;
  department: string;
  experience: string;
  image: string;
  alt: string;
  bio: string;
  officeHours: string;
  email: string;
  researchInterests: string[];
  coursesTaught: string[];
}

export interface TeamData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  detailLinkLabel: string;
  members: TeamMember[];
}

export interface VideoShowcaseData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  posterImage: string;
  posterAlt: string;
  videoUrl: string;
  modalTitle: string;
  playLabel: string;
  closeLabel: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  caption: string;
  category: string;
}

export interface GalleryData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  prevLabel: string;
  nextLabel: string;
  closeLabel: string;
  items: GalleryItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  items: FaqItem[];
}

export interface ContactData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  titleEnd: string;
  image: string;
  imageAlt: string;
  namePlaceholder: string;
  phonePlaceholder: string;
  emailPlaceholder: string;
  subjectPlaceholder: string;
  messagePlaceholder: string;
  submitLabel: string;
  successMessage: string;
  errorMessage: string;
}

export interface BreadcrumbPath {
  id: string;
  label: string;
  href?: string;
}

export interface PageBannerData {
  eyebrow: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  paths: BreadcrumbPath[];
}

export interface MissionVisionItem {
  id: string;
  title: string;
  description: string;
  points: string[];
}

export interface AboutPageData {
  banner: PageBannerData;
  missionVision: MissionVisionItem[];
  valuesTitle: string;
  valuesSubtitle: string;
  values: {
    id: string;
    title: string;
    description: string;
  }[];
}

export interface AdmissionsStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
}

export interface ScholarshipTier {
  id: string;
  title: string;
  criteria: string;
  benefit: string;
}

export interface AdmissionsPageData {
  banner: PageBannerData;
  stepsEyebrow: string;
  stepsTitle: string;
  stepsTitleAccent: string;
  steps: AdmissionsStep[];
  scholarshipsEyebrow: string;
  scholarshipsTitle: string;
  scholarshipsTitleAccent: string;
  scholarships: ScholarshipTier[];
}

export interface AffiliationsPageData {
  banner: PageBannerData;
  verificationTitle: string;
  verificationSubtitle: string;
  verificationPoints: string[];
  backToAffiliationsLabel: string;
  benefitsTitle: string;
  establishedLabel: string;
  codeLabel: string;
  categoryLabel: string;
  applyCtaLabel: string;
  applyCtaHref: string;
  notFoundTitle: string;
  notFoundSubtitle: string;
}

export interface ProgramsPageData {
  banner: PageBannerData;
  filterAllLabel: string;
  applyButtonLabel: string;
  backToProgramsLabel: string;
  affiliationLabel: string;
  durationLabel: string;
  eligibilityLabel: string;
  highlightsTitle: string;
  careersTitle: string;
  notFoundTitle: string;
  notFoundSubtitle: string;
}

export interface FacultyPageData {
  banner: PageBannerData;
  backToFacultyLabel: string;
  departmentLabel: string;
  experienceLabel: string;
  officeHoursLabel: string;
  emailLabel: string;
  researchTitle: string;
  coursesTitle: string;
  contactCtaLabel: string;
  contactCtaHref: string;
  notFoundTitle: string;
  notFoundSubtitle: string;
}

export interface CampusPageData {
  banner: PageBannerData;
  facilitiesTitle: string;
  facilitiesSubtitle: string;
  facilities: {
    id: string;
    title: string;
    description: string;
  }[];
}

export interface ContactPageData {
  banner: PageBannerData;
  officeHoursTitle: string;
  officeHours: string;
  helplineTitle: string;
  helplineNote: string;
}

export interface ResourceHighlightCard {
  id: string;
  badge: string;
  title: string;
  description: string;
  meta: string;
}

export interface ResourceDetailBlock {
  id: string;
  heading: string;
  body: string;
  bullets: string[];
}

export interface PlacementsPageData {
  banner: PageBannerData;
  stats: { id: string; value: string; label: string }[];
  recruiterTitle: string;
  recruiterSubtitle: string;
  recruiters: string[];
  programs: ResourceHighlightCard[];
  ctaTitle: string;
  ctaSubtitle: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ScholarshipsPageData {
  banner: PageBannerData;
  introTitle: string;
  introText: string;
  tiers: {
    id: string;
    name: string;
    award: string;
    eligibility: string;
    deadline: string;
  }[];
  processTitle: string;
  processSteps: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface ExaminationsPageData {
  banner: PageBannerData;
  scheduleTitle: string;
  scheduleSubtitle: string;
  terms: ResourceHighlightCard[];
  policies: ResourceDetailBlock[];
}

export interface NoticesPageData {
  banner: PageBannerData;
  notices: {
    id: string;
    date: string;
    category: string;
    title: string;
    summary: string;
    urgent: boolean;
  }[];
}

export interface EventsPageData {
  banner: PageBannerData;
  upcomingTitle: string;
  events: {
    id: string;
    date: string;
    time: string;
    location: string;
    category: string;
    title: string;
    description: string;
  }[];
}

export interface AlumniPageData {
  banner: PageBannerData;
  introTitle: string;
  introText: string;
  stories: {
    id: string;
    name: string;
    cohort: string;
    role: string;
    story: string;
  }[];
  chaptersTitle: string;
  chapters: ResourceHighlightCard[];
}

export interface LibraryPageData {
  banner: PageBannerData;
  overviewTitle: string;
  overviewText: string;
  image: string;
  imageAlt: string;
  hoursTitle: string;
  hours: { id: string; day: string; time: string }[];
  collections: ResourceHighlightCard[];
}

export interface HostelPageData {
  banner: PageBannerData;
  introTitle: string;
  introText: string;
  image: string;
  imageAlt: string;
  amenities: ResourceHighlightCard[];
  rulesTitle: string;
  rules: string[];
}

export interface StudentSupportPageData {
  banner: PageBannerData;
  introTitle: string;
  introText: string;
  services: ResourceHighlightCard[];
  emergencyNote: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ResearchPageData {
  banner: PageBannerData;
  introTitle: string;
  introText: string;
  workshops: ResourceHighlightCard[];
  grantsTitle: string;
  grants: ResourceDetailBlock[];
}

export interface DownloadsPageData {
  banner: PageBannerData;
  categories: {
    id: string;
    title: string;
    items: {
      id: string;
      title: string;
      format: string;
      size: string;
      description: string;
      href: string;
      actionLabel: string;
    }[];
  }[];
}

export interface FaqPageData {
  banner: PageBannerData;
  categories: {
    id: string;
    title: string;
    items: FaqItem[];
  }[];
  ctaTitle: string;
  ctaSubtitle: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  alt: string;
  excerpt: string;
  pullQuote?: string;
  keyTakeaways?: string[];
  content: string[];
}

export interface BlogPageData {
  banner: PageBannerData;
  readMoreLabel: string;
  viewAllLabel?: string;
  backToBlogLabel: string;
  relatedTitle?: string;
  takeawaysTitle?: string;
  ctaTitle?: string;
  ctaSubtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  byLabel: string;
  notFoundTitle: string;
  notFoundSubtitle: string;
  posts: BlogPost[];
}

export interface LegalPageData {
  banner: PageBannerData;
  lastUpdated: string;
  sections: ResourceDetailBlock[];
}

export interface NotFoundPageData {
  eyebrow: string;
  code: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  homeLabel: string;
  homeHref: string;
  programsLabel: string;
  programsHref: string;
  quickLinksTitle: string;
  quickLinks: NavLink[];
}

export interface ThankYouPageData {
  banner: PageBannerData;
  eyebrow: string;
  title: string;
  titleAccent: string;
  message: string;
  nextStepsTitle: string;
  nextSteps: {
    id: string;
    step: string;
    title: string;
    description: string;
  }[];
  homeLabel: string;
  homeHref: string;
  programsLabel: string;
  programsHref: string;
}

export interface SitemapGroup {
  id: string;
  title: string;
  links: NavLink[];
}

export interface SitemapPageData {
  banner: PageBannerData;
  groups: SitemapGroup[];
}

export interface SocialLinkItem {
  id: string;
  platform: 'facebook' | 'instagram' | 'youtube' | 'linkedin';
  label: string;
  href: string;
}

export interface FooterData {
  logo: string;
  logoAlt: string;
  taglineWhite: string;
  taglineAccent: string;
  quickLinksTitle: string;
  quickLinks: NavLink[];
  resourcesTitle: string;
  resourceLinks: NavLink[];
  addressTitle: string;
  address: string;
  emailTitle: string;
  email: string;
  emailHref: string;
  phoneTitle: string;
  phone: string;
  phoneHref: string;
  socialLinks: SocialLinkItem[];
  copyrightPrefix: string;
  copyrightBrand: string;
  copyrightSuffix: string;
  poweredByPrefix: string;
  poweredByLabel: string;
  poweredByUrl: string;
}

export interface ThemeConfig {
  fontFamily: string;
  displayFontFamily: string;
}

export interface EducationSections {
  Header: { variants: { EducationHeader: HeaderData } };
  Hero: { variants: { EducationHero: HeroData } };
  Journey: { variants: { EducationJourney: JourneyData } };
  Affiliations: { variants: { EducationAffiliations: AffiliationsData } };
  AboutUs: { variants: { EducationAboutUs: AboutUsData } };
  Services: { variants: { EducationServices: ServicesData } };
  Testimonials: { variants: { EducationTestimonials: TestimonialsData } };
  WhyChooseUs: { variants: { EducationWhyChooseUs: WhyChooseUsData } };
  Counter: { variants: { EducationCounter: CounterData } };
  Team: { variants: { EducationTeam: TeamData } };
  VideoShowcase: { variants: { EducationVideoShowcase: VideoShowcaseData } };
  Gallery: { variants: { EducationGallery: GalleryData } };
  Faq: { variants: { EducationFaq: FaqData } };
  Contact: { variants: { EducationContact: ContactData } };
  AboutPage: { variants: { EducationAboutPage: AboutPageData } };
  AffiliationsPage: { variants: { EducationAffiliationsPage: AffiliationsPageData } };
  ProgramsPage: { variants: { EducationProgramsPage: ProgramsPageData } };
  FacultyPage: { variants: { EducationFacultyPage: FacultyPageData } };
  CampusPage: { variants: { EducationCampusPage: CampusPageData } };
  AdmissionsPage: { variants: { EducationAdmissionsPage: AdmissionsPageData } };
  ContactPage: { variants: { EducationContactPage: ContactPageData } };
  PlacementsPage: { variants: { EducationPlacementsPage: PlacementsPageData } };
  ScholarshipsPage: { variants: { EducationScholarshipsPage: ScholarshipsPageData } };
  ExaminationsPage: { variants: { EducationExaminationsPage: ExaminationsPageData } };
  NoticesPage: { variants: { EducationNoticesPage: NoticesPageData } };
  EventsPage: { variants: { EducationEventsPage: EventsPageData } };
  AlumniPage: { variants: { EducationAlumniPage: AlumniPageData } };
  LibraryPage: { variants: { EducationLibraryPage: LibraryPageData } };
  HostelPage: { variants: { EducationHostelPage: HostelPageData } };
  StudentSupportPage: { variants: { EducationStudentSupportPage: StudentSupportPageData } };
  ResearchPage: { variants: { EducationResearchPage: ResearchPageData } };
  DownloadsPage: { variants: { EducationDownloadsPage: DownloadsPageData } };
  FaqPage: { variants: { EducationFaqPage: FaqPageData } };
  BlogPage: { variants: { EducationBlogPage: BlogPageData } };
  PrivacyPolicyPage: { variants: { EducationPrivacyPolicyPage: LegalPageData } };
  TermsPage: { variants: { EducationTermsPage: LegalPageData } };
  SitemapPage: { variants: { EducationSitemapPage: SitemapPageData } };
  NotFoundPage: { variants: { EducationNotFoundPage: NotFoundPageData } };
  ThankYouPage: { variants: { EducationThankYouPage: ThankYouPageData } };
}

export interface PageComponentRef {
  key: keyof EducationSections;
  component: string;
}

export interface EducationTemplateData {
  common: {
    theme: ThemeConfig;
    Footer: FooterData;
  };
  categories: {
    Education: {
      sections: EducationSections;
    };
  };
  pages: {
    home: { components: PageComponentRef[] };
    about: { components: PageComponentRef[] };
    affiliations: { components: PageComponentRef[] };
    affiliationDetail: { components: PageComponentRef[] };
    programs: { components: PageComponentRef[] };
    programDetail: { components: PageComponentRef[] };
    faculty: { components: PageComponentRef[] };
    facultyDetail: { components: PageComponentRef[] };
    campus: { components: PageComponentRef[] };
    admissions: { components: PageComponentRef[] };
    contact: { components: PageComponentRef[] };
    placements: { components: PageComponentRef[] };
    scholarships: { components: PageComponentRef[] };
    examinations: { components: PageComponentRef[] };
    notices: { components: PageComponentRef[] };
    events: { components: PageComponentRef[] };
    alumni: { components: PageComponentRef[] };
    library: { components: PageComponentRef[] };
    hostel: { components: PageComponentRef[] };
    studentSupport: { components: PageComponentRef[] };
    research: { components: PageComponentRef[] };
    downloads: { components: PageComponentRef[] };
    faq: { components: PageComponentRef[] };
    blog: { components: PageComponentRef[] };
    blogDetail: { components: PageComponentRef[] };
    privacyPolicy: { components: PageComponentRef[] };
    terms: { components: PageComponentRef[] };
    sitemap: { components: PageComponentRef[] };
    notFound: { components: PageComponentRef[] };
    thankYou: { components: PageComponentRef[] };
  };
}
