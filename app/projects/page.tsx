"use client";

import { PageHero } from '@/components/molecules/PageHero';
import { ProjectCard } from '@/components/molecules/ProjectCard';
import { Reveal } from '@/components/molecules/Reveal';
import { CtaPanel } from '@/components/organisms/CtaPanel';
import { PageShell } from '@/components/template/PageShell';
import { Button } from '@/components/ui/button';
import { PROJECTS } from '@/lib/projects';
import Link from 'next/link';

export default function Projects() {
  return (
    <PageShell>
      <PageHero
        label="MISSION ARCHIVE"
        title="プロジェクト"
        lead="これまでに手がけた主要なプロジェクトをご紹介します。各プロジェクトで技術的な課題解決と価値提供にこだわってきました。"
      />

      {/* Projects */}
      <section className="space-y-8">
        {PROJECTS.map((project, index) => (
          <Reveal key={project.title} delay={index * 200}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </section>

      {/* CTA */}
      <Reveal>
        <CtaPanel
          label="NEW MISSION"
          title="一緒に新しいプロジェクトを始めませんか？"
          description="あなたのプロジェクトについて、お気軽にご相談ください。"
        >
          <Button asChild size="lg" variant="hud">
            <Link href="/contact">お問い合わせ</Link>
          </Button>
        </CtaPanel>
      </Reveal>
    </PageShell>
  );
}
