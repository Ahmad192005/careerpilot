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
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Simple, Transparent Pricing</h1>
            <p className="text-xl text-muted-foreground">
              Pricing announced soon. Contact us for a custom quote tailored to your specific career needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Tier 1 */}
            <Card className="flex flex-col bg-card border-border hover:border-primary/30 transition-colors">
              <CardHeader>
                <CardTitle className="text-2xl">Professional</CardTitle>
                <CardDescription>Perfect for targeted single-document needs.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="mb-8">
                  <span className="text-3xl font-bold text-muted-foreground">Contact for Pricing</span>
                </div>
                <ul className="space-y-4">
                  {[
                    "ATS-Friendly Resume OR Cover Letter",
                    "1 round of revisions",
                    "PDF delivery format",
                    "5-7 business day turnaround",
                    "Satisfaction guarantee"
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
            <Card className="flex flex-col bg-card border-primary relative shadow-lg shadow-primary/10 transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-sm font-bold px-4 py-1 rounded-full">
                Recommended
              </div>
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Professional Plus</CardTitle>
                <CardDescription>Our most popular option for job seekers.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="mb-8">
                  <span className="text-3xl font-bold text-foreground">Contact for Pricing</span>
                </div>
                <ul className="space-y-4">
                  {[
                    "ATS-Friendly Resume AND Cover Letter",
                    "LinkedIn Profile Review",
                    "2 rounds of revisions",
                    "PDF & Word delivery formats",
                    "3-5 business day turnaround",
                    "Satisfaction guarantee"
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
                  <Button className="w-full hover-elevate">
                    Get a Quote
                  </Button>
                </Link>
              </CardFooter>
            </Card>

            {/* Tier 3 */}
            <Card className="flex flex-col bg-card border-border hover:border-primary/30 transition-colors">
              <CardHeader>
                <CardTitle className="text-2xl">Career Launch</CardTitle>
                <CardDescription>The complete package for serious pivoting.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="mb-8">
                  <span className="text-3xl font-bold text-muted-foreground">Contact for Pricing</span>
                </div>
                <ul className="space-y-4">
                  {[
                    "Everything in Professional Plus",
                    "Full LinkedIn Optimization",
                    "Career consultation call (45 min)",
                    "30-day post-delivery support",
                    "Priority 2-3 day turnaround",
                    "Satisfaction guarantee"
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
            <p>All packages include personalized service and a satisfaction guarantee. Reach out to discuss your specific needs and timeline.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
