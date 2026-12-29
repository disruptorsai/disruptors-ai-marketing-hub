import React from 'react';
import { usePageMeta, breadcrumb, caseStudySchema } from '@/hooks/usePageMeta';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { CheckCircle, TrendingUp, Clock, Users, ArrowRight, Target, Globe, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const caseData = {
  title: "SegPro Solutions Marketing Automation Suite",
  client: "SegPro Solutions",
  meta: { industry: "Marketing Technology", services: "AI Strategy, Content Production, Digital Transformation" },
  overview: "Developed a comprehensive marketing automation platform that enables SegPro Solutions to deliver personalized campaigns at scale with AI-driven insights.",
  challenge: "Fragmented marketing tools, manual campaign management, and inability to personalize at scale were limiting growth potential and efficiency.",
  approach: "Built an integrated marketing automation suite with AI-powered segmentation, automated content delivery, and comprehensive analytics dashboard.",
  results: [
    { icon: TrendingUp, value: "+450%", label: "Campaign ROI" },
    { icon: Clock, value: "-85%", label: "Setup Time" },
    { icon: Users, value: "+300%", label: "Lead Quality" },
    { icon: CheckCircle, value: "97%", label: "Automation Success" }
  ],
  services: [
    { icon: Globe, name: "Marketing Platform" },
    { icon: Zap, name: "AI Segmentation" },
    { icon: Target, name: "Content Automation" }
  ],
  testimonial: "The automation suite has been a game-changer. Our campaigns are more targeted and effective than ever.",
  clientLogo: "https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-images/case-studies/logos/segpro-logo.png",
};

export default function WorkSegPro() {
  usePageMeta({
    title: 'SegPro Solutions Case Study | Disruptors Media',
    description: 'How Disruptors Media drove +450% campaign ROI and +300% lead quality for SegPro Solutions with an AI-powered marketing automation suite.',
    path: '/work-segpro',
    jsonLd: [
      breadcrumb('SegPro Solutions Case Study', '/work-segpro'),
      caseStudySchema({ headline: caseData.title, client: caseData.client, path: '/work-segpro' }),
    ],
  });

  return (
    <div className="min-h-screen bg-[#080a0d] text-[#fafafa]">
      {/* Hero */}
      <div className="relative bg-transparent py-24 sm:py-32 -mt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#111111] to-black"></div>
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="mx-auto max-w-5xl px-6 lg:px-8 text-center relative pt-20">
          <motion.div initial={{ opacity: 0, y:20 }} animate={{ opacity: 1, y:0 }} transition={{ duration: 0.6 }}>
            <img src={caseData.clientLogo} alt={`${caseData.client} logo`} width="240" height="64" decoding="async" className="h-16 mx-auto mb-6 filter brightness-0 invert" />
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">{caseData.title}</h1>
            <p className="mt-6 text-lg leading-8 text-gray-300 max-w-3xl mx-auto">{caseData.overview}</p>
          </motion.div>
        </div>
      </div>

      <div className="py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
          
          {/* Metrics section removed */}

          {/* Project Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <Section title="The Challenge" content={caseData.challenge} />
            <Section title="Our Approach" content={caseData.approach} />
          </div>

          {/* Services Provided */}
          <Section title="Services Provided">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-6">
              {caseData.services.map(service => (
                <div key={service.name} className="flex flex-col items-center rounded-xl border border-white/10 bg-white/[0.04] p-6 text-center transition-colors hover:border-[#BF953F]/50">
                  <div className="w-12 h-12 bg-[#FFD700]/10 border border-[#FFD700]/30 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-gold-shine" />
                  </div>
                  <p className="font-semibold text-[#fafafa]">{service.name}</p>
                </div>
              ))}
            </div>
          </Section>
          
          {/* Visual Mockup */}
          <motion.div initial={{opacity:0, y:30}} whileInView={{opacity:1, y:0}} transition={{duration:0.8}} viewport={{once:true}}>
            <div className="aspect-[16/9] rounded-2xl border border-white/10 bg-white/[0.04] p-4">
               <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1600&auto=format&fit=crop" alt="Marketing team reviewing campaign performance on a laptop" width="1600" height="900" loading="lazy" decoding="async" className="rounded-xl w-full h-full object-cover" />
            </div>
          </motion.div>

          {/* Testimonial */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center sm:p-12">
            <p className="mb-4 text-xl italic text-[#fafafa] sm:text-2xl">"{caseData.testimonial}"</p>
            <p className="text-white/70">- {caseData.client}</p>
          </div>

          {/* CTA */}
          <div className="text-center pt-8">
            <h2 className="mb-6 text-2xl font-bold text-[#fafafa]">Ready to talk through your project?</h2>
            <Button asChild size="lg" className="rounded-[3px] bg-[#BF953F] px-8 py-3 font-semibold text-[#0b0b0c] hover:bg-[#AA771C]">
              <Link to="/free-proposal">Book a free strategy call <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

const Section = ({ title, content, children }) => (
  <motion.div initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} transition={{duration:0.6}} viewport={{once: true}}>
    <h2 className="mb-4 text-2xl font-bold text-[#fafafa]">{title}</h2>
    {content && <p className="leading-relaxed text-white/75">{content}</p>}
    {children}
  </motion.div>
);