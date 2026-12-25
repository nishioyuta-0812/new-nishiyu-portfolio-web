interface PageHeroProps {
  title: string;
  titleEn: string;
  lead?: string;
}

export const PageHero = ({ title, titleEn, lead }: PageHeroProps) => (
  <header className="grid items-center gap-5 lg:grid-cols-2 lg:gap-[4%]">
    <h1 className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
      <span lang="en" className="orbital-heading items-baseline text-[length:var(--text-display)] before:self-center">{titleEn}</span>
      <span className="text-sm font-medium text-highlight md:text-base">{title}</span>
    </h1>
    {lead && <p className="max-w-2xl text-sm leading-[1.9] text-subtle md:text-base md:leading-loose">{lead}</p>}
  </header>
);
