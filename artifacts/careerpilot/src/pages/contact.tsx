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
import { Mail, Clock, MapPin, Send, MessageCircle, Calendar, CheckCircle2, AlertCircle } from 'lucide-react';

// ─── Formspree endpoint ────────────────────────────────────────────────────────
// Replace YOUR_FORM_ID with your actual Formspree form ID, e.g. "xabcdefg"
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

// ─── WhatsApp link ─────────────────────────────────────────────────────────────
// Replace with your actual WhatsApp Business link, e.g. "https://wa.me/15551234567"
const WHATSAPP_LINK = 'https://wa.me/YOUR_NUMBER';
// ──────────────────────────────────────────────────────────────────────────────

const contactFormSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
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
      phone: '',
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
          phone: data.phone || '',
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
      <section className="py-24 bg-card border-b border-border">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Let's Get You Hired.</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tell us where you want to go. We'll build the documents that get you there. Fill out the form and expect a response within 24 business hours.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Quick Contact Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
            <Button asChild variant="outline" className="w-full h-16 text-lg border-border hover:border-primary/50 hover:bg-secondary/50">
              <a href="mailto:careerpilot05@gmail.com">
                <Mail className="w-5 h-5 mr-3 text-primary" /> Email Us
              </a>
            </Button>
            <Button asChild variant="outline" className="w-full h-16 text-lg border-border hover:border-primary/50 hover:bg-secondary/50">
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                <MessageCircle className="w-5 h-5 mr-3 text-primary" /> WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" className="w-full h-16 text-lg border-border hover:border-primary/50 hover:bg-secondary/50">
              <a href="#contact-form">
                <Calendar className="w-5 h-5 mr-3 text-primary" /> Book Free Consultation
              </a>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-12">

            {/* Contact Info */}
            <div className="md:col-span-1 space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                <p className="text-muted-foreground mb-8">
                  Not sure which service is right for you? We're happy to help you figure it out. Reach out and we'll recommend the best package for your goals and timeline.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Email Us</h4>
                    <a
                      href="mailto:careerpilot05@gmail.com"
                      className="text-muted-foreground text-sm hover:text-primary transition-colors break-all"
                    >
                      careerpilot05@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Business Hours</h4>
                    <p className="text-muted-foreground text-sm">Monday–Friday, 9:00 AM – 6:00 PM EST<br />We respond to every inquiry within 24 business hours.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Location</h4>
                    <p className="text-muted-foreground text-sm">Fully remote. Serving job seekers worldwide — wherever you are, we can help.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-2" id="contact-form">
              <Card className="bg-card border-border shadow-lg">
                <CardContent className="p-8">

                  {/* ── Success state ── */}
                  {submitStatus === 'success' ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center gap-6">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <CheckCircle2 className="w-8 h-8 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-bold text-foreground">Message Received!</h3>
                        <p className="text-muted-foreground text-lg max-w-md">
                          Thank you! We've received your message and will contact you within 24 hours.
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        className="border-border hover:bg-secondary mt-2"
                        onClick={() => setSubmitStatus('idle')}
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                        {/* ── Error banner ── */}
                        {submitStatus === 'error' && (
                          <div className="flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
                            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                            <span>Something went wrong. Please try again or email us directly at <a href="mailto:careerpilot05@gmail.com" className="underline hover:text-red-300">careerpilot05@gmail.com</a>.</span>
                          </div>
                        )}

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

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone Number (Optional)</FormLabel>
                                <FormControl>
                                  <Input type="tel" placeholder="+1 (555) 000-0000" className="bg-background" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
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
                                    <SelectItem value="other">Other Inquiry</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Your Message</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Tell us about your current situation, target roles, and what you're hoping to achieve. The more detail you share, the better we can help."
                                  className="min-h-[150px] bg-background"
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
                          className="w-full md:w-auto mt-4 hover-elevate disabled:opacity-70"
                        >
                          {submitStatus === 'loading' ? (
                            <>Sending…<span className="ml-2 w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin inline-block" /></>
                          ) : (
                            <>Send My Request <Send className="w-4 h-4 ml-2" /></>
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
