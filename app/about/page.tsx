import { ExperienceCard } from '@/components/molecules/ExperienceCard';
import { PageHero } from '@/components/molecules/PageHero';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { ValueCard } from '@/components/molecules/ValueCard';
import { CtaPanel } from '@/components/organisms/CtaPanel';
import { PageShell } from '@/components/template/PageShell';
import Image from 'next/image';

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
    title: '品質へのこだわり',
    description: '単なる動作だけでなく、保守性、セキュリティ、パフォーマンスまで考慮した高品質なコードを追求します。',
  },
  {
    title: 'チーム協業',
    description: '効果的なコミュニケーションと知識共有を通じて、チーム全体の成長に貢献します。',
  },
  {
    title: '継続的学習',
    description: '技術の進化に合わせて常に新しい知識を吸収し、最適なソリューションを提供します。',
  },
  {
    title: '目標達成への情熱',
    description: 'プロジェクトの目標達成に向けて、課題を積極的に解決し、価値を届けることに全力を注ぎます。',
  },
] as const;

export default function About() {
  return (
    <PageShell>
      <PageHero
        titleEn="About"
        title="私について"
        lead="技術を通じて、ユーザーとビジネスに価値を提供することを使命としています。フロントエンドからバックエンドまで、幅広い技術スタックを活用して、最適なソリューションを実現します。"
      />

      <div className="grid gap-y-10 border-t border-line pt-8 lg:grid-cols-[32%_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-[8%] lg:pt-12">
        <section>
          <SectionHeader title="プロフィール" />
          <div className="my-6 flex flex-wrap items-center gap-5">
            <Image src="/images/yutaicon.JPG" alt="" width={96} height={96} className="rounded-full" />
            <div>
              <h3 className="text-2xl font-semibold">西尾 悠太</h3>
              <p className="mt-1 text-sm text-subtle">Yuta Nishio</p>
            </div>
          </div>
          <p className="text-sm leading-loose text-subtle">
            5年以上のWeb開発経験を持つフルスタックエンジニアです。モダンな技術スタックを活用し、ユーザー体験と技術的完成度の両立を追求しています。
          </p>
        </section>

        <section className="lg:row-span-2">
          <SectionHeader title="経歴" description="これまでのキャリアと主な成果をご紹介します。" />
          <ol className="ml-[3px] mt-8">
            {EXPERIENCE.map((item) => (
              <ExperienceCard
                key={item.period}
                title={item.role}
                organization={item.company}
                period={item.period}
                description={item.description}
                tags={item.tags}
              />
            ))}
            {EDUCATION.map((item) => (
              <ExperienceCard
                key={item.period}
                title={item.degree}
                organization={item.school}
                period={item.period}
                description={item.description}
              />
            ))}
          </ol>
        </section>

        <section>
          <SectionHeader title="価値観" description="エンジニアとしての信念と大切にしていること" />
          <div className="mt-6 divide-y divide-line border-t border-line">
            {VALUES.map((value) => (
              <ValueCard key={value.title} {...value} />
            ))}
          </div>
        </section>
      </div>

      <CtaPanel
        title="一緒に素晴らしいものを作りましょう"
        description="新しいプロジェクトや機会についてのご相談をお待ちしています。"
        links={[
          { href: '/contact', text: 'お問い合わせ' },
          { href: '/projects', text: 'プロジェクトを見る' },
        ]}
      />
    </PageShell>
  );
}
