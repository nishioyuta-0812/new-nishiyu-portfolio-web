import { SectionHeader } from '@/components/molecules/SectionHeader';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface CtaPanelProps {
  title: string;
  description?: string;
  links: { href: string; text: string }[];
}

export const CtaPanel = ({ title, description, links }: CtaPanelProps) => (
  <section className="flex flex-col gap-6 border-t border-line pt-10 lg:flex-row lg:items-center lg:justify-between lg:pt-16">
    <SectionHeader title={title} description={description} />
    <div className="flex flex-wrap gap-6">
      {links.map(({ href, text }) => (
        <Link key={href} href={href} className="orbital-link border-b border-primary">
          {text} <ArrowRight size={18} aria-hidden className="text-highlight" />
        </Link>
      ))}
    </div>
  </section>
);
