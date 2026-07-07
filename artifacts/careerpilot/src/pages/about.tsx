import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Award, Users, Lightbulb, Target } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-card border-b border-border relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-sm font-medium text-muted-foreground mb-6">
            <Target className="w-4 h-4 text-primary" />
            <span>About Us</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">We're in Your Corner.</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            CareerPilot exists for one reason: to make sure your talent is never overlooked because of a poorly written resume. We're a team of career professionals and technologists who've seen the hiring process from both sides — and built the service we wish had existed.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-6">A Mission Worth Showing Up For</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Career success shouldn't be reserved for people who can afford a career coach or happen to know the right person. At CareerPilot, we make high-quality, professionally crafted career documents accessible to every job seeker — regardless of background, budget, or experience level. If you have the skills, we'll make sure the world sees them.
            </p>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-24 bg-card/50 border-y border-border">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">What We Actually Do</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We write ATS-optimized resumes, compelling cover letters, and high-converting LinkedIn profiles for job seekers who are serious about their next move. Every document is built from scratch — no templates, no shortcuts, no generic output.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our team combines deep hiring industry knowledge with AI-powered keyword research to create documents that pass the filters, impress the recruiters, and land you in the interview room.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full"></div>
              <div className="aspect-square rounded-2xl bg-secondary border border-border p-8 relative flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4 w-full h-full">
                  <div className="bg-card rounded-lg border border-border"></div>
                  <div className="bg-card rounded-lg border border-border opacity-50 translate-y-4"></div>
                  <div className="bg-card rounded-lg border border-border opacity-50 -translate-y-4"></div>
                  <div className="bg-primary/20 rounded-lg border border-primary/30"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">What We Stand For</h2>
            <p className="text-muted-foreground text-lg">The principles that shape every document we write and every client we serve.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "Integrity", desc: "We give honest assessments, not flattery. If your resume needs a complete rewrite, we'll tell you — and then we'll do it right." },
              { icon: Award, title: "Excellence", desc: "We don't ship documents we wouldn't be proud to submit ourselves. Every deliverable meets a high professional bar." },
              { icon: Users, title: "Empowerment", desc: "We don't just hand you a resume — we help you understand what makes it work, so you can own your story in every interview." },
              { icon: Lightbulb, title: "Innovation", desc: "Hiring is changing fast. We track ATS updates, recruiter preferences, and industry shifts so your documents are always ahead of the curve." }
            ].map((val, i) => (
              <Card key={i} className="bg-card border-border hover:border-primary/50 transition-colors">
                <CardContent className="p-8">
                  <val.icon className="w-10 h-10 text-primary mb-6" />
                  <h3 className="text-xl font-bold mb-3">{val.title}</h3>
                  <p className="text-muted-foreground">{val.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators & Promise */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-24">
            <h2 className="text-3xl font-bold mb-8 text-center">Why CareerPilot Outperforms the Alternatives</h2>
            <div className="space-y-12">
              {[
                { title: "Human Expertise Meets AI Precision", desc: "Generic AI tools produce generic resumes. We use AI for deep keyword research and ATS analysis, then layer real human writing and strategy on top — so your documents read like they were crafted by someone who actually knows your industry." },
                { title: "We Measure Success by Your Outcomes", desc: "We don't consider the job done when we hand over a file. We measure success by whether you're getting callbacks. That's why we build every document with a relentless focus on what moves the needle." },
                { title: "Truly Bespoke — Not Template-Driven", desc: "Every document starts from a blank page with your background and target roles in mind. We've never sent two clients the same resume, and we never will." }
              ].map((diff, i) => (
                <div key={i} className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-xl font-bold text-primary">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{diff.title}</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">{diff.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Card className="bg-primary/5 border-primary/20 text-center p-12">
            <h2 className="text-3xl font-bold mb-6">Our Promise to Every Client</h2>
            <p className="text-xl leading-relaxed font-medium mb-8">
              "We don't write resumes — we build the case for why you're the right hire. Every word is intentional, every bullet is strategic, and every document is reviewed until it's something we'd stake our reputation on. Because we are."
            </p>
            <p className="text-muted-foreground">
              Whether you're a recent graduate entering your first role, a mid-career professional pivoting industries, or a senior leader stepping into your next chapter — CareerPilot is with you from the first draft to the final offer.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
}
