import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: 1,
    title: "Project One",
    slug: "project-one",
    categorySlug: "category-one",
    image: "/images/projects/project-1.svg",
    description: "A selected creative work presented by MEILM.",
    year: "2026",
    role: "Creative direction",
    gallery: [
      "/images/projects/project-1.svg",
      "/images/projects/project-1-detail.svg",
      "/images/projects/project-1-wide.svg",
    ],
  },
  {
    id: 2,
    title: "Project Two",
    slug: "project-two",
    categorySlug: "category-one",
    image: "/images/projects/project-2.svg",
    description: "A selected creative work presented by MEILM.",
    year: "2026",
    role: "Visual identity",
    gallery: [
      "/images/projects/project-2.svg",
      "/images/projects/project-2-detail.svg",
    ],
  },
  {
    id: 3,
    title: "Project Three",
    slug: "project-three",
    categorySlug: "category-two",
    image: "/images/projects/project-3.svg",
    description: "A selected creative work presented by MEILM.",
    year: "2026",
    role: "Art direction",
    gallery: [
      "/images/projects/project-3.svg",
      "/images/projects/project-3-detail.svg",
    ],
  },
  {
    id: 4,
    title: "Project Four",
    slug: "project-four",
    categorySlug: "category-three",
    image: "/images/projects/project-4.svg",
    description: "A selected creative work presented by MEILM.",
    year: "2026",
    role: "Design",
    gallery: [
      "/images/projects/project-4.svg",
      "/images/projects/project-4-detail.svg",
    ],
  },
];
