import { Metadata } from "next";
import { site } from "@/data/site";
import { ProjectsArchiveView } from "@/components/ProjectsArchiveView";

export const metadata: Metadata = {
  title: "All Projects",
  description: `Complete archive of software engineering, full-stack web, mobile, and Web3 projects built by ${site.name}.`,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: `All Projects | ${site.name}`,
    description: `Complete archive of software engineering, full-stack web, mobile, and Web3 projects built by ${site.name}.`,
    url: `${site.url}/projects`,
    images: [
      {
        url: site.projects.items[0]?.image || "/images/fauzan-06.png",
        width: 1200,
        height: 630,
        alt: `All Projects — ${site.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `All Projects | ${site.name}`,
    description: `Complete archive of software engineering, full-stack web, mobile, and Web3 projects built by ${site.name}.`,
    images: [site.projects.items[0]?.image || "/images/fauzan-06.png"],
  },
};

export default function ProjectsPage() {
  return <ProjectsArchiveView />;
}
