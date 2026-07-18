'use client';

import { HudCard } from '@/components/molecules/HudCard';
import { Reveal } from '@/components/molecules/Reveal';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { Briefcase, Code2, FileText, Laptop, Mail, Star } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Skill {
  name: string;
  icon: LucideIcon;
  description: string;
  code: string;
}

const SKILLS: readonly Skill[] = [
  { name: 'フロントエンド開発', icon: Laptop, description: 'React, Next.js, Vue, Nuxt.js, TypeScript', code: 'FE-001' },
  { name: 'バックエンド開発', icon: Code2, description: 'Node.js, Kotlin, Go, SQL', code: 'BE-002' },
  { name: 'プロジェクト管理', icon: Briefcase, description: 'アジャイル開発, Git', code: 'PM-003' },
  { name: '技術文書作成', icon: FileText, description: '設計書, API仕様書', code: 'DC-004' },
  { name: 'コミュニケーション', icon: Mail, description: 'チーム協業, 顧客折衝', code: 'CM-005' },
  { name: '品質管理', icon: Star, description: 'テスト設計, コードレビュー', code: 'QA-006' },
] as const;

export const SkillsSection = () => {
  return (
    <section>
      <Reveal className="mb-12">
        <SectionHeader label="CAPABILITY MATRIX" title="主なスキル" />
      </Reveal>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <Reveal key={skill.code} delay={index * 100}>
              <HudCard cornerSize="sm" className="h-full p-5">
                <div className="flex items-start gap-4">
                  <div className="rounded border border-primary/20 bg-primary/5 p-2.5 transition-all duration-300 group-hover:border-primary/30 group-hover:bg-primary/10">
                    <Icon className="h-5 w-5 text-primary/70 transition-colors duration-300 group-hover:text-primary" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="mb-1 flex items-center gap-2">
                      <span className="font-mono text-[10px] text-secondary/50">{skill.code}</span>
                    </div>
                    <h3 className="font-jp mb-1 text-sm font-semibold text-foreground/90 transition-colors duration-300 group-hover:text-foreground">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-muted-foreground/80 transition-colors duration-300 group-hover:text-muted-foreground">
                      {skill.description}
                    </p>
                  </div>
                </div>
              </HudCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};
