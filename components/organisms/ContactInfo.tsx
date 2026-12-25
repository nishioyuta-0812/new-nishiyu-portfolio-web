import { ContactInfoCard } from '@/components/molecules/ContactInfoCard';
import { CONTACT_EMAIL } from '@/lib/contact-mail';

export const ContactInfo = () => (
  <div className="mt-6 divide-y divide-line border-t border-line">
    <ContactInfoCard title="メール">
      <a href={`mailto:${CONTACT_EMAIL}`} className="text-highlight hover:underline">
        {CONTACT_EMAIL}
      </a>
    </ContactInfoCard>
    <ContactInfoCard title="対応時間">
      平日 10:00 - 18:00
      <br />
      土日祝日を除く
    </ContactInfoCard>
    <ContactInfoCard title="SNS">Twitter: @yutakun_27</ContactInfoCard>
  </div>
);
