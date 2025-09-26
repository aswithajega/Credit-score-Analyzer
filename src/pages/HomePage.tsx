import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CrediLensDashboard } from '@/components/CrediLensDashboard';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle, Eye, Zap, ShieldCheck } from 'lucide-react';
const HeroSection: React.FC = () => (
  <section className="relative w-full py-24 md:py-32 lg:py-40 text-center overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-credilens-gray to-background -z-10"></div>
    <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'radial-gradient(circle, rgba(30, 58, 138, 0.1) 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-display text-gray-900 dark:text-gray-100 text-balance">
        Understand Your Credit Score, Instantly.
      </h1>
      <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-400 text-balance">
        CrediLens provides a crystal-clear view into your credit health. Use our interactive tools to analyze factors, simulate changes, and build a stronger financial future.
      </p>
      <div className="mt-10 flex justify-center gap-4">
        <a href="#dashboard">
          <Button size="lg" className="bg-credilens-blue text-white hover:bg-credilens-blue/90 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:scale-95 px-8 py-6 text-lg">
            Analyze My Score
          </Button>
        </a>
      </div>
    </div>
  </section>
);
const FeaturesSection: React.FC = () => (
  <section id="features" className="w-full bg-background py-16 md:py-24">
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-display">Powerful Features, Simple Interface</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Everything you need to take control of your credit health.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="text-center p-6 border rounded-lg shadow-sm">
          <div className="flex items-center justify-center h-12 w-12 rounded-full bg-credilens-blue/10 text-credilens-blue mx-auto mb-4">
            <Eye className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Instant Analysis</h3>
          <p className="text-muted-foreground">Get an immediate, estimated credit score and a detailed breakdown of contributing factors.</p>
        </div>
        <div className="text-center p-6 border rounded-lg shadow-sm">
          <div className="flex items-center justify-center h-12 w-12 rounded-full bg-credilens-blue/10 text-credilens-blue mx-auto mb-4">
            <Zap className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Real-Time Simulator</h3>
          <p className="text-muted-foreground">Adjust variables with intuitive sliders and see the potential impact on your score instantly.</p>
        </div>
        <div className="text-center p-6 border rounded-lg shadow-sm">
          <div className="flex items-center justify-center h-12 w-12 rounded-full bg-credilens-blue/10 text-credilens-blue mx-auto mb-4">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Private & Secure</h3>
          <p className="text-muted-foreground">Your data never leaves your browser. All calculations are done client-side for complete privacy.</p>
        </div>
      </div>
    </div>
  </section>
);
const FaqSection: React.FC = () => (
  <section id="faq" className="w-full bg-credilens-gray/50 dark:bg-muted/20 py-16 md:py-24">
    <div className="container max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-display">Frequently Asked Questions</h2>
      </div>
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger className="text-lg">Is this my official credit score?</AccordionTrigger>
          <AccordionContent className="text-base text-muted-foreground">
            No. The score provided by CrediLens is an estimate based on a simplified educational model. It is not an official FICO, VantageScore, or any other score used by lenders. It's designed for informational purposes to help you understand credit factors.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger className="text-lg">Is my financial data safe?</AccordionTrigger>
          <AccordionContent className="text-base text-muted-foreground">
            Yes. CrediLens operates entirely within your browser. We do not collect, store, or transmit any of your personal or financial information. Your privacy is paramount.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger className="text-lg">How can I improve my credit score?</AccordionTrigger>
          <AccordionContent className="text-base text-muted-foreground">
            The most impactful actions are typically paying bills on time, keeping your credit card balances low (low credit utilization), and avoiding opening too many new accounts in a short period. Use our simulator to see how these factors can affect your score.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  </section>
);
export function HomePage() {
  return (
    <div className="bg-background text-foreground font-sans">
      <Header />
      <main>
        <HeroSection />
        <CrediLensDashboard />
        <FeaturesSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}