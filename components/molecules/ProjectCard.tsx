import { TagList } from '@/components/molecules/TagList';
import type { PROJECTS } from '@/lib/projects';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

interface ProjectCardProps {
  project: (typeof PROJECTS)[number];
}

export const ProjectCard = ({ project }: ProjectCardProps) => (
  <article className="grid items-center gap-6 border-t border-line pt-8 md:grid-cols-2 md:gap-[4%] md:pt-12">
    <div className="relative aspect-[4/3]">
      <Image src={`${project.image}?w=1200&fm=webp`} alt={project.name} fill className="object-contain" />
    </div>
    <div className="text-sm leading-relaxed text-subtle md:text-[15px]">
      <p className="font-mono text-[13px]">{project.period}</p>
      <h2 className="mb-3 mt-2 text-xl font-semibold text-foreground lg:text-3xl">
        {project.title}
      </h2>
      <p>{project.description}</p>
      <dl className="my-5 grid grid-cols-[auto_1fr] gap-x-5 gap-y-3">
        <dt className="font-medium text-foreground">担当</dt>
        <dd>{project.role}</dd>
        <dt className="font-medium text-foreground">実装内容</dt>
        <dd>
          <ul className="list-disc space-y-1 pl-4 marker:text-highlight">
            {project.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </dd>
      </dl>
      <TagList tags={project.tags} size="sm" />
      {'demo' in project.links && (
        <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="orbital-link mt-4 border-b border-primary text-foreground">
          Demo <ArrowUpRight size={18} aria-hidden className="text-highlight" />
        </a>
      )}
    </div>
  </article>
);
