export type Language = "pt" | "en";

export type Theme = "dark" | "light";

export interface Tech {
  name: string;
  color: string;
  textColor: string;
}

export interface Project {
  id: number;
  techs: Tech[];
  projectUrl: string;
  githubUrl: string;
  image: string;
  title?: string;
  description?: string;
  status?: string;
}

export interface ExperienceItem {
  id: number;
  side: "left" | "right";
  role: string;
  company: string;
  date: string;
  location: string;
  description: string;
  responsibilitiesTitle: string;
  responsibilities: string[];
  techTitle: string;
  techs?: string[];
}

export interface FormationItem {
  id: number;
  side: "left" | "right";
  status: string;
  course: string;
  institution: string;
  date: string;
  location: string;
  cr: string;
  description: string;
  highlightsTitle: string;
  highlights: string[];
  disciplinesTitle: string;
  disciplines: string[];
  certificateImage: string;
}

export type SocialPlatform = "whatsapp" | "instagram" | "linkedin";

export type TeamMemberSocials = Partial<Record<SocialPlatform, string>>;

export interface TeamMember {
  name: string;
  socials?: TeamMemberSocials;
}

export type ProjectTeam = string | TeamMember[];

export interface AboutDetailsItem {
  description: string;
  duration?: string;
  team?: ProjectTeam;
  client?: string;
  features: string[];
  imagesDescription: string[];
}

export interface AboutDetailsTranslation {
  sectionAbout: string;
  sectionFeatures: string;
  sectionGallery: string;
  btnGallery: string;
  sectionStatus: string;
  sectionTechs: string;
  sectionInfo: string;
  labelDuration: string;
  labelTeam: string;
  labelClient: string;
  noStatus: string;
  defaultImageDesc: string;
  items: Record<number, AboutDetailsItem>;
}

export interface AboutProjectData {
  id: number;
  images: string[];
  imagesDescription?: string[];
  description?: string;
  features?: string[];
  duration?: string;
  team?: ProjectTeam;
  client?: string;
}
