import Image from "next/image";
import { siGithub } from "simple-icons";
import type { ProjectItem } from "../../lib/projects";
import { ProjectPreview } from "./ProjectPreview";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group h-full border border-border rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 bg-white flex flex-col">
      <div className="overflow-hidden h-44 bg-muted">
        <Image
          src={project.image}
          alt={project.title}
          width={800}
          height={400}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${project.tagColor}`}>
            {project.tag}
          </span>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label={`GitHub repo for ${project.title}`}
            >
              <svg viewBox="0 0 24 24" width={15} height={15} fill="currentColor" aria-hidden="true">
                <path d={siGithub.path} />
              </svg>
            </a>
          )}
        </div>

        <h3 className="font-semibold text-foreground text-md leading-snug mb-2">{project.title}</h3>
        <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">{project.desc}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <span key={item} className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground">
              {item}
            </span>
          ))}
        </div>

        <ProjectPreview project={project} />
      </div>
    </article>
  );
}
