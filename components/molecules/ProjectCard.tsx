import { HudCard } from '@/components/molecules/HudCard';
import { TagList } from '@/components/molecules/TagList';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface ProjectCardProps {
  project: {
    title: string;
    description: string;
    image: string;
    period: string;
    role: string;
    points: readonly string[];
    tags: readonly string[];
    links: {
      github?: string;
      demo?: string;
    };
  };
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <HudCard cornerSize="lg" className="p-0">
      <div className="grid grid-cols-1 gap-0 md:grid-cols-2">
        {/* Project Image */}
        <div className="relative h-64 min-h-[250px] md:h-full">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-transparent to-background/90 md:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent md:hidden" />
          <div className="absolute inset-0 bg-primary/[0.02]" />
          <div className="absolute left-3 top-3 rounded-sm border border-primary/20 bg-card/80 px-2 py-0.5">
            <span className="font-mono text-[10px] tracking-[0.25em] text-secondary/60">PROJECT FILE</span>
          </div>
        </div>

        {/* Project Details */}
        <div className="p-6">
          <h3 className="font-jp mb-2 text-xl font-semibold text-foreground/90">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-4 space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs">
                <span className="mr-2 font-mono text-secondary/50">PERIOD:</span>
                <span className="text-muted-foreground">{project.period}</span>
              </p>
              <p className="text-xs">
                <span className="mr-2 font-mono text-secondary/50">ROLE:</span>
                <span className="text-muted-foreground">{project.role}</span>
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="font-mono text-[10px] tracking-[0.25em] text-secondary/50">KEY RESULTS:</p>
              <ul className="space-y-1">
                {project.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <span className="mt-0.5 text-primary/40">▸</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <TagList tags={project.tags} size="sm" />
          </div>

          {(project.links.github || project.links.demo) && (
            <div className="flex gap-3 pt-4">
              {project.links.github && (
                <Button variant="hudOutline" size="sm" className="gap-2 text-xs" asChild>
                  <Link href={project.links.github} target="_blank">
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </Link>
                </Button>
              )}
              {project.links.demo && (
                <Button variant="hudOutline" size="sm" className="gap-2 text-xs" asChild>
                  <Link href={project.links.demo} target="_blank">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Demo
                  </Link>
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </HudCard>
  );
};
