import React from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { motion } from 'framer-motion';
import { 
  Target, 
  Settings, 
  Star, 
  Zap, 
  FileText, 
  Linkedin, 
  Briefcase, 
  Rocket,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

export default function HomePage() {
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20"></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-primary/20 blur-[120px] rounded-full"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 max-w-5xl text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="space-y-8"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border text-sm font-medium text-muted-foreground mb-4">
              <SparklesIcon className="w-4 h-4 text-primary" />
              <span>AI-Powered Career Services</span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
              Land More Interviews. <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Faster.</span>
            </motion.h1>
            
            <motion.p variants={fadeUp} className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              CareerPilot is your AI-powered career co-pilot — crafting ATS-friendly resumes, compelling cover letters, and optimized LinkedIn profiles that get you noticed.
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/services">
                <Button size="lg" className="h-14 px-8 rounded-full text-lg w-full sm:w-auto hover-elevate">
                  Get Started <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="h-14 px-8 rounded-full text-lg w-full sm:w-auto hover-elevate bg-background/50 backdrop-blur-sm border-border">
                  View Services
                </Button>
              </Link>
            </motion.div>
            
            <motion.div variants={fadeUp} className="pt-12 flex items-center justify-center gap-8 text-muted-foreground/60 text-sm font-medium">
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> No templates</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> ATS-Optimized</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Fast Turnaround</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-card/30 border-y border-border">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Job Seekers Trust CareerPilot</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine human expertise with advanced AI to deliver materials that beat the algorithms and impress hiring managers.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Target, title: "ATS-Optimized", desc: "Passes applicant tracking systems with expert keyword targeting." },
              { icon: Settings, title: "Tailored to You", desc: "Every document is customized for your industry, role, and career stage." },
              { icon: Star, title: "Expert-Crafted", desc: "Built by career professionals who know what hiring managers want." },
              { icon: Zap, title: "Fast Turnaround", desc: "Professional results delivered quickly so you never miss a deadline." }
            ].map((feature, i) => (
              <Card key={i} className="bg-card border-border hover:border-primary/50 transition-colors duration-300 group hover-elevate">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-32 relative">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">What We Do Best</h2>
              <p className="text-lg text-muted-foreground">
                Comprehensive career services designed to elevate your professional narrative and accelerate your job search.
              </p>
            </div>
            <Link href="/services">
              <Button variant="ghost" className="group">
                View all services <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: FileText, title: "ATS-Friendly Resume", desc: "Keyword-optimized, professionally formatted resumes designed to get you past the initial screen." },
              { icon: FileText, title: "Cover Letter Writing", desc: "Compelling, tailored letters for every application that highlight your unique value proposition." },
              { icon: Linkedin, title: "LinkedIn Optimization", desc: "Profile rewrite that attracts recruiters, improves your search ranking, and builds your brand." },
              { icon: Rocket, title: "Career Launch Package", desc: "The complete bundle for serious job seekers. Resume, cover letter, LinkedIn, and coaching.", accent: true }
            ].map((service, i) => (
              <Card key={i} className={`relative overflow-hidden group ${service.accent ? 'border-primary/50 shadow-[0_0_30px_-10px_rgba(59,130,246,0.3)]' : 'border-border'}`}>
                {service.accent && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
                    Most Popular
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <CardContent className="p-8 relative z-10 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-8 flex-1 text-lg">{service.desc}</p>
                  <Link href="/services" className="text-primary font-medium flex items-center group/link mt-auto w-max">
                    Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Your Path to Career Success</h2>
            <p className="text-lg text-muted-foreground">A streamlined process to get you interview-ready in days, not weeks.</p>
          </div>
          
          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 z-0"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
              {[
                { step: "01", title: "Share Your Story", desc: "Fill out our intake form with your background, target roles, and career goals." },
                { step: "02", title: "We Craft Your Documents", desc: "Our experts build your personalized, ATS-optimized career materials." },
                { step: "03", title: "Land More Interviews", desc: "Apply with confidence, beat the algorithms, and start getting callbacks." }
              ].map((step, i) => (
                <div key={i} className="text-center relative">
                  <div className="w-16 h-16 mx-auto bg-card border-2 border-primary rounded-full flex items-center justify-center text-xl font-bold text-primary mb-6 shadow-lg shadow-primary/20">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Success Stories</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of professionals who have transformed their careers.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { quote: "The resume rewrite completely changed my job search. I went from getting zero callbacks to landing interviews at three major tech companies within a week.", name: "Sarah M.", role: "Software Engineer at a Fortune 500" },
              { quote: "CareerPilot captured my experience perfectly. The cover letter was so specific and well-written that the hiring manager actually brought it up during my interview.", name: "David L.", role: "Marketing Director" },
              { quote: "My LinkedIn profile views skyrocketed after they optimized it. Recruiters are now reaching out to me instead of the other way around. Worth every penny.", name: "Elena R.", role: "Product Manager" }
            ].map((testimonial, i) => (
              <Card key={i} className="bg-card border-border">
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-6 text-primary">
                    {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
                  </div>
                  <p className="text-lg mb-8 leading-relaxed">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-lg font-bold text-muted-foreground border border-border">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-card/50 border-t border-border">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>
          
          <Accordion type="single" collapsible className="w-full">
            {[
              { q: "What is an ATS-friendly resume?", a: "An ATS (Applicant Tracking System) friendly resume is formatted and written specifically to be easily parsed by the software employers use to screen candidates. It uses standard headings, avoids complex formatting like tables that confuse the system, and includes the specific keywords relevant to the job you're applying for." },
              { q: "How long does the process take?", a: "Our standard turnaround time is 5-7 business days from the moment we receive your completed intake form. We also offer expedited 3-day turnaround options for an additional fee." },
              { q: "Do you tailor documents to specific job postings?", a: "Yes. In our intake process, we ask for 2-3 links to jobs you're targeting. We then analyze those postings to ensure your resume and cover letter highlight the exact skills and experiences those employers are seeking." },
              { q: "What industries do you specialize in?", a: "Our team has experience across a wide range of industries including Tech, Finance, Healthcare, Marketing, Sales, Engineering, and more. Our AI-assisted research tools allow us to quickly adapt to niche industries as well." },
              { q: "Is my information kept confidential?", a: "Absolutely. We employ strict data security measures and will never share your personal information, work history, or contact details with third parties." },
              { q: "What makes CareerPilot different from templates?", a: "Unlike template sites where you just fill in the blanks, CareerPilot involves real strategic writing. We don't just format your existing text—we rewrite, restructure, and optimize it based on current hiring trends and ATS algorithms." }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="text-left text-lg font-medium hover:text-primary transition-colors py-6">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background"></div>
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to Take Off?</h2>
          <p className="text-xl text-muted-foreground mb-10">
            Join hundreds of professionals who've transformed their career trajectory with CareerPilot.
          </p>
          <Link href="/contact">
            <Button size="lg" className="h-16 px-10 rounded-full text-xl shadow-lg shadow-primary/25 hover-elevate">
              Start Your Journey <Rocket className="ml-3 w-6 h-6" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

function SparklesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}
