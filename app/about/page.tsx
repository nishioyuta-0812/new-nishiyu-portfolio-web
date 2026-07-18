"use client";

import { ExperienceCard } from '@/components/molecules/ExperienceCard';
import { PageHero } from '@/components/molecules/PageHero';
import { Reveal } from '@/components/molecules/Reveal';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { ValueCard } from '@/components/molecules/ValueCard';
import { CtaPanel } from '@/components/organisms/CtaPanel';
import { PageShell } from '@/components/template/PageShell';
import { Button } from '@/components/ui/button';
import {
  Heart,
  Lightbulb,
  Target,
  Users,
} from 'lucide-react';
import Link from 'next/link';

const EXPERIENCE = [
  {
    period: '2025 - 現在',
    role: 'フリーランス Webエンジニア',
    company: '決済系webサービスのバックエンド開発',
    description:
      'SESエンジニアとして、決済系webサービスのバックエンド開発のプロジェクトに参加、こちらでは主に運用保守を担当し、小規模な改修や問い合わせに対する調査などを行っています。',
    tags: ['Go', 'GCP', 'Spanner', 'gRPC', 'Pub/Sub', 'Scrum開発', 'CI/CD', 'GitHub Actions', 'Terraform', 'Docker', 'Kubernetes', 'Datadog'],
  },
  {
    period: '2022 - 2024',
    role: 'フリーランス Webエンジニア',
    company: 'ヘルスケアアプリ、OEMヘルスケアアプリのサーバーサイド開発',
    description:
      'SESエンジニアとして、ヘルスケアアプリ、OEMヘルスケアアプリのサーバーサイド開発プロジェクトに参加。主にバックエンドの開発を担当し、API設計、データベース設計などを行いました。 また、APIだけではなくネイティブアプリ内で表示するWebViewの開発も行い、フロントエンドからバックエンドまで幅広く対応しました。こちらも新規アプリケーションの立ち上げなども行いました。',
    tags: ['Ruby', 'Rails', 'AWS', 'CircleCI', 'CI/CD', 'Terraform', 'Docker', 'Kubernetes', 'MySQL', 'Redis', 'tailwindcss', 'Datadog', 'Sentry', 'Scrum開発'],
  },
  {
    period: '2020 - 2022',
    role: 'SES Webエンジニア',
    company: 'BtoB向けビジネス情報webアプリ改修',
    description:
      'SESエンジニアとして、BtoB向けビジネス情報webアプリの改修プロジェクトに参加。主にビジネスサイドとのコミュニケーションと開発を担当し、要件定義から実装、リリース、保守までを行いました。フロントエンドからバックエンド、インフラなどフルスタックでの開発業務を行いました。マイクロフロントエンドを一から構築し、CI/CDの導入を行い、開発効率を大幅に向上させました。',
    tags: ['Kotlin', 'Dart', 'TypeScript', 'Elixir', 'clojure', 'SpringBoot', 'Docker', 'Bootstrap', 'Thymeleaf', 'JUnit', 'AngularDart', 'kubernetes', 'Gauge', 'Selenium', 'GCP', 'TDD', 'DDD', 'AngularTS', 'phoenix', 'Duct', 'svelte', 'vite', 'ArgoCD', 'helm', 'skaffold', 'CDC', 'Jenkins', 'アジャイル開発', 'XP'],
  },
] as const;

const EDUCATION = [
  {
    period: '2016 - 2020',
    degree: '経済大学卒業',
    school: '東京経済大学',
    description: '経済学を専攻',
  },
] as const;

const VALUES = [
  {
    icon: Heart,
    title: '品質へのこだわり',
    description: '単なる動作だけでなく、保守性、セキュリティ、パフォーマンスまで考慮した高品質なコードを追求します。',
  },
  {
    icon: Users,
    title: 'チーム協業',
    description: '効果的なコミュニケーションと知識共有を通じて、チーム全体の成長に貢献します。',
  },
  {
    icon: Lightbulb,
    title: '継続的学習',
    description: '技術の進化に合わせて常に新しい知識を吸収し、最適なソリューションを提供します。',
  },
  {
    icon: Target,
    title: '目標達成への情熱',
    description: 'プロジェクトの目標達成に向けて、課題を積極的に解決し、価値を届けることに全力を注ぎます。',
  },
] as const;

export default function About() {
  return (
    <PageShell>
      <PageHero
        label="PILOT PROFILE"
        title="私について"
        lead="技術を通じて、ユーザーとビジネスに価値を提供することを使命としています。フロントエンドからバックエンドまで、幅広い技術スタックを活用して、最適なソリューションを実現します。"
      />

      {/* Career History */}
      <section>
        <Reveal className="mb-14">
          <SectionHeader
            label="MISSION LOG"
            title="経歴"
            description="これまでのキャリアと主な成果をご紹介します。"
          />
        </Reveal>
        <div className="space-y-6">
          {EXPERIENCE.map((item, index) => (
            <Reveal key={item.period} delay={index * 150}>
              <ExperienceCard
                type="work"
                title={item.role}
                organization={item.company}
                period={item.period}
                description={item.description}
                tags={item.tags}
              />
            </Reveal>
          ))}
          {EDUCATION.map((item, index) => (
            <Reveal key={item.period} delay={(EXPERIENCE.length + index) * 150}>
              <ExperienceCard
                type="education"
                title={item.degree}
                organization={item.school}
                period={item.period}
                description={item.description}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section>
        <Reveal className="mb-14">
          <SectionHeader
            label="CORE VALUES"
            title="価値観"
            description="エンジニアとしての信念と大切にしていること"
          />
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {VALUES.map((value, index) => (
            <Reveal key={value.title} delay={index * 150}>
              <ValueCard icon={value.icon} title={value.title} description={value.description} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <Reveal>
        <CtaPanel
          label="MISSION REQUEST"
          title="一緒に素晴らしいものを作りましょう"
          description="新しいプロジェクトや機会についてのご相談をお待ちしています。"
        >
          <Button asChild size="lg" variant="hud">
            <Link href="/contact">お問い合わせ</Link>
          </Button>
          <Button asChild size="lg" variant="hudOutline">
            <Link href="/projects">プロジェクトを見る</Link>
          </Button>
        </CtaPanel>
      </Reveal>
    </PageShell>
  );
}
