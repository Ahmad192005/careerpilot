import React from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, FileText, Linkedin, Briefcase, ChevronRight } from 'lucide-react';

export default function ServicesPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-card border-b border-border relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-primary/5 blur-[100px] -z-10"></div>
        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Our Career Services</h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Everything you need to land the interview — professionally crafted, ATS-optimized, and tailored to you.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-5xl space-y-16">
          {/* Service 1 */}
          <Card className="overflow-hidden border-border bg-card hover:border-border transition-colors">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/3 bg-secondary/50 p-8 flex flex-col justify-center border-r border-border">
                <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-6">
                  <FileText className="w-7 h-7 text-primary" />
                </div>
                <h2 className="text-2xl font-bold mb-2">ATS-Friendly Resume</h2>
                <p className="text-muted-foreground text-sm">Engineered to pass the algorithms and impress the human reading it.</p>
              </div>
              <div className="md:w-2/3 p-8">
                <h3 className="text-lg font-semibold mb-4">What's included:</h3>
                <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-6 mb-8">
                  {[
                    "ATS keyword optimization",
                    "Professional formatting",
                    "Tailored to target job posting",
                    "Achievement-focused bullet points",
                    "Multiple format options (PDF, Word)",
                    "Unlimited revisions"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <Button className="hover-elevate">
                    Get Your Resume <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>

          {/* Service 2 */}
          <Card className="overflow-hidden border-border bg-card hover:border-border transition-colors">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/3 bg-secondary/50 p-8 flex flex-col justify-center border-r border-border">
                <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-6">
                  <FileText className="w-7 h-7 text-primary" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Cover Letter Writing</h2>
                <p className="text-muted-foreground text-sm">A compelling narrative that connects your background to their needs.</p>
              </div>
              <div className="md:w-2/3 p-8">
                <h3 className="text-lg font-semibold mb-4">What's included:</h3>
                <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-6 mb-8">
                  {[
                    "Personalized to each application",
                    "Highlights unique value proposition",
                    "Addresses employer pain points",
                    "Professional tone and structure",
                    "ATS-compatible format",
                    "Quick turnaround"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <Button className="hover-elevate">
                    Get Your Cover Letter <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>

          {/* Service 3 */}
          <Card className="overflow-hidden border-border bg-card hover:border-border transition-colors">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/3 bg-secondary/50 p-8 flex flex-col justify-center border-r border-border">
                <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-6">
                  <Linkedin className="w-7 h-7 text-primary" />
                </div>
                <h2 className="text-2xl font-bold mb-2">LinkedIn Optimization</h2>
                <p className="text-muted-foreground text-sm">Transform your profile into a magnet for recruiters and hiring managers.</p>
              </div>
              <div className="md:w-2/3 p-8">
                <h3 className="text-lg font-semibold mb-4">What's included:</h3>
                <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-6 mb-8">
                  {[
                    "Headline and summary rewrite",
                    "Skills & endorsements optimization",
                    "Experience section enhancement",
                    "Profile keyword optimization",
                    "Recruiter visibility boost",
                    "Connection strategy tips"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <Button className="hover-elevate">
                    Optimize My LinkedIn <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>

          {/* Service 4 */}
          <Card className="overflow-hidden border-primary/50 bg-card hover:border-primary transition-colors shadow-[0_0_30px_-15px_rgba(59,130,246,0.2)] relative">
            <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-bl-lg z-10">
              Best Value
            </div>
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/3 bg-primary/5 p-8 flex flex-col justify-center border-r border-border relative">
                <div className="w-14 h-14 rounded-xl bg-primary text-primary-foreground flex items-center justify-center mb-6">
                  <Briefcase className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Career Launch Package</h2>
                <p className="text-muted-foreground text-sm">The complete bundle to maximize your job search success.</p>
              </div>
              <div className="md:w-2/3 p-8">
                <h3 className="text-lg font-semibold mb-4">Everything included:</h3>
                <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-6 mb-8">
                  {[
                    "ATS-Friendly Resume",
                    "Professional Cover Letter",
                    "Full LinkedIn Optimization",
                    "Career consultation call",
                    "30-day post-delivery support",
                    "Priority turnaround"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-foreground font-medium">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <Button size="lg" className="hover-elevate w-full sm:w-auto">
                    Get the Full Package <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>

        </div>
      </section>
    </div>
  );
}
