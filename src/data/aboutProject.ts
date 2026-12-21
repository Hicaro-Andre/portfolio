import type { ProjectTeam, TeamMember } from "@/types";
import { getProjectImages } from "../utils/projectImages";

export type AboutProject = {
  id: number;
  images: string[];
  team?: ProjectTeam;
};

export const teamMembers: Record<
  "hicaro" | "douglas" | "roselia" | "luana",
  TeamMember> = {
  hicaro: {
    name: "Hicaro André",
    socials: {
      whatsapp: "https://wa.me/5598984245018",
      instagram: "https://www.instagram.com/hicaroandre/",
      linkedin: "https://www.linkedin.com/in/hicaroandre/",
    },
  },
  douglas: {
    name: "Douglas Santos",
    socials: {
      // whatsapp: "https://wa.me/55...",
      // instagram: "https://www.instagram.com/...",
      linkedin: "https://www.linkedin.com/in/douglasfroes/",
    },
  },
  roselia: {
    name: "Rosélia Cristina",
    socials: {
      // whatsapp: "https://wa.me/55...",
      // instagram: "https://www.instagram.com/...",
      linkedin: "https://www.linkedin.com/in/roseliacristina/",
    },
  },
  luana: {
    name: "Luana Reis",
    socials: {
      // whatsapp: "https://wa.me/55...",
      // instagram: "https://www.instagram.com/...",
      linkedin: "https://www.linkedin.com/in/luana-reis-505b62273/",
    },
  },
};

export const aboutProjects: AboutProject[] = [
  { id: 1, images: getProjectImages("redenave") },
  { id: 2, images: getProjectImages("doctorpie") },
  { id: 3, images: getProjectImages("studypanel") },
];