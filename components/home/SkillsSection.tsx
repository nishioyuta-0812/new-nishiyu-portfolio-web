import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const SKILLS = [
  ['フロントエンド開発', 'React, Next.js, Vue, Nuxt.js, TypeScript'],
  ['バックエンド開発', 'Node.js, Kotlin, Go, SQL'],
  ['プロジェクト管理', 'アジャイル開発, Git'],
  ['技術文書作成', '設計書, API仕様書'],
  ['コミュニケーション', 'チーム協業, 顧客折衝'],
  ['品質管理', 'テスト設計, コードレビュー'],
];

export const SkillsSection = () => (
  <section className="py-12 md:py-20">
    <div className="mb-6 flex items-center justify-between md:mb-8">
      <h2 className="orbital-heading">Skills</h2>
      <Link href="/skills" className="orbital-link">
        スキル詳細 <ArrowRight size={18} aria-hidden className="text-highlight" />
      </Link>
    </div>
    <dl className="grid gap-x-[4%] text-sm leading-[1.85] md:grid-cols-2 md:text-[15px]">
      {SKILLS.map(([name, description]) => (
        <div key={name} className="border-b border-line py-3.5 md:py-[18px] xl:grid xl:grid-cols-[38%_1fr]">
          <dt className="font-semibold">{name}</dt>
          <dd className="text-subtle">{description}</dd>
        </div>
      ))}
    </dl>
  </section>
);
