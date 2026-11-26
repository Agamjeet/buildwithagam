import Image from "next/image";
import { notFound } from "next/navigation";
import Breadcrumbs from "../../components/Breadcrumbs";
import PageShell from "../../components/PageShell";
import { PERSON_NAME, SITE_URL } from "../../lib/site";
import { getProject, plainText, projects } from "../../lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }) {
  const project = getProject(params.slug);
  if (!project) return {};
  return {
    title: `${project.title} by ${PERSON_NAME}`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} | buildwithagam`,
      description: project.summary,
      url: `/projects/${project.slug}`,
    },
  };
}

export default function ProjectPage({ params }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${SITE_URL}/projects/${project.slug}`,
    creator: { "@type": "Person", name: PERSON_NAME, url: SITE_URL },
    keywords: project.technologies.join(", "),
  };

  return (
    <PageShell>
      <article className="mx-auto max-w-3xl px-4 pt-28 pb-16 sm:px-6">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: project.title, path: `/projects/${project.slug}` },
          ]}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <p className="font-body text-sm font-semibold text-azure-600">{project.kicker || "Project"}</p>
        <h1 className="mt-2 font-heading text-3xl text-ink-900 sm:text-4xl">{project.title}</h1>
        <p className="mt-4 font-body text-base leading-relaxed text-ink-600 sm:text-lg">{plainText(project.description)}</p>
        {project.image ? (
          <div className="relative mt-8 h-64 overflow-hidden rounded-2xl bg-gray-100">
            <Image src={project.image} alt={`${project.title} by ${PERSON_NAME}`} fill className="object-contain" />
          </div>
        ) : null}
        <ul className="mt-8 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li key={tech} className="rounded-full bg-azure-50 px-3 py-1 font-body text-sm text-azure-800">
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-4 font-body text-sm font-semibold">
          {project.live ? (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-azure-600 underline">
              Open live site
            </a>
          ) : null}
          {project.github ? (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-azure-600 underline">
              View source
            </a>
          ) : null}
          <a href="/contact" className="text-ink-800 underline">
            Hire for similar work
          </a>
        </div>
      </article>
    </PageShell>
  );
}
