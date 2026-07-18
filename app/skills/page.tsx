"use client";

import { HudCard } from '@/components/molecules/HudCard';
import { PageHero } from '@/components/molecules/PageHero';
import { Reveal } from '@/components/molecules/Reveal';
import { CtaPanel } from '@/components/organisms/CtaPanel';
import { PageShell } from '@/components/template/PageShell';
import { Button } from '@/components/ui/button';
import { Brain, Code2, Database, Globe, Layout, Link as LinkIcon, Server, Settings, TestTube, Users } from 'lucide-react';
import Link from 'next/link';

const MAX_SKILL_YEARS = 5;

const SKILL_CATEGORIES = [
  {
    title: 'フロントエンド', icon: Layout, code: 'SYS-FE',
    description: 'モダンなWebフロントエンド開発',
    skills: [
      { name: 'React/Next.js', years: 1, description: '大規模アプリケーション開発経験あり' },
      { name: 'Vue/Nuxt.js', years: 2, description: '大規模アプリケーション開発経験あり' },
      { name: 'Angular/TS・Dart', years: 2, description: '大規模アプリケーション開発経験あり' },
      { name: 'TypeScript', years: 5, description: '型安全な開発を徹底' },
      { name: 'HTML/CSS', years: 5, description: 'セマンティックなマークアップ' },
      { name: 'Tailwind CSS', years: 3, description: '効率的なスタイリング' },
    ],
  },
  {
    title: 'バックエンド', icon: Server, code: 'SYS-BE',
    description: 'スケーラブルなサーバーサイド開発',
    skills: [
      { name: 'Java', years: 3, description: 'Spring Bootでの開発経験' },
      { name: 'Kotlin', years: 3, description: 'Spring Bootでの開発経験' },
      { name: 'Elixir', years: 1, description: 'Phoenixでの開発経験' },
      { name: 'Clojure', years: 1, description: 'バックエンド開発' },
      { name: 'Node.js', years: 3, description: 'Express, Fastifyでのサーバー構築' },
      { name: 'GraphQL', years: 1, description: 'APIスキーマ設計と実装' },
      { name: 'REST API', years: 5, description: 'RESTful設計原則に基づく開発' },
      { name: 'Go', years: 1, description: 'バックエンド開発' },
      { name: 'ruby', years: 2, description: 'railsでの開発経験' },
    ],
  },
  {
    title: 'データベース', icon: Database, code: 'SYS-DB',
    description: 'データモデリングと最適化',
    skills: [
      { name: 'MySQL', years: 5, description: 'スキーマ設計と運用' },
      { name: 'PostgreSQL', years: 2, description: 'パフォーマンスチューニング' },
      { name: 'Redis', years: 3, description: 'キャッシュ戦略の実装' },
      { name: 'spanner', years: 1, description: 'データベース設計・運用' },
    ],
  },
  {
    title: 'インフラストラクチャ', icon: Globe, code: 'SYS-IF',
    description: 'クラウドインフラの設計と運用',
    skills: [
      { name: 'AWS', years: 3, description: 'ECS, Lambda等のサービス活用' },
      { name: 'GCP', years: 2, description: 'GCS, サービス活用' },
      { name: 'Docker', years: 5, description: 'コンテナ化と運用自動化' },
      { name: 'Kubernetes', years: 5, description: 'コンテナ化と運用自動化' },
      { name: 'CI/CD', years: 5, description: 'GitHub Actions, CircleCI' },
      { name: 'Terraform', years: 3, description: 'IaCによるインフラ管理' },
    ],
  },
  {
    title: 'テスト/品質管理', icon: TestTube, code: 'SYS-QA',
    description: '品質を担保する自動化テスト',
    skills: [
      { name: 'Jest', years: 4, description: 'ユニットテスト作成' },
      { name: 'Gauge', years: 3, description: 'E2Eテスト実装' },
    ],
  },
  {
    title: 'その他', icon: Brain, code: 'SYS-OT',
    description: '開発をサポートするスキル',
    skills: [
      { name: 'Git', years: 5, description: 'バージョン管理とチーム開発' },
      { name: 'アジャイル開発', years: 5, description: 'スクラムマスター経験' },
      { name: 'XP', years: 2, description: 'ペアプロなど' },
    ],
  },
] as const;

const CERTIFICATIONS = [{ name: 'ITパスポート', year: '2020' }] as const;

