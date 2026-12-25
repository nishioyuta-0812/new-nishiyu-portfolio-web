import { PROJECTS } from '@/lib/projects';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export const ProjectsSection = () => (
  <section className="pb-12 pt-6 md:pb-20">
    <div className="mb-5 flex items-center justify-between">
      <h2 className="orbital-heading">Projects</h2>
      <Link href="/projects" className="orbital-link">
        プロジェクト一覧 <ArrowRight size={18} aria-hidden className="text-highlight" />
      </Link>
    </div>
    <div className="grid gap-7 lg:grid-cols-2 lg:gap-[4%]">
      {PROJECTS.map(({ name, image, period, description, tags, links }) => (
        <article key={name} className="grid grid-cols-[min(32%,220px)_1fr] gap-[5%] sm:items-center lg:grid-cols-[37%_1fr] lg:gap-[6%] [&:first-child_img]:scale-[1.35]">
          <div className="relative aspect-square overflow-hidden rounded-lg bg-paper">
            <Image src={`${image}?w=900&fm=webp`} alt="" fill loading="eager" className="object-contain" />
          </div>
          <div>
            <p className="font-mono text-xs text-subtle md:text-[13px]">{period}</p>
            <h3 className="my-2 text-[22px] font-semibold leading-tight tracking-tight md:text-2xl">
              {'demo' in links ? (
                <a href={links.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-highlight">
                  {name} <ArrowUpRight aria-hidden size={20} className="text-highlight" />
                </a>
              ) : name}
            </h3>
            <p className="text-sm [text-wrap:balance] leading-[1.85] text-subtle">{description}</p>
            <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs leading-relaxed text-highlight md:mt-4 md:gap-x-4 md:text-[13px]">
              {tags.map(tag => <li key={tag}>{tag}</li>)}
            </ul>
          </div>
        </article>
      ))}
    </div>
  </section>
);
