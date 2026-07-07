import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent } from '@/components/ui/card';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Mail, Clock, Globe, Send, CheckCircle2, AlertCircle } from 'lucide-react';

// ─── Formspree endpoint ────────────────────────────────────────────────────────
// Replace with your actual Formspree endpoint, e.g. "https://formspree.io/f/xabcdefg"
const FORMSPREE_ENDPOINT = 'PASTE YOUR FORMSPREE ENDPOINT HERE';
// ──────────────────────────────────────────────────────────────────────────────

const contactFormSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  service: z.string().min(1, 'Please select a service'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;
type SubmitStatus = 'idle' | 'loading' | 'success' | 'error';

export default function ContactPage() {
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      service: '',
      message: '',
    },
  });

  async function onSubmit(data: ContactFormValues) {
    setSubmitStatus('loading');
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: data.fullName,
          email: data.email,
          service: data.service,
          message: data.message,
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        form.reset();
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    }
  }

  return (
    <div className="w-full">

      {/* Hero */}
      <section className="py-24 bg-card border-b border-border relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent -z-0" />
        <div className="container mx-auto px-4 max-w-3xl text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-sm font-medium text-muted-foreground mb-6">
            <Mail className="w-4 h-4 text-primary" />
            <span>Contact Us</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Get in Touch</h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Ready to invest in your career? Have a question about our services? We'd love to hear from you. Send us a message and we'll respond within 24 hours.
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-5 gap-12 items-start">

            {/* ── Left column: contact info ── */}
            <div className="md:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Not sure which service is right for you? Drop us a message and we'll recommend the best fit for your goals, experience level, and timeline — no obligation.
                </p>
              </div>

              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Email Us</h3>
                    <a
                      href="mailto:careerpilot05@gmail.com"
                      className="text-primary text-sm hover:text-primary/80 transition-colors break-all font-medium"
                    >
                      careerpilot05@gmail.com
                    </a>
                    <p className="text-muted-foreground text-xs mt-1">We reply to every message personally.</p>
                  </div>
                </div>

                {/* Response time */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Response Time</h3>
                    <p className="text-muted-foreground text-sm">Within 24 business hours</p>
                    <p className="text-muted-foreground text-xs mt-1">Monday – Friday, 9 AM – 6 PM EST</p>
                  </div>
                </div>

                {/* Global */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                    <Globe className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Worldwide Service</h3>
                    <p className="text-muted-foreground text-sm">Fully remote. We work with clients in every country — all services delivered digitally.</p>
                  </div>
                </div>
              </div>

              {/* Reassurance card */}
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <p className="text-sm text-foreground leading-relaxed">
                    <span className="font-semibold text-primary">Not sure where to start?</span> Just tell us your current situation and target role. We'll take it from there and recommend exactly what you need.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* ── Right column: form ── */}
            <div className="md:col-span-3" id="contact-form">
              <Card className="bg-card border-border shadow-lg">
                <CardContent className="p-8">

                  {/* Success state */}
                  {submitStatus === 'success' ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center gap-6">
                      <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <CheckCircle2 className="w-10 h-10 text-primary" />
                      </div>
                      <div className="space-y-3">
                        <h3 className="text-2xl font-bold text-foreground">Message Sent!</h3>
                        <p className="text-muted-foreground text-lg max-w-sm mx-auto leading-relaxed">
                          Thank you! Your message has been sent successfully. We'll get back to you within 24 hours.
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        className="border-border hover:bg-secondary"
                        onClick={() => setSubmitStatus('idle')}
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                        {/* Error banner */}
                        {submitStatus === 'error' && (
                          <div className="flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
                            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                            <span>
                              Something went wrong. Please try again, or email us directly at{' '}
                              <a href="mailto:careerpilot05@gmail.com" className="underline hover:text-red-300">
                                careerpilot05@gmail.com
                              </a>.
                            </span>
                          </div>
                        )}

                        {/* Name + Email */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="fullName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Full Name</FormLabel>
                                <FormControl>
                                  <Input placeholder="Your full name" className="bg-background" {...field} />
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
                                <FormLabel>Email Address</FormLabel>
                                <FormControl>
                                  <Input type="email" placeholder="you@example.com" className="bg-background" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        {/* Service */}
                        <FormField
                          control={form.control}
                          name="service"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Service Interested In</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-background">
                                    <SelectValue placeholder="Select a service" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="resume">Resume Writing</SelectItem>
                                  <SelectItem value="cover-letter">Cover Letter</SelectItem>
                                  <SelectItem value="linkedin">LinkedIn Optimization</SelectItem>
                                  <SelectItem value="package">Career Launch Package</SelectItem>
                                  <SelectItem value="other">Other / Not Sure Yet</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        {/* Message */}
                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Your Message</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Tell us about your current situation, target roles, and what you're hoping to achieve. The more detail you share, the better we can help."
                                  className="min-h-[160px] bg-background"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button
                          type="submit"
                          size="lg"
                          disabled={submitStatus === 'loading'}
                          className="w-full md:w-auto hover-elevate disabled:opacity-70"
                        >
                          {submitStatus === 'loading' ? (
                            <>
                              Sending…
                              <span className="ml-2 w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin inline-block" />
                            </>
                          ) : (
                            <>
                              Send My Message <Send className="w-4 h-4 ml-2" />
                            </>
                          )}
                        </Button>
                      </form>
                    </Form>
                  )}

                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
