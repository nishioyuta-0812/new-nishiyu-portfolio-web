'use client';

import { SectionHeader } from '@/components/molecules/SectionHeader';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { CONTACT_EMAIL, buildMailBody, buildMailtoUrl } from '@/lib/contact-mail';
import { zodResolver } from '@hookform/resolvers/zod';
import { Copy, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

const formSchema = z.object({
  name: z.string().min(2, {
    message: '名前は2文字以上で入力してください。',
  }),
  email: z.string().email({
    message: '有効なメールアドレスを入力してください。',
  }),
  subject: z.string().min(5, {
    message: '件名は5文字以上で入力してください。',
  }),
  message: z.string().min(10, {
    message: 'メッセージは10文字以上で入力してください。',
  }),
});

const INPUT_CLASSES =
  'rounded-sm border-line bg-card text-foreground placeholder:text-muted-foreground';

export const ContactForm = () => {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    window.location.href = buildMailtoUrl(values);
    toast({
      title: 'まだ送信は完了していません',
      description: 'メールアプリが開いたら、内容を確認して送信してください。',
    });
  }

  async function onCopy(values: z.infer<typeof formSchema>) {
    try {
      await navigator.clipboard.writeText(
        `宛先: ${CONTACT_EMAIL}\n件名: ${values.subject}\n${buildMailBody(values)}`
      );
      toast({ title: '宛先と入力内容をコピーしました' });
    } catch {
      toast({
        className: 'border-destructive',
        title: 'コピーできませんでした',
        description: 'お手数ですが、入力内容を選択してコピーしてください。',
      });
    }
  }

  // 前回の「コピーしました」が残らないように、入力エラーのときも知らせる
  function onCopyInvalid() {
    toast({
      className: 'border-destructive',
      title: 'コピーできませんでした',
      description: '入力エラーを直してから、もう一度お試しください。',
    });
  }

  return (
    <section>
      <SectionHeader
        title="お問い合わせフォーム"
        description="入力してボタンを押すと、メールアプリが開きます。メールアプリで送信すると完了です。"
        className="mb-6"
      />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground">お名前</FormLabel>
                <FormControl>
                  <Input className={INPUT_CLASSES} placeholder="山田 太郎" {...field} />
                </FormControl>
                <FormMessage className="text-secondary" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground">メールアドレス</FormLabel>
                <FormControl>
                  <Input
                    className={INPUT_CLASSES}
                    placeholder="your@email.com"
                    type="email"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-secondary" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground">件名</FormLabel>
                <FormControl>
                  <Input className={INPUT_CLASSES} placeholder="お問い合わせ内容の要点" {...field} />
                </FormControl>
                <FormMessage className="text-secondary" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground">メッセージ</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="お問い合わせ内容の詳細をご記入ください"
                    className={`min-h-[9rem] ${INPUT_CLASSES}`}
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-secondary" />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            size="lg"
            className="h-auto w-full gap-2 whitespace-normal rounded-sm px-3 py-3"
          >
            <Send className="h-4 w-4" />
            メールアプリを開く
          </Button>
          <div className="space-y-4 text-sm leading-relaxed text-subtle">
            <p>
              メールアプリが開かない場合は、宛先と入力内容をコピーして{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-highlight hover:underline"
              >
                {CONTACT_EMAIL}
              </a>{' '}
              までお送りください。
            </p>
            <Button
              type="button"
              variant="outline"
              className="h-auto w-full gap-2 whitespace-normal rounded-sm border-line px-3 py-3 text-highlight hover:bg-muted hover:text-foreground"
              onClick={form.handleSubmit(onCopy, onCopyInvalid)}
            >
              <Copy className="h-4 w-4" />
              宛先と入力内容をコピー
            </Button>
          </div>
        </form>
      </Form>
    </section>
  );
};
