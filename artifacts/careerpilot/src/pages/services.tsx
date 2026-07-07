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
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Documents That Open Doors</h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Every service is built around one outcome: more interviews. From a single resume to a complete career overhaul, we craft the materials that get hiring managers to say yes.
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
                <p className="text-muted-foreground text-sm">Most resumes never reach a recruiter. Yours will — and it'll make them want to call.</p>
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
                    Request My Resume <ChevronRight className="w-4 h-4 ml-1" />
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
                <p className="text-muted-foreground text-sm">The letter that makes a hiring manager put down the stack and call you first.</p>
              </div>
              <div className="md:w-2/3 p-8">
                <h3 className="text-lg font-semibold mb-4">What's included:</h3>
                <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-6 mb-8">
                  {[
                    "Written specifically for your target role",
                    "Articulates your unique value clearly",
                    "Speaks directly to what the employer needs",
                    "Confident, professional tone that demands attention",
                    "ATS-compatible format",
                    "Fast turnaround — never miss a deadline"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <Button className="hover-elevate">
                    Request My Cover Letter <ChevronRight className="w-4 h-4 ml-1" />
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
                <p className="text-muted-foreground text-sm">Turn your LinkedIn from a digital afterthought into an inbound interview machine.</p>
              </div>
              <div className="md:w-2/3 p-8">
                <h3 className="text-lg font-semibold mb-4">What's included:</h3>
                <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-6 mb-8">
                  {[
                    "Headline rewritten to attract the right roles",
                    "Summary that tells your story and sells your value",
                    "Experience section reframed around impact, not duties",
                    "Keyword strategy to rank higher in recruiter searches",
                    "Skills section optimized for endorsements and visibility",
                    "Actionable advice to grow your network strategically"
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
                <p className="text-muted-foreground text-sm">The full arsenal. For job seekers who are done waiting and ready to move.</p>
              </div>
              <div className="md:w-2/3 p-8">
                <h3 className="text-lg font-semibold mb-4">Everything included:</h3>
                <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-6 mb-8">
                  {[
                    "ATS-Optimized Resume — built from scratch",
                    "Tailored Cover Letter for your target role",
                    "Full LinkedIn Profile Optimization",
                    "1:1 career strategy consultation (45 min)",
                    "30-day post-delivery support",
                    "Priority turnaround — delivered in 2–3 days"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-foreground font-medium">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <Button size="lg" className="hover-elevate w-full sm:w-auto">
                    Request the Full Package <ChevronRight className="w-4 h-4 ml-1" />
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
