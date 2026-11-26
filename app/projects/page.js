import PageShell from "../components/PageShell";
import Projects from "../components/Projects";
import { pages } from "../lib/site";

const page = pages.find((item) => item.path === "/projects");

export const metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/projects" },
  openGraph: {
    title: `${page.title} | buildwithagam`,
    description: page.description,
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <div className="bg-milk-50 pt-12">
        <Projects />
      </div>
    </PageShell>
  );
}
