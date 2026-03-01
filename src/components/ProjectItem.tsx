import { useState } from "react";

interface ProjectProps {
  title: string;
  year: string;
  description: string;
  tags: string[];
  linkToGitFe: string | null;
  linkToGitBe: string | null;
  linkToProject: string | null;
}

export function ProjectItem({
  title,
  year,
  description,
  tags,
  linkToGitFe,
  linkToGitBe,
  linkToProject,
}: ProjectProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/10 group">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-8 cursor-pointer text-left"
      >
        <div className="flex items-center gap-6">
          <span
            className={`text-2xl transition-transform duration-300 ease-out ${
              isOpen
                ? "rotate-90 text-ruby"
                : "text-slate-500 group-hover:text-ember"
            }`}
          >
            {">"}
          </span>
          <h3
            className={`text-3xl md:text-5xl font-bold transition-colors duration-300 ${
              isOpen ? "text-ruby" : "text-white group-hover:text-ember"
            }`}
          >
            {title}
          </h3>
        </div>

        <span className="text-slate-500 font-mono text-sm hidden md:block">
          {year}
        </span>
      </button>

      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-96 pb-12 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="pl-14 max-w-2xl">
          <p className="text-slate-400 text-lg mb-6 leading-relaxed">
            {description}
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-garnet/30 border border-ruby/20 text-ruby text-sm rounded-full uppercase tracking-widest"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-8">
            {linkToProject && (
              <a
                href={linkToProject}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ember hover:text-ruby transition-colors group/link"
              >
                LAUNCH PROJECT
                <span className="group-hover/link:translate-x-1 transition-transform">
                  {"->"}
                </span>
              </a>
            )}
            {linkToGitFe && (
              <a
                href={linkToGitFe}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ember hover:text-ruby transition-colors group/link"
              >
                GIT FRONTEND
                <span className="group-hover/link:translate-x-1 transition-transform">
                  {"->"}
                </span>
              </a>
            )}
            {linkToGitBe && (
              <a
                href={linkToGitBe}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ember hover:text-ruby transition-colors group/link"
              >
                GIT BACKEND
                <span className="group-hover/link:translate-x-1 transition-transform">
                  {"->"}
                </span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
