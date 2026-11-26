'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { projects } from '../lib/projects';
import { useSectionReveal } from '../lib/useSectionReveal';


// Helper function to render description with highlights
const renderDescription = (description) => {
  const parts = description.split(/(<span[^>]*>.*?<\/span>)/g);
  return parts.map((part, index) => {
    if (part.startsWith('<span')) {
      const match = part.match(/<span[^>]*class=['"]([^'"]*)['"][^>]*>(.*?)<\/span>/);
      if (match) {
        const [, className, text] = match;
        return (
          <span key={index} className={className}>
            {text}
          </span>
        );
      }
    }
    return part;
  });
};

function ProjectLinks({ project }) {
  return (
    <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 font-body text-sm font-medium">
      {project.slug ? (
        <a href={`/projects/${project.slug}`} className="text-azure-600 underline decoration-azure-200 underline-offset-4">
          Case study
        </a>
      ) : null}
      {project.github ? (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-ink-700 hover:text-ink-900">
          GitHub
        </a>
      ) : null}
      {project.live ? (
        <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-ink-700 hover:text-ink-900">
          Live
        </a>
      ) : null}
    </div>
  );
}

function FeaturedProject({ project }) {
  return (
    <article data-reveal className="mb-8 overflow-hidden rounded-3xl border border-ink-100 bg-milk-100 shadow-card">
      <div className="grid lg:grid-cols-2">
        <div className="relative flex min-h-64 flex-col justify-center gap-6 bg-azure-50 p-6 text-ink-900 sm:min-h-72 sm:p-8">
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <div className="relative flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-azure-500 font-heading text-lg font-bold text-white">
                {project.mark}
              </span>
              <span className="font-heading text-lg">{project.title}</span>
            </div>
            <span className="rounded-full bg-azure-500 px-3 py-1 text-xs font-semibold text-white">
              Featured
            </span>
          </div>
          <div className="relative">
            <p className="mb-4 inline-flex rounded-full bg-milk-50 px-3 py-1 font-body text-sm font-medium text-azure-700">
              {project.kicker}
            </p>
            <h3 className="font-heading text-3xl leading-tight tracking-tight sm:text-4xl">
              {project.headline}
              <span className="block text-ink-400">{project.headlineMuted}</span>
            </h3>
          </div>
        </div>

        <div className="flex flex-col p-6 sm:p-8">
          <p className="mb-2 font-body text-[10px] font-semibold tracking-widest text-azure-600 uppercase">
            Main project
          </p>
          <h3 className="mb-4 font-heading text-2xl text-ink-900 sm:text-3xl">{project.title}</h3>
          <div className="mb-6 flex-grow font-body leading-relaxed text-ink-600">
            {renderDescription(project.description)}
          </div>
          <div className="mb-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-azure-50 px-3 py-1 font-body text-sm text-azure-700"
              >
                {tech}
              </span>
            ))}
          </div>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

const featuredAccents = {
  red: {
    border: "border-red-500",
    panel: "bg-red-950",
    mark: "bg-red-600",
    badge: "bg-red-600",
    kicker: "text-red-400",
    muted: "text-red-300",
    label: "text-red-400",
    chip: "bg-red-950 text-red-300",
    line: "rgba(248,113,113,0.2)",
  },
  blue: {
    border: "border-blue-500",
    panel: "bg-blue-950",
    mark: "bg-blue-600",
    badge: "bg-blue-600",
    kicker: "text-blue-300",
    muted: "text-blue-300",
    label: "text-blue-400",
    chip: "bg-blue-950 text-blue-300",
    line: "rgba(59,130,246,0.2)",
  },
  teal: {
    border: "border-cyan-600",
    panel: "bg-cyan-950",
    mark: "bg-cyan-700",
    badge: "bg-cyan-700",
    kicker: "text-cyan-300",
    muted: "text-cyan-400",
    label: "text-cyan-400",
    chip: "bg-cyan-950 text-cyan-300",
    line: "rgba(14,116,144,0.18)",
  },
};

