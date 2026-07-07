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
  ArrowRight,
  Shield,
  RefreshCw,
  Check,
  X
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
      <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden py-16">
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
            <motion.div variants={fadeUp} className="inline-flex flex-wrap justify-center items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/80 border border-border text-xs sm:text-sm font-medium text-foreground"><Check className="w-3.5 h-3.5 text-primary" /> ATS-Friendly</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/80 border border-border text-xs sm:text-sm font-medium text-foreground"><Check className="w-3.5 h-3.5 text-primary" /> Human Reviewed</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/80 border border-border text-xs sm:text-sm font-medium text-foreground"><Check className="w-3.5 h-3.5 text-primary" /> Fast Turnaround</span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
              <span className="block text-white mb-2">Stop Getting Rejected.</span>
              <span className="block text-[#3b9eff]">Get More Interviews.</span>
            </motion.h1>
            
            <motion.p variants={fadeUp} className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              CareerPilot helps job seekers land more interviews through ATS-optimized resumes, personalized cover letters, and LinkedIn optimization crafted by career experts and enhanced with AI.
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/services">
                <Button size="lg" className="h-14 px-8 rounded-full text-lg w-full sm:w-auto shadow-[0_0_15px_rgba(59,130,246,0.5)] hover:shadow-[0_0_25px_rgba(59,130,246,0.8)] transition-shadow duration-300 animate-[pulse_2s_ease-in-out_infinite] relative group overflow-hidden">
                  <span className="absolute inset-0 w-full h-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span className="relative flex items-center">Get My Resume <ArrowRight className="ml-2 w-5 h-5" /></span>
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="h-14 px-8 rounded-full text-lg w-full sm:w-auto hover-elevate bg-background/50 backdrop-blur-sm border-border">
                  View Services
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-12 bg-card/10 border-t border-border">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "ATS Optimized", desc: "Engineered to clear applicant tracking systems so your resume reaches a real human — every time." },
              { icon: CheckCircle, title: "Human Reviewed", desc: "Every document is reviewed by an experienced career professional before it reaches you." },
              { icon: RefreshCw, title: "Unlimited Revisions", desc: "We refine your documents until they're exactly right. Your satisfaction is non-negotiable." },
              { icon: Zap, title: "Fast Delivery", desc: "Career-ready documents delivered in days, not weeks. Because opportunity doesn't wait." }
            ].map((item, i) => (
              <Card key={i} className="bg-card border-border hover:border-primary/40 hover:-translate-y-1 transition-all duration-300">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-card/30 border-y border-border">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">The Career Edge You've Been Missing</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Most resumes never reach a human. CareerPilot changes that — with documents precision-built to pass the algorithms and earn the interview.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Target, title: "ATS-Optimized", desc: "Over 75% of resumes are rejected before a human sees them. Ours are built to get through — and stand out on the other side." },
              { icon: Settings, title: "Tailored to You", desc: "We study your target roles and industry to make sure every word earns its place on the page." },
              { icon: Star, title: "Expert-Crafted", desc: "Written by professionals who've been inside the hiring process and know exactly what makes the cut." },
              { icon: Zap, title: "Fast Turnaround", desc: "No waiting weeks for results. Get polished, interview-ready documents before the next deadline hits." }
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
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Services That Get You Hired</h2>
              <p className="text-lg text-muted-foreground">
                Every service is built around one goal: getting you in front of the right people. We handle the documents — you focus on the interviews.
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
              { icon: FileText, title: "ATS-Friendly Resume", desc: "Increase your chances of getting interviews with professionally optimized resumes built for recruiters and ATS software.", btn: "Get My Resume" },
              { icon: FileText, title: "Cover Letter Writing", desc: "Make a compelling first impression with personalized cover letters that speak directly to what employers are looking for.", btn: "Write My Cover Letter" },
              { icon: Linkedin, title: "LinkedIn Optimization", desc: "Get discovered by recruiters with a fully optimized LinkedIn profile that builds credibility and drives inbound opportunities.", btn: "Optimize My LinkedIn" },
              { icon: Rocket, title: "Career Launch Package", desc: "Everything you need to land your next role — resume, cover letter, LinkedIn, and expert guidance in one complete package.", btn: "Launch My Career", accent: true }
            ].map((service, i) => (
              <Card key={i} className={`relative overflow-hidden group hover:border-primary/60 hover:shadow-[0_0_30px_-10px_rgba(59,130,246,0.4)] transition-all duration-300 ${service.accent ? 'border-primary/50 shadow-[0_0_30px_-10px_rgba(59,130,246,0.3)]' : 'border-border'}`}>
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
                    {service.btn} <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Section */}
      <section className="py-24 bg-card/30 border-y border-border overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Two Resumes. One Job. You Decide.</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The difference between getting ignored and getting the interview often comes down to how your resume is written — not what you've accomplished.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 relative">
            {/* VS Badge in the middle */}
            <div className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background border border-border items-center justify-center font-bold text-muted-foreground z-20 shadow-lg">
              VS
            </div>

            {/* Before Card */}
            <Card className="bg-background border-red-500/20 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-red-500/50"></div>
              <div className="absolute top-4 right-4 bg-red-500/10 text-red-500 text-xs font-bold px-3 py-1 rounded-full border border-red-500/20">
                BEFORE
              </div>
              <CardContent className="p-8">
                <div className="mb-8">
                  {/* Fake Header */}
                  <div className="w-48 h-8 bg-muted rounded mb-3 blur-[2px]"></div>
                  <div className="w-32 h-4 bg-muted/60 rounded mb-1 blur-[1px]"></div>
                  <div className="w-40 h-4 bg-muted/60 rounded blur-[1px]"></div>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-muted-foreground mb-3 text-sm uppercase tracking-wider">Experience</h4>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2 text-muted-foreground">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-muted-foreground/50 shrink-0"></span>
                        <span className="text-sm">Responsible for doing tasks and managing daily operations</span>
                      </li>
                      <li className="flex items-start gap-2 text-muted-foreground">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-muted-foreground/50 shrink-0"></span>
                        <span className="text-sm">Helped with team projects and organized meetings</span>
                      </li>
                      <li className="flex items-start gap-2 text-muted-foreground">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-muted-foreground/50 shrink-0"></span>
                        <span className="text-sm">Did various administrative work for the department</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-12 flex flex-wrap gap-2">
                  <span className="text-xs bg-red-500/10 text-red-400 px-2 py-1 rounded border border-red-500/20 flex items-center"><X className="w-3 h-3 mr-1" /> Poor formatting</span>
                  <span className="text-xs bg-red-500/10 text-red-400 px-2 py-1 rounded border border-red-500/20 flex items-center"><X className="w-3 h-3 mr-1" /> Weak bullets</span>
                  <span className="text-xs bg-red-500/10 text-red-400 px-2 py-1 rounded border border-red-500/20 flex items-center"><X className="w-3 h-3 mr-1" /> No ATS keywords</span>
                  <span className="text-xs bg-red-500/10 text-red-400 px-2 py-1 rounded border border-red-500/20 flex items-center"><X className="w-3 h-3 mr-1" /> Generic summary</span>
                </div>
              </CardContent>
            </Card>

            {/* After Card */}
            <Card className="bg-card border-primary/40 shadow-xl relative overflow-hidden shadow-primary/5">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-blue-400"></div>
              <div className="absolute top-4 right-4 bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full border border-primary/20 flex items-center gap-1">
                <Check className="w-3 h-3" /> ATS OPTIMIZED
              </div>
              <CardContent className="p-8">
                <div className="mb-8 flex flex-col items-start border-b border-border/50 pb-6">
                  {/* Clean Placeholder Header */}
                  <div className="w-56 h-8 bg-foreground/80 rounded mb-3"></div>
                  <div className="flex gap-3 w-full">
                    <div className="w-24 h-4 bg-muted rounded"></div>
                    <div className="w-32 h-4 bg-muted rounded"></div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-foreground mb-4 text-sm uppercase tracking-wider text-primary">Professional Experience</h4>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3 text-foreground">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm font-medium leading-relaxed">Increased team output by 32% through process optimization and implementing agile workflows</span>
                      </li>
                      <li className="flex items-start gap-3 text-foreground">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm font-medium leading-relaxed">Led cross-functional project delivering $120K in annual savings by identifying workflow bottlenecks</span>
                      </li>
                      <li className="flex items-start gap-3 text-foreground">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm font-medium leading-relaxed">Managed 5-person team, reducing onboarding time by 40% through developing new training materials</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap gap-2">
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded border border-primary/20 flex items-center"><Check className="w-3 h-3 mr-1" /> Modern design</span>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded border border-primary/20 flex items-center"><Check className="w-3 h-3 mr-1" /> Achievement bullets</span>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded border border-primary/20 flex items-center"><Check className="w-3 h-3 mr-1" /> ATS optimized</span>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded border border-primary/20 flex items-center"><Check className="w-3 h-3 mr-1" /> Professional branding</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center">
            <Link href="/services">
              <Button variant="outline" size="lg" className="border-border hover:bg-secondary">
                View Sample Resume
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">From Overlooked to Interview-Ready</h2>
            <p className="text-lg text-muted-foreground">Three straightforward steps separate you from more callbacks, more interviews, and more offers.</p>
          </div>
          
          <div className="relative">
            {/* Animated dashed line for desktop */}
            <div className="hidden md:block absolute top-10 left-[15%] right-[15%] h-[2px] z-0 overflow-hidden">
              <div className="w-full h-full bg-[linear-gradient(to_right,hsl(var(--primary))_50%,transparent_50%)] bg-[length:16px_2px] animate-[pulse_3s_linear_infinite] opacity-50"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
              {[
                { step: "01", title: "Tell Us Where You're Headed", desc: "Complete our intake form with your background, target roles, and career goals. The more we know, the stronger your documents." },
                { step: "02", title: "We Build Your Career Materials", desc: "Our team writes, optimizes, and refines your resume, cover letter, or LinkedIn profile — tailored to the exact roles you want." },
                { step: "03", title: "Apply with Confidence", desc: "Receive polished, ATS-ready documents and start submitting applications that actually get responses." }
              ].map((step, i) => (
                <div key={i} className="text-center relative group">
                  <div className="w-20 h-20 mx-auto bg-card border-2 border-primary rounded-full flex items-center justify-center text-xl font-bold text-primary mb-6 shadow-[0_0_15px_rgba(59,130,246,0.2)] group-hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] transition-shadow duration-300 relative">
                    {step.step}
                    <div className="absolute -bottom-1 -right-1 bg-primary text-primary-foreground rounded-full p-1 shadow-sm">
                      <Check className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Client Success Stories */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Real Results. Real Clients.</h2>
          </div>
          
          <Card className="bg-card border-border overflow-hidden relative shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10"></div>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
            <CardContent className="p-16 text-center relative z-10 flex flex-col items-center">
              <Star className="w-12 h-12 text-primary/40 mb-6" />
              <h3 className="text-3xl font-bold mb-4">Success Stories Coming Soon</h3>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                We're actively working with our first clients to get them interview-ready. The results are already speaking for themselves — and we'll be sharing them here soon. Your story could be next.
              </p>
              <Link href="/contact">
                <Button size="lg" className="h-14 px-8 rounded-full text-lg hover-elevate">
                  Become Our Next Success Story <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Meet the Founder */}
      <section className="py-24 bg-card/30 border-t border-border">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Built by Someone Who Gets It</h2>
          </div>
          
          <Card className="bg-background border-border shadow-md">
            <CardContent className="p-8 md:p-12 flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="w-24 h-24 shrink-0 rounded-full bg-card border-2 border-primary/30 flex items-center justify-center text-3xl font-bold text-foreground shadow-[0_0_20px_rgba(59,130,246,0.15)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
                <span className="relative z-10">AH</span>
              </div>
              <div className="text-center md:text-left space-y-4">
                <p className="text-lg text-foreground leading-relaxed">
                  "I built CareerPilot because I watched too many talented people get filtered out by systems that never gave them a fair shot. A poorly formatted resume shouldn't cost someone their dream job."
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  "We pair AI-powered optimization with genuine human expertise to make sure your documents don't just pass the filters — they make hiring managers stop scrolling and pick up the phone."
                </p>
                <p className="text-primary font-semibold italic">
                  "Every career deserves a real opportunity. That's the whole point."
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-card/50 border-t border-border">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Questions Answered Upfront</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">Everything you need to know before placing your order.</p>
          </div>
          
          <Accordion type="single" collapsible className="w-full">
            {[
              { q: "What is an ATS-friendly resume?", a: "An ATS (Applicant Tracking System) friendly resume is formatted and written specifically to be easily parsed by the software employers use to screen candidates. It uses standard headings, avoids complex formatting like tables that confuse the system, and includes the specific keywords relevant to the job you're applying for." },
              { q: "How long does the process take?", a: "Our standard turnaround time is 5-7 business days from the moment we receive your completed intake form. We also offer expedited 3-day turnaround options for an additional fee." },
              { q: "Do you tailor documents to specific job postings?", a: "Yes. In our intake process, we ask for 2-3 links to jobs you're targeting. We then analyze those postings to ensure your resume and cover letter highlight the exact skills and experiences those employers are seeking." },
              { q: "What industries do you specialize in?", a: "Our team has experience across a wide range of industries including Tech, Finance, Healthcare, Marketing, Sales, Engineering, and more. Our AI-assisted research tools allow us to quickly adapt to niche industries as well." },
              { q: "Is my information kept confidential?", a: "Absolutely. We employ strict data security measures and will never share your personal information, work history, or contact details with third parties." },
              { q: "What makes CareerPilot different from templates?", a: "Unlike template sites where you just fill in the blanks, CareerPilot involves real strategic writing. We don't just format your existing text—we rewrite, restructure, and optimize it based on current hiring trends and ATS algorithms." },
              { q: "Can you rewrite my existing resume?", a: "Yes! We specialize in transforming existing resumes into ATS-optimized, achievement-focused documents that stand out to recruiters." },
              { q: "Do you work with fresh graduates?", a: "Absolutely. We work with students, recent graduates, and experienced professionals at all career stages." },
              { q: "Do you guarantee interviews?", a: "We guarantee professionally crafted, ATS-optimized documents. While we cannot guarantee interviews, our clients consistently report significantly more callbacks." },
              { q: "Do you provide LinkedIn optimization?", a: "Yes — LinkedIn optimization is available as a standalone service or as part of our Career Launch Package." },
              { q: "Can international clients order?", a: "Yes! We serve clients worldwide. All services are delivered digitally." },
              { q: "How many revisions are included?", a: "Professional includes 1 revision, Professional Plus includes 2 revisions, and Career Launch includes unlimited revisions." }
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
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Your Next Interview Starts Here.</h2>
          <p className="text-xl text-muted-foreground mb-10">
            Stop sending resumes into the void. Work with CareerPilot and start getting the responses your experience deserves.
          </p>
          <Link href="/contact">
            <Button size="lg" className="h-16 px-10 rounded-full text-xl shadow-lg shadow-primary/25 hover-elevate">
              Request a Free Quote <Rocket className="ml-3 w-6 h-6" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
