import { Reveal } from '@/components/molecules/Reveal';

interface ValueCardProps {
  title: string;
  description: string;
}

export const ValueCard = ({ title, description }: ValueCardProps) => (
  <Reveal className="py-5 last:pb-0 motion-reduce:translate-y-0 motion-reduce:opacity-100">
    <h3 className="font-semibold">{title}</h3>
    <p className="mt-2 text-sm leading-relaxed text-subtle">{description}</p>
  </Reveal>
);
