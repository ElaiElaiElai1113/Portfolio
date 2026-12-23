import { track } from "@/lib/measurement";
import { DirectSend } from "./DirectSend";
import { useContext, useEffect, useRef, useState } from 'react';
import { InquiryContext, type Inquiry } from '@/lib/inquiry';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card';
import { Copy, Mail, Send } from 'lucide-react';
import { CONTACT_EMAIL, buildContactMailtoUrl, contactMessage } from '@/lib/site';

const formSchema = z.object({
  name: z.string().trim(),
  email: z.string().trim().pipe(z.union([z.literal(''), z.string().email('Please enter a valid email address')])),
  subject: z.string().trim().min(3, 'Subject must be at least 3 characters'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters'),
});

type FormValues = z.infer<typeof formSchema>;

function formValues(draft?: Inquiry | null): FormValues {
  return {
    name: draft?.name ?? '',
    email: draft?.email ?? '',
    subject: draft?.subject ?? draft?.topic ?? '',
    message: draft?.message ?? '',
  };
}

export function AnimatedContactForm() {
  const inquiry = useContext(InquiryContext);
  const draft = inquiry?.[0];
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: formValues(draft),
  });

  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'manual'>('idle');
  const manual = useRef<HTMLTextAreaElement>(null);
  // The header dialog can edit the same message while this form is mounted.
  // Only reset for an external edit, so typing keeps the caret and validation.
  const { getValues, reset } = form;
  useEffect(() => {
    if (!draft) return;
    const next = formValues(draft);
    const current = getValues();
    if (next.subject !== current.subject || next.message !== current.message ||
        next.name !== current.name || next.email !== current.email) {
      reset(next);
      setCopyState('idle');
    }
  }, [draft, getValues, reset]);
  const copyMessage = form.handleSubmit(async (data) => {
    const body = contactMessage(data);
    try {
      await navigator.clipboard.writeText(body);
      if (body === contactMessage(form.getValues())) setCopyState('copied');
    } catch {
      if (body === contactMessage(form.getValues())) {
        setCopyState('manual');
        manual.current?.focus();
      }
    }
  });

  const onSubmit = (data: FormValues) => {
    track("email_draft");
    window.location.href = buildContactMailtoUrl(data);
  };

  return (
    <Card>
      <CardHeader>
        <h2 className="flex items-center gap-2 text-2xl font-semibold leading-none tracking-tight">
          <Mail className="h-5 w-5" />
          Add details to your email
        </h2>
        <CardDescription>
          Share the goal and any timing or budget constraints. I’ll reply within one business day.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            noValidate
            onChange={() => {
              setCopyState('idle');
              inquiry?.[1]({ topic: draft?.topic ?? 'General inquiry', ...getValues() });
            }}
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-6"
          >
            <div>
              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subject</FormLabel>
                    <FormControl>
                      <Input placeholder="Project Inquiry" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div>
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Tell me about your project..."
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <fieldset className="grid gap-3 sm:grid-cols-2">
              <legend className="mb-2 text-sm text-muted-foreground">Contact details</legend>
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input autoComplete="name" placeholder="John Doe" {...field} />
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
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input autoComplete="email" type="email" placeholder="john@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </fieldset>

            <DirectSend data={form.watch()} />
            <div>
              <div className="grid gap-2 sm:grid-cols-2">
                <Button type="submit" variant="outline" className="min-h-11">
                  <Send className="mr-2 h-4 w-4" /> Open Email Draft
                </Button>
                <Button type="button" variant="outline" className="min-h-11" onClick={copyMessage}>
                  <Copy className="mr-2 h-4 w-4" />
                  {copyState === 'copied' ? 'Message copied.' : 'Copy message'}
                </Button>
              </div>
              <p role="status" className="mt-2 text-center text-sm">
                {copyState === 'copied' && <span className="sr-only">Copied to clipboard.</span>}
                {copyState === 'manual' && 'Select and copy the message below.'}
              </p>
              {copyState === 'manual' && (
                <Textarea
                  ref={manual}
                  autoFocus
                  aria-label="Copy manually"
                  readOnly
                  value={contactMessage(form.getValues())}
                  className="mt-2 scroll-mb-4"
                  onFocus={({ currentTarget }) => {
                    currentTarget.select();
                    if (currentTarget.getBoundingClientRect().bottom > window.innerHeight) {
                      currentTarget.scrollIntoView({ block: 'nearest', behavior: 'instant' });
                    }
                  }}
                />
              )}
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Prefer to write directly?{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-primary hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