const TOOLS = [
  { icon: Code2, name: 'VSCode', description: 'プライマリエディタ' },
  { icon: Code2, name: 'Cursor', description: 'プライマリエディタ' },
  { icon: Settings, name: 'WebStorm', description: 'JavaScript/TypeScript開発' },
  { icon: LinkIcon, name: 'Postman', description: 'API開発・テスト' },
  { icon: Users, name: 'Slack', description: 'チームコミュニケーション' },
] as const;

export default function Skills() {
  return (
    <PageShell>
      <PageHero
        label="ARMAMENT DATA"
        title="スキル & 技術"
        lead="5年以上のキャリアで培った技術スタックと専門知識をご紹介します。フロントエンドからインフラまで、幅広い領域での実践的なスキルを持っています。"
      />

      {/* Skill Categories */}
      <section className="space-y-8">
        {SKILL_CATEGORIES.map((category, index) => {
          const Icon = category.icon;
          return (
            <Reveal key={category.code} delay={index * 100}>
              <HudCard className="p-6">
                <div className="flex items-center gap-3">
                  <div className="rounded border border-primary/20 bg-primary/5 p-2.5">
                    <Icon className="h-5 w-5 text-primary/70" />
                  </div>
                  <div className="flex-1">
                    <span className="font-mono text-[10px] text-secondary/50">{category.code}</span>
                    <h2 className="font-jp text-xl font-semibold text-foreground/90">{category.title}</h2>
                    <p className="text-sm text-muted-foreground/80">{category.description}</p>
                  </div>
                </div>
                <div className="mt-4 space-y-3">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="flex items-center justify-between gap-4 border-b border-primary/5 py-2 last:border-0">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground/80">{skill.name}</p>
                        <p className="text-xs text-muted-foreground/70">{skill.description}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-1 w-16 overflow-hidden rounded-full bg-primary/10">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${Math.min((skill.years / MAX_SKILL_YEARS) * 100, 100)}%` }}
                          />
                        </div>
                        <span className="w-8 text-right font-mono text-xs text-secondary/60">{skill.years}yr</span>
                      </div>
                    </div>
                  ))}
                </div>
              </HudCard>
            </Reveal>
          );
        })}
      </section>

      {/* Additional Skills */}
      <section className="grid gap-6 md:grid-cols-2">
        <Reveal>
          <HudCard cornerSize="sm" className="h-full p-6">
            <span className="font-mono text-[10px] text-secondary/50">CERT</span>
            <h2 className="font-jp text-xl font-semibold text-foreground/90">資格・認定</h2>
            <p className="text-sm text-muted-foreground/80">取得した技術資格</p>
            <ul className="mt-5 space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.name} className="flex items-center gap-3">
                  <div className="rounded border border-primary/20 bg-primary/5 p-1.5">
                    <Brain className="h-4 w-4 text-primary/60" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground/80">{cert.name}</p>
                    <p className="font-mono text-xs text-muted-foreground/70">{cert.year}</p>
                  </div>
                </li>
              ))}
            </ul>
          </HudCard>
        </Reveal>

        <Reveal delay={150}>
          <HudCard cornerSize="sm" className="h-full p-6">
            <span className="font-mono text-[10px] text-secondary/50">TOOLS</span>
            <h2 className="font-jp text-xl font-semibold text-foreground/90">開発ツール</h2>
            <p className="text-sm text-muted-foreground/80">普段使用している開発環境</p>
            <ul className="mt-5 space-y-3">
              {TOOLS.map((tool) => {
                const ToolIcon = tool.icon;
                return (
                  <li key={tool.name} className="flex items-center gap-3">
                    <div className="rounded border border-primary/20 bg-primary/5 p-1.5">
                      <ToolIcon className="h-4 w-4 text-primary/60" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground/80">{tool.name}</p>
                      <p className="text-xs text-muted-foreground/70">{tool.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </HudCard>
        </Reveal>
      </section>

      {/* CTA */}
      <Reveal>
        <CtaPanel
          label="MISSION BRIEF"
          title="プロジェクトでの活用事例をご覧ください"
          description="これらのスキルを活用した具体的なプロジェクト実績をご紹介しています。"
        >
          <Button asChild size="lg" variant="hud">
            <Link href="/projects">
              <span className="flex items-center gap-2">
                <span className="font-mono text-xs opacity-60">▶</span>
                プロジェクトを見る
              </span>
            </Link>
          </Button>
        </CtaPanel>
      </Reveal>
    </PageShell>
  );
}
