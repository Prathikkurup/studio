"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle, GlassCardDescription } from "@/components/shared/glass-card";
import { useState } from "react";
import { Loader2, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import Confetti from "../animations/confetti";

const formSchema = z.object({
  aadhaar: z.string().regex(/^\d{12}$/, { message: "Must be a valid 12-digit Aadhaar number." }),
  voterId: z.string().regex(/^[A-Z]{3}\d{7}$/, { message: "Must be a valid Voter ID (e.g., ABC1234567)." }),
});

export function RegisterForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      aadhaar: "",
      voterId: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    console.log(values);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      toast({
        title: "Verification Successful!",
        description: "Your voter registration has been confirmed on the blockchain.",
        variant: "default"
      });
    }, 3000);
  }

  if (isSuccess) {
    return (
        <>
        <Confetti />
        <GlassCard className="w-full max-w-md mx-auto text-center">
            <GlassCardHeader>
                <div className="mx-auto bg-accent/20 p-4 rounded-full w-fit">
                    <ShieldCheck className="h-12 w-12 text-accent" />
                </div>
                <GlassCardTitle>Verification Complete!</GlassCardTitle>
                <GlassCardDescription>
                    You are now a verified voter on the D-Identity platform.
                </GlassCardDescription>
            </GlassCardHeader>
            <GlassCardContent>
                <Button asChild className="w-full font-bold">
                    <Link href="/dashboard">Go to Dashboard</Link>
                </Button>
            </GlassCardContent>
        </GlassCard>
        </>
    )
  }

  return (
    <GlassCard className="w-full max-w-md mx-auto">
      <GlassCardHeader className="text-center">
        <GlassCardTitle>Register & Verify</GlassCardTitle>
        <GlassCardDescription>
          Enter your Aadhaar and Voter ID to verify your registration on the blockchain.
        </GlassCardDescription>
      </GlassCardHeader>
      <GlassCardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="aadhaar"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Aadhaar Number</FormLabel>
                  <FormControl>
                    <Input placeholder="XXXX XXXX XXXX" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="voterId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Voter ID</FormLabel>
                  <FormControl>
                    <Input placeholder="ABC1234567" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full font-bold bg-gradient-to-r from-primary to-accent text-white" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Verifying on Blockchain...
                </>
              ) : (
                "Verify Now"
              )}
            </Button>
          </form>
        </Form>
        <p className="mt-6 text-center text-sm text-foreground/70">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-primary hover:underline">
                Login here
            </Link>
        </p>
      </GlassCardContent>
    </GlassCard>
  );
}
