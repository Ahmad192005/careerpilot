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
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Elevating Careers.</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We are a team of career experts, hiring managers, and technologists dedicated to helping you navigate the modern job market.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              At CareerPilot, our mission is simple: to make career success accessible to everyone. We believe that every job seeker deserves a professional, polished presence that accurately represents their skills and potential.
            </p>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-24 bg-card/50 border-y border-border">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">What We Do</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We specialize in creating ATS-friendly resumes, compelling cover letters, and optimized LinkedIn profiles that help students, graduates, and professionals stand out in today's competitive job market.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our expert team combines industry knowledge with AI-powered insights to deliver personalized career documents that get results.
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
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground text-lg">The principles that guide everything we do.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "Integrity", desc: "We deliver honest, ethical, and transparent career advice." },
              { icon: Award, title: "Excellence", desc: "Every document we produce meets the highest professional standards." },
              { icon: Users, title: "Empowerment", desc: "We equip job seekers with tools and confidence to succeed." },
              { icon: Lightbulb, title: "Innovation", desc: "We stay ahead of hiring trends so you always have an edge." }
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
            <h2 className="text-3xl font-bold mb-8 text-center">What Sets Us Apart</h2>
            <div className="space-y-12">
              {[
                { title: "Human Expertise + AI Power", desc: "We combine career professional expertise with cutting-edge AI to create documents that are both human and algorithmically optimized." },
                { title: "Results-Driven Approach", desc: "We focus on outcomes: more callbacks, more interviews, more offers. Everything is built to generate momentum." },
                { title: "Personalized Service", desc: "No templates, no cookie-cutters — everything is built around your unique story and specific target roles." }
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
            <h2 className="text-3xl font-bold mb-6">Our Promise to You</h2>
            <p className="text-xl leading-relaxed font-medium mb-8">
              "We don't just write resumes — we craft career stories. Every document is tailored, every word is intentional, and every client gets our full attention. Your success is our success."
            </p>
            <p className="text-muted-foreground">
              CareerPilot is committed to your long-term career growth. Whether you're just starting out or making a senior-level pivot, we're with you every step of the way.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
}
