import { PageHeader } from "@/components/shared/page-header";
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle, GlassCardDescription } from "@/components/shared/glass-card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { IndianFlagIcon } from "@/components/icons/indian-flag-icon";
import { Shield, Link as LinkIcon, Cpu } from "lucide-react";
import Image from "next/image";

const faqs = [
  {
    question: "What is D-Identity?",
    answer: "D-Identity is a blockchain-based platform designed to provide secure, transparent, and efficient voter verification. Our goal is to enhance the integrity of the electoral process in India by leveraging modern technology."
  },
  {
    question: "How does blockchain ensure security?",
    answer: "Every verification is recorded as a transaction on a decentralized blockchain. This makes the record immutable (cannot be changed) and transparent, preventing fraud and unauthorized alterations."
  },
  {
    question: "Are Zero-Knowledge Proofs (ZKPs) used?",
    answer: "Yes, we utilize ZKPs to verify your identity without revealing your sensitive data like the full Aadhaar number to the public blockchain. It proves you know a secret, without revealing the secret itself, ensuring maximum privacy."
  },
  {
    question: "Is my data safe?",
    answer: "Absolutely. Data privacy is our top priority. We use end-to-end encryption and advanced cryptographic techniques like ZKPs to ensure your personal information is always protected."
  }
];

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        title="About D-Identity"
        description="Discover our mission to build a more secure and transparent democratic process for India."
      />
      <div className="space-y-12">
        <GlassCard>
            <GlassCardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1 space-y-4">
                    <h2 className="text-3xl font-bold font-headline">Our Mission</h2>
                    <p className="text-foreground/80 leading-relaxed">
                        At D-Identity, our mission is to empower every Indian citizen with a secure digital identity for voting. We believe that by integrating blockchain technology, we can eliminate fraud, ensure privacy, and build unparalleled trust in the electoral system. We are committed to upholding the principles of democracy through technological innovation.
                    </p>
                </div>
                <div className="flex-shrink-0">
                    <Image src="https://placehold.co/400x300.png" data-ai-hint="Indian democracy" alt="Indian Parliament" width={400} height={300} className="rounded-lg shadow-lg" />
                </div>
            </GlassCardContent>
        </GlassCard>
        
        <GlassCard id="tech-stack">
          <GlassCardHeader>
            <GlassCardTitle className="text-center">Our Technology Stack</GlassCardTitle>
            <GlassCardDescription className="text-center">The core components that power D-Identity.</GlassCardDescription>
          </GlassCardHeader>
          <GlassCardContent className="grid md:grid-cols-3 gap-8 p-6">
            <div className="flex flex-col items-center text-center">
              <LinkIcon className="h-10 w-10 text-primary mb-3" />
              <h4 className="font-semibold font-headline mb-2">Blockchain Core</h4>
              <p className="text-sm text-foreground/70">A decentralized ledger for immutable and transparent verification records.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Shield className="h-10 w-10 text-primary mb-3" />
              <h4 className="font-semibold font-headline mb-2">Zero-Knowledge Proofs</h4>
              <p className="text-sm text-foreground/70">Cryptographic protocols that verify information without revealing sensitive data.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Cpu className="h-10 w-10 text-primary mb-3" />
              <h4 className="font-semibold font-headline mb-2">Next.js & React</h4>
              <p className="text-sm text-foreground/70">A modern, high-performance web framework for a seamless user experience.</p>
            </div>
          </GlassCardContent>
        </GlassCard>

        <GlassCard>
          <GlassCardHeader>
            <GlassCardTitle className="text-center">Frequently Asked Questions</GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent className="p-6">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="font-semibold text-left">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-foreground/80">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </GlassCardContent>
        </GlassCard>
      </div>
    </div>
  );
}
