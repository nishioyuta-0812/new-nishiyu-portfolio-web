import { PageHero } from '@/components/molecules/PageHero';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { CtaPanel } from '@/components/organisms/CtaPanel';
import { PageShell } from '@/components/template/PageShell';

const SKILL_CATEGORIES = [
  {
    title: 'フロントエンド',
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
    title: 'バックエンド',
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
    title: 'データベース',
    description: 'データモデリングと最適化',
    skills: [
      { name: 'MySQL', years: 5, description: 'スキーマ設計と運用' },
      { name: 'PostgreSQL', years: 2, description: 'パフォーマンスチューニング' },
      { name: 'Redis', years: 3, description: 'キャッシュ戦略の実装' },
      { name: 'spanner', years: 1, description: 'データベース設計・運用' },
    ],
  },
  {
    title: 'インフラストラクチャ',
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
    title: 'テスト/品質管理',
    description: '品質を担保する自動化テスト',
    skills: [
      { name: 'Jest', years: 4, description: 'ユニットテスト作成' },
      { name: 'Gauge', years: 3, description: 'E2Eテスト実装' },
    ],
  },
  {
    title: 'その他',
    description: '開発をサポートするスキル',
    skills: [
      { name: 'Git', years: 5, description: 'バージョン管理とチーム開発' },
      { name: 'アジャイル開発', years: 5, description: 'スクラムマスター経験' },
      { name: 'XP', years: 2, description: 'ペアプロなど' },
    ],
  },
  {
    title: '資格・認定',
    description: '取得した技術資格',
    skills: [{ name: 'ITパスポート', year: '2020' }],
  },
  {
    title: '開発ツール',
    description: '普段使用している開発環境',
    skills: [
      { name: 'VSCode', description: 'プライマリエディタ' },
      { name: 'Cursor', description: 'プライマリエディタ' },
      { name: 'WebStorm', description: 'JavaScript/TypeScript開発' },
      { name: 'Postman', description: 'API開発・テスト' },
      { name: 'Slack', description: 'チームコミュニケーション' },
    ],
  },
] as const;

export default function Skills() {
  return (
    <PageShell>
      <PageHero
        titleEn="Skills"
        title="スキル & 技術"
        lead="5年以上のキャリアで培った技術スタックと専門知識をご紹介します。フロントエンドからインフラまで、幅広い領域での実践的なスキルを持っています。"
      />

      <div className="space-y-10 md:space-y-14">
        {SKILL_CATEGORIES.map(({ title, description, skills }) => (
          <section key={title} className="grid gap-5 border-t border-line pt-6 md:grid-cols-[40%_1fr] md:gap-[4%] md:pt-8 lg:grid-cols-[32%_1fr]">
            <SectionHeader title={title} description={description} />
            <dl className="divide-y divide-line">
              {skills.map((skill) => (
                <div key={skill.name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 py-4 first:pt-0 last:pb-0 lg:grid-cols-[32%_1fr_auto]">
                  <dt className="font-mono text-[0.9375rem] font-medium">{skill.name}</dt>
                  {'description' in skill && (
                    <dd className="col-span-2 text-sm leading-relaxed text-subtle lg:col-span-1">{skill.description}</dd>
                  )}
                  {'years' in skill && (
                    <dd className="col-start-2 row-start-1 font-mono text-sm text-highlight lg:col-start-3">
                      {skill.years}yr
                    </dd>
                  )}
                  {'year' in skill && <dd className="col-end-[-1] font-mono text-sm text-highlight">{skill.year}</dd>}
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <CtaPanel
        title="プロジェクトでの活用事例をご覧ください"
        description="これらのスキルを活用した具体的なプロジェクト実績をご紹介しています。"
        links={[{ href: '/projects', text: 'プロジェクトを見る' }]}
      />
    </PageShell>
  );
}
