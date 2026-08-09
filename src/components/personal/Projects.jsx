import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Reveal from "./Reveal";

const projects = [
  {
    id: 1,
    title: "Ge'ez / Tigrinya / Amharic Dictionary",
    description:
      "Multilingual dictionary and word game for Ge'ez, Tigrinya, and Amharic, with fuzzy search, contextual examples, and an admin CRUD workflow backed by Supabase.",
    stack: ["React", "Supabase", "Fuse.js"],
    demoHref: "/dictionary",
    demoInternal: true,
    codeHref: "https://github.com/Sam-Wel/my-fortfolio",
  },
  {
    id: 2,
    title: "ቤተ ቅኔ (Bete Qinie)",
    description:
      "Blog platform for Ge'ez-tradition Qinie (poetry), with rich text authoring, drafts, pagination, and post history.",
    stack: ["React", "Supabase"],
    demoHref: "https://bete-qinie.vercel.app",
    demoInternal: false,
    codeHref: "https://github.com/Sam-Wel/Bete-Qinie",
  },
  {
    id: 3,
    title: "Tewahdo Instruments",
    description:
      "Browser-based chromatic tuner and Ethiopian pentatonic key detector, built for traditional Tewahdo instruments.",
    stack: ["React", "Web Audio API"],
    demoHref: "https://tewahdo-instruments.vercel.app",
    demoInternal: false,
    codeHref: "https://github.com/Sam-Wel/zimare",
  },
];

const Projects = () => {
  return (
    <div
      id="projects"
      className="w-full min-h-screen bg-dark-blue bg-glow text-gray-300 flex flex-col justify-center items-center py-12"
    >
      <Reveal className="max-w-screen-lg w-full text-center px-8">
        <h2
          className="text-5xl font-bold text-gradient animate-gradient-shift border-b-4 border-blue-900 pb-4"
          style={{ fontFamily: "Raleway, sans-serif" }}
        >
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 mt-10 gap-8">
          {projects.map(
            ({ id, title, description, stack, demoHref, demoInternal, codeHref }) => (
              <div
                key={id}
                className="flex flex-col bg-gradient-to-b from-blue-700 to-blue-900 p-6 rounded-lg shadow-lg text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-cyan-400/20 hover:shadow-2xl"
              >
                <h3
                  className="text-xl font-bold text-white mb-3"
                  style={{ fontFamily: "Raleway, sans-serif" }}
                >
                  {title}
                </h3>
                <p className="text-sm text-gray-200 leading-relaxed flex-grow">
                  {description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium bg-blue-950/60 text-blue-200 px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 mt-6">
                  <a
                    href={demoHref}
                    {...(demoInternal
                      ? {}
                      : { target: "_blank", rel: "noreferrer" })}
                    className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-accent-400 transition-all duration-300 hover:translate-x-0.5"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                  <a
                    href={codeHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-accent-400 transition-all duration-300 hover:translate-x-0.5"
                  >
                    <FaGithub /> View Code
                  </a>
                </div>
              </div>
            )
          )}
        </div>
      </Reveal>
    </div>
  );
};

export default Projects;
