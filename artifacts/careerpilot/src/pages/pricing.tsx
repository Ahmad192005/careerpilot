import React from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Check } from 'lucide-react';

export default function PricingPage() {
  return (
    <div className="w-full">
      <section className="py-24 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background -z-10"></div>
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Invest Once. Interview More.</h1>
            <p className="text-xl text-muted-foreground">
              One great resume can unlock dozens of opportunities. Our packages are priced to deliver serious return — starting from just $29.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Tier 1 */}
            <Card className="flex flex-col bg-card border-border hover:border-primary/30 transition-colors">
              <CardHeader>
                <CardTitle className="text-2xl">Professional</CardTitle>
                <CardDescription>One powerful document. One focused job search. The fastest way to start getting responses.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="mb-8">
                  <p className="text-sm text-muted-foreground font-medium mb-1">Starting from</p>
                  <span className="text-5xl font-extrabold text-foreground">$29</span>
                </div>
                <ul className="space-y-4">
                  {[
                    "ATS-Optimized Resume OR Cover Letter",
                    "1 round of revisions until you're happy",
                    "PDF delivery — ready to submit immediately",
                    "5–7 business day turnaround",
                    "100% satisfaction guarantee"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/contact" className="w-full">
                  <Button variant="outline" className="w-full border-border bg-transparent hover:bg-secondary">
                    Get a Quote
                  </Button>
                </Link>
              </CardFooter>
            </Card>

            {/* Tier 2 */}
            <Card className="flex flex-col bg-card border-primary relative shadow-[0_0_40px_-10px_rgba(59,130,246,0.3)] transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-sm font-bold px-4 py-1 rounded-full shadow-md">
                Most Popular
              </div>
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Professional Plus</CardTitle>
                <CardDescription>The complete application package. Everything recruiters want to see — done properly, delivered fast.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="mb-8">
                  <p className="text-sm text-primary/80 font-medium mb-1">Starting from</p>
                  <span className="text-5xl font-extrabold text-foreground">$59</span>
                </div>
                <ul className="space-y-4">
                  {[
                    "ATS-Optimized Resume AND Cover Letter",
                    "LinkedIn Profile Review + Recommendations",
                    "2 rounds of revisions — we get it right",
                    "PDF & Word formats delivered",
                    "3–5 business day turnaround",
                    "100% satisfaction guarantee"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/contact" className="w-full">
                  <Button className="w-full hover-elevate shadow-lg shadow-primary/25">
                    Get a Quote
                  </Button>
                </Link>
              </CardFooter>
            </Card>

            {/* Tier 3 */}
            <Card className="flex flex-col bg-card border-border hover:border-primary/30 transition-colors">
              <CardHeader>
                <CardTitle className="text-2xl">Career Launch</CardTitle>
                <CardDescription>Your full career presence, rebuilt from the ground up. For job seekers who are done playing small.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="mb-8">
                  <p className="text-sm text-muted-foreground font-medium mb-1">Starting from</p>
                  <span className="text-5xl font-extrabold text-foreground">$99</span>
                </div>
                <ul className="space-y-4">
                  {[
                    "Everything in Professional Plus",
                    "Full LinkedIn Profile Optimization",
                    "45-min 1:1 career strategy call",
                    "30 days of post-delivery email support",
                    "Priority 2–3 day turnaround",
                    "100% satisfaction guarantee"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/contact" className="w-full">
                  <Button variant="outline" className="w-full border-border bg-transparent hover:bg-secondary">
                    Get a Quote
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
          
          <div className="mt-16 text-center text-muted-foreground max-w-2xl mx-auto">
            <p>Not sure which package is right for you? <Link href="/contact" className="text-primary hover:underline font-medium">Send us a message</Link> — we'll recommend the best fit for your goals and timeline. All packages include a satisfaction guarantee and are delivered by real career professionals, not software.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
