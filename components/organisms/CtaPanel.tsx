import { HudCard } from '@/components/molecules/HudCard';
import { SectionHeader } from '@/components/molecules/SectionHeader';

interface CtaPanelProps {
  label: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}

export const CtaPanel = ({ label, title, description, children }: CtaPanelProps) => {
  return (
    <section>
      <HudCard cornerSize="lg" hover={false} className="px-6 py-14 md:px-12">
        <div className="flex flex-col items-center gap-8 text-center">
          <SectionHeader label={label} title={title} description={description} />
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            {children}
          </div>
        </div>
      </HudCard>
    </section>
  );
};
