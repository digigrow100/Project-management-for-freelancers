import type { ProjectTemplate, ProjectType } from "./types";

export const PROJECT_TEMPLATES: Record<ProjectType, ProjectTemplate> = {
  seo: {
    type: "seo",
    label: "SEO",
    description: "Keywords, on-page, technical, content, off-page and reporting — a fixed module workflow.",
  },
  web_dev: {
    type: "web_dev",
    label: "Web Development",
    description: "Design, build, test and ship a website or app.",
  },
  web_app: {
    type: "web_app",
    label: "Web Application",
    description: "Plan and build a custom web application, feature by feature.",
  },
  digital_marketing: {
    type: "digital_marketing",
    label: "Digital Marketing",
    description: "Campaigns, ads, social and content across channels.",
  },
  other: {
    type: "other",
    label: "Other / Custom",
    description: "A blank project you can shape however you like.",
  },
};

export const PROJECT_TYPE_OPTIONS: { value: ProjectType; label: string }[] = [
  { value: "seo", label: "SEO" },
  { value: "web_dev", label: "Web Development" },
  { value: "web_app", label: "Web Application" },
  { value: "digital_marketing", label: "Digital Marketing" },
  { value: "other", label: "Other / Custom" },
];

export const PROJECT_COLORS = [
  "#33d485",
  "#4fc3e0",
  "#f2b84b",
  "#f2707a",
  "#a78bfa",
  "#5fe6a2",
];
