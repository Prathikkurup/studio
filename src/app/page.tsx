import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/glass-card";
import { IndianFlagIcon } from "@/components/icons/indian-flag-icon";
import { Shield, Lock, Link as LinkIcon, Rocket, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const features = [
    {
      icon: <Lock className="w-8 h-8 text-primary" />,
      title: "Privacy-First",
      description: "Your data is secured using cutting-edge Zero-Knowledge Proofs, ensuring privacy.",
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Fraud Prevention",
      description: "Immutable blockchain records prevent tampering and ensure verifiable identity.",
    },
    {
      icon: <LinkIcon className="w-8 h-8 text-primary" />,
      title: "Blockchain-Backed",
      description: "Leveraging decentralized technology for ultimate trust and transparency in the process.",
    },
    {
      icon: <Rocket className="w-8 h-8 text-primary" />,
      title: "Simple & Fast",
      description: "Verify your voter registration in just a few clicks with our streamlined user experience.",
    },
  ];

  return (
    <div className="flex flex-col items-center text-center space-y-20 md:space-y-28">
      <section className="flex flex-col items-center space-y-6 pt-12">
        <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-4 py-1 rounded-full">
          <IndianFlagIcon className="w-5 h-5" />
          <span className="font-semibold text-sm">For a Stronger Indian Democracy</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight">
          Welcome to <span className="text-primary">D-Identity</span>
        </h1>
        <p className="max-w-2xl text-lg text-foreground/80">
          A secure, transparent, and modern solution for voter verification in India.
          Built on the foundation of trust and advanced cryptographic security.
        </p>
        <div className="flex gap-4">
          <Button asChild size="lg" className="font-bold">
            <Link href="/register">
              Check Your Voter Registration <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="font-bold">
            <Link href="/about">Learn More</Link>
          </Button>
        </div>
      </section>

      <section className="w-full max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <GlassCard key={feature.title} className="flex flex-col items-center text-center p-8 transition-all duration-300 hover:scale-105 hover:shadow-primary/20">
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-headline font-semibold mb-2">{feature.title}</h3>
              <p className="text-foreground/70">{feature.description}</p>
            </GlassCard>
          ))}
        </div>
      </section>

       <section className="w-full max-w-5xl flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2">
            <Image 
                src="https://placehold.co/600x400.png" 
                alt="Blockchain illustration" 
                width={600} 
                height={400} 
                className="rounded-xl shadow-2xl"
                data-ai-hint="blockchain technology"
            />
        </div>
        <div className="w-full md:w-1/2 text-left space-y-4">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">The Future of Digital Identity</h2>
            <p className="text-lg text-foreground/80">
                D-Identity utilizes a decentralized network to create a tamper-proof system for voter verification. Each verification is a secure transaction on the blockchain, creating an immutable audit trail that enhances the integrity of the electoral process.
            </p>
            <Button asChild variant="link" className="text-lg px-0 text-primary">
                <Link href="/about#tech-stack">Explore the Technology <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
        </div>
       </section>
    </div>
  );
}
