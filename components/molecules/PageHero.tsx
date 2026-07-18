import { Reveal } from '@/components/molecules/Reveal';

interface PageHeroProps {
  label: string;
  title: string;
  lead?: string;
}

export const PageHero = ({ label, title, lead }: PageHeroProps) => {
  return (
    <section className="flex min-h-[45vh] flex-col items-center justify-center text-center">
      <Reveal className="max-w-4xl space-y-6">
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-primary/50" />
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-secondary/60">
            {label}
          </span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-primary/50" />
        </div>
        <h1 className="font-jp text-[length:var(--text-h1)] font-bold tracking-wide text-foreground">
          {title}
        </h1>
        {lead && (
          <p className="mx-auto max-w-2xl leading-relaxed text-muted-foreground">
            {lead}
          </p>
        )}
      </Reveal>
    </section>
  );
};
