import { PageHero } from '@/components/molecules/PageHero';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { ContactForm } from '@/components/organisms/ContactForm';
import { ContactInfo } from '@/components/organisms/ContactInfo';
import { PageShell } from '@/components/template/PageShell';

export default function Contact() {
  return (
    <PageShell>
      <PageHero titleEn="Contact" title="お問い合わせ" />
      <div className="grid gap-y-10 border-t border-line pt-8 lg:grid-cols-[38%_1fr] lg:gap-x-[14%] lg:pt-12">
        <section>
          <SectionHeader
            title="連絡先"
            description="プロジェクトのご相談やお問い合わせは、下記フォームよりお気軽にご連絡ください。通常2営業日以内にご返信させていただきます。"
          />
          <ContactInfo />
        </section>
        <ContactForm />
      </div>
    </PageShell>
  );
}
