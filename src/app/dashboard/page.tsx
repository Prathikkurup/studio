import { PageHeader } from "@/components/shared/page-header";
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/shared/glass-card";
import { ShieldCheck, Hourglass, ShieldX } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

type Status = "verified" | "pending" | "failed";

const UserStatusCard = ({ status }: { status: Status }) => {
  const statusConfig = {
    verified: {
      icon: <ShieldCheck className="h-12 w-12 text-accent" />,
      title: "You are a Verified Voter",
      description: "Your identity has been successfully verified on the blockchain. You are all set for the next election.",
      colorClass: "bg-accent/20",
    },
    pending: {
      icon: <Hourglass className="h-12 w-12 text-yellow-500" />,
      title: "Verification Pending",
      description: "Your submission is currently under review by our administrators. This usually takes 24-48 hours.",
       colorClass: "bg-yellow-500/20",
    },
    failed: {
      icon: <ShieldX className="h-12 w-12 text-destructive" />,
      title: "Verification Failed",
      description: "There was an issue verifying your details. Please double-check your information and try again.",
      colorClass: "bg-destructive/20",
    },
  };

  const currentStatus = statusConfig[status];

  return (
    <GlassCard className="w-full max-w-2xl mx-auto">
      <GlassCardHeader className="text-center items-center">
        <div className={`p-4 rounded-full w-fit ${currentStatus.colorClass}`}>
          {currentStatus.icon}
        </div>
        <GlassCardTitle>{currentStatus.title}</GlassCardTitle>
      </GlassCardHeader>
      <GlassCardContent className="text-center space-y-4">
        <p className="text-foreground/80">{currentStatus.description}</p>
        {status === "failed" && (
            <Button asChild>
                <Link href="/register">Retry Verification</Link>
            </Button>
        )}
      </GlassCardContent>
    </GlassCard>
  );
};


export default function DashboardPage() {
    // This would come from user data
    const userStatus: Status = "verified"; 

  return (
    <div>
      <PageHeader
        title="User Dashboard"
        description="Here's a summary of your voter registration status on the D-Identity platform."
      />
      <div className="flex flex-col items-center gap-12">
        <UserStatusCard status={userStatus} />
        
        <GlassCard className="w-full max-w-2xl mx-auto">
            <GlassCardHeader>
                <GlassCardTitle>Your Digital Voter Card</GlassCardTitle>
            </GlassCardHeader>
            <GlassCardContent>
                <div className="p-4 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center gap-6">
                    <Image src="https://placehold.co/100x100.png" alt="User Photo" data-ai-hint="person portrait" width={100} height={100} className="rounded-full border-4 border-white" />
                    <div>
                        <h3 className="text-xl font-bold font-headline">Ravi Kumar</h3>
                        <p className="text-foreground/80">Voter ID: XYZ1234567</p>
                        <p className="text-foreground/80">Status: <span className="font-bold text-accent">Verified</span></p>
                    </div>
                </div>
            </GlassCardContent>
        </GlassCard>
      </div>
    </div>
  );
}
