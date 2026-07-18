"use client";

import { PageHero } from '@/components/molecules/PageHero';
import { Reveal } from '@/components/molecules/Reveal';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { ContactForm } from '@/components/organisms/ContactForm';
import { ContactInfo } from '@/components/organisms/ContactInfo';
import { PageShell } from '@/components/template/PageShell';

export default function Contact() {
  return (
    <PageShell>
      <PageHero
        label="COMM CHANNEL"
        title="お問い合わせ"
        lead="プロジェクトのご相談やお問い合わせは、下記フォームよりお気軽にご連絡ください。通常2営業日以内にご返信させていただきます。"
      />

      {/* Contact Info */}
      <section>
        <Reveal>
          <SectionHeader label="CONTACT DATA" align="left" className="mb-8" />
          <ContactInfo />
        </Reveal>
      </section>

      {/* Contact Form */}
      <section>
        <Reveal>
          <SectionHeader label="TRANSMISSION FORM" align="left" className="mb-8" />
          <ContactForm />
        </Reveal>
      </section>
    </PageShell>
  );
}
