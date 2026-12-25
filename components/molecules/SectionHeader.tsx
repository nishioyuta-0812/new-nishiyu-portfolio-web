interface SectionHeaderProps {
  title: string;
  description?: string;
  className?: string;
}

export const SectionHeader = ({ title, description, className }: SectionHeaderProps) => (
  <div className={className}>
    <h2 className="flex items-start gap-3 text-xl font-semibold leading-snug [text-wrap:balance] before:mt-[0.5lh] before:h-1.5 before:w-1.5 before:shrink-0 before:-translate-y-1/2 before:rounded-full before:bg-secondary md:text-2xl">
      {title}
    </h2>
    {description && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-subtle">{description}</p>}
  </div>
);
