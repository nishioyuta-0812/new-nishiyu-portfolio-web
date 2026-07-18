'use client';

import { HudCard } from '@/components/molecules/HudCard';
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
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Send, User } from 'lucide-react';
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
  'bg-card/80 border-primary/10 text-foreground/80 placeholder:text-muted-foreground/40 focus:border-primary/40 focus:ring-primary/20';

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
    toast({
      title: 'お問い合わせを受け付けました',
      description: '内容を確認次第、ご連絡させていただきます。',
    });
    form.reset();
  }

  return (
    <HudCard cornerSize="lg" hover={false} className="p-6 md:p-8">
      <div className="mb-2 flex items-center gap-2">
        <div className="h-1.5 w-1.5 rounded-full bg-secondary/60" />
        <span className="font-mono text-[10px] tracking-[0.25em] text-secondary/50">MSG-COMPOSE</span>
      </div>
      <h2 className="font-jp text-2xl font-semibold text-foreground/90">お問い合わせフォーム</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        以下のフォームに必要事項をご入力ください。
      </p>
      <div className="mt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-xs tracking-wider text-primary/70">お名前</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-primary/40" />
                      <Input className={`pl-9 ${INPUT_CLASSES}`} placeholder="山田 太郎" {...field} />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-xs tracking-wider text-primary/70">メールアドレス</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-primary/40" />
                      <Input
                        className={`pl-9 ${INPUT_CLASSES}`}
                        placeholder="your@email.com"
                        type="email"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-xs tracking-wider text-primary/70">件名</FormLabel>
                  <FormControl>
                    <Input className={INPUT_CLASSES} placeholder="お問い合わせ内容の要点" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-xs tracking-wider text-primary/70">メッセージ</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="お問い合わせ内容の詳細をご記入ください"
                      className={`min-h-[200px] ${INPUT_CLASSES}`}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" variant="hud" className="w-full gap-2">
              <Send className="h-4 w-4" />
              送信する
            </Button>
          </form>
        </Form>
      </div>
    </HudCard>
  );
};
