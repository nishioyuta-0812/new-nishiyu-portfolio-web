import { PageHero } from '@/components/molecules/PageHero';
import { ProjectCard } from '@/components/molecules/ProjectCard';
import { CtaPanel } from '@/components/organisms/CtaPanel';
import { PageShell } from '@/components/template/PageShell';
import { PROJECTS } from '@/lib/projects';

export default function Projects() {
  return (
    <PageShell>
      <PageHero
        titleEn="Projects"
        title="プロジェクト"
        lead="これまでに手がけた主要なプロジェクトをご紹介します。各プロジェクトで技術的な課題解決と価値提供にこだわってきました。"
      />

      <section className="space-y-10 md:space-y-16">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </section>

      <CtaPanel
        title="一緒に新しいプロジェクトを始めませんか？"
        description="あなたのプロジェクトについて、お気軽にご相談ください。"
        links={[{ href: '/contact', text: 'お問い合わせ' }]}
      />
    </PageShell>
  );
}