function NextFeatured({ project }) {
  const accent = featuredAccents[project.accent] || featuredAccents.blue;

  return (
    <article data-reveal className="flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-milk-100 shadow-card">
      {project.image ? (
        <div className="relative h-48 overflow-hidden bg-milk-200">
          <Image
            src={project.image}
            alt={project.title}
            width={640}
            height={192}
            className="h-full w-full object-cover object-center"
          />
        </div>
      ) : (
        <div className={`relative flex min-h-48 flex-col justify-center gap-4 p-6 text-ink-900 ${accent.panel}`}>
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              backgroundImage: `linear-gradient(to right, ${accent.line} 1px, transparent 1px), linear-gradient(to bottom, ${accent.line} 1px, transparent 1px)`,
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-lg font-bold text-white ${accent.mark}`}>
                {project.mark}
              </span>
              <span className="font-heading text-lg">{project.title}</span>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold text-white ${accent.badge}`}>
              Featured
            </span>
          </div>
          <div className="relative">
            <p className={`mb-2 text-sm font-medium ${accent.kicker}`}>{project.kicker}</p>
            <h3 className="font-heading text-2xl leading-tight sm:text-3xl">
              {project.headline}
              <span className={`block ${accent.muted}`}>{project.headlineMuted}</span>
            </h3>
          </div>
        </div>
      )}

      <div className="flex flex-grow flex-col p-6">
        <p className={`mb-2 font-body text-[10px] font-semibold tracking-widest uppercase ${accent.label}`}>
          Featured
        </p>
        <h3 className="mb-3 font-heading text-xl text-ink-900 sm:text-2xl">{project.title}</h3>
        <div className="mb-4 flex-grow font-body leading-relaxed text-ink-600">
          {renderDescription(project.description)}
        </div>
        <div className="mb-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className={`rounded-full px-3 py-1 text-sm ${accent.chip}`}
            >
              {tech}
            </span>
          ))}
        </div>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);
  const featured = projects.find((project) => project.featured === "main");
  const nextFeatured = projects.filter((project) => project.featured === "next");
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <section ref={sectionRef} id="projects" className="scroll-mt-28 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div data-reveal-header className="mb-10">
          <p className="mb-4 font-body text-[10px] tracking-widest text-ink-400 uppercase">04 · Work</p>
          <h2 className="font-heading text-3xl text-ink-900 sm:text-5xl">Projects</h2>
          <p className="mt-4 max-w-lg font-body text-sm text-ink-500 sm:text-base">
            Here are some of the projects I&apos;ve worked on recently.
          </p>
        </div>

        {featured ? <FeaturedProject project={featured} /> : null}

        {nextFeatured.length > 0 ? (
          <div className="mb-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
            {nextFeatured.map((project) => (
              <NextFeatured key={project.id} project={project} />
            ))}
          </div>
        ) : null}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {otherProjects.map((project) => (
              <div
                key={project.id}
                data-reveal
              className="flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-milk-100 shadow-card transition-shadow hover:shadow-raised"
            >
              {/* Project Image */}
              <div className="h-48 bg-milk-200 overflow-hidden relative">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={400}
                    height={192}
                    className={`w-full h-full object-center hover:scale-105 transition-transform duration-300 ${[2, 3, 4, 5, 6, 7, 8].includes(project.id) ? 'object-contain' : 'object-cover'}`}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-400 to-purple-500" style={{display: project.image ? 'none' : 'flex'}}>
                  <span className="text-white text-lg font-semibold">Project Image</span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="mb-3 font-heading text-xl text-ink-900">{project.title}</h3>
                <div className="mb-4 flex-grow font-body leading-relaxed text-ink-600">
                  {renderDescription(project.description)}
                </div>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech} 
                      className="rounded-full bg-milk-100 px-3 py-1 font-body text-sm text-ink-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ProjectLinks project={project} />
              </div>
              </div>
          ))}
        </div>
      </div>
    </section>
  );
}
