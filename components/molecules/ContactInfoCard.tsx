interface ContactInfoCardProps {
  title: string;
  children: React.ReactNode;
}

export const ContactInfoCard = ({ title, children }: ContactInfoCardProps) => (
  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-5 last:pb-0">
    <h3 className="w-20 font-medium">{title}</h3>
    <div className="text-sm leading-relaxed text-subtle">{children}</div>
  </div>
);
