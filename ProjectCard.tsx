import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";
import { Project } from "@/data/content";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <div 
      className="project-card group"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Logo */}
      <div className="aspect-video bg-secondary/50 flex items-center justify-center relative overflow-hidden">
        <img 
          src={project.logo} 
          alt={`${project.name} logo`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain p-6"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display text-2xl text-foreground mb-3 group-hover:text-primary transition-colors">
          {project.name}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-4 mb-4">
          {project.shortDescription}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <Link
            to={`/current-projects/${project.id}`}
            className="text-primary text-sm font-medium hover:underline"
          >
            Read More →
          </Link>
          <a
            href={project.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon !w-8 !h-8"
            aria-label={`${project.name} Instagram`}
          >
            <Instagram className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
