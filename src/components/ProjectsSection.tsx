import { ProjectItem } from "./ProjectItem";
import { projects } from "../data/projects";

export const ProjectsSection = () => {
  return (
    <section
      id="projects-section"
      className="relative z-10 max-w-5xl mx-auto px-8 py-32"
    >
      <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center md:text-left text-white">
        My Projects
      </h2>
      <div className="flex flex-col">
        {projects.map((project) => (
          <ProjectItem key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
};
