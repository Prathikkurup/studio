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
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { IndianFlagIcon } from "../icons/indian-flag-icon";

const formSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(8, { message: "Password must be at least 8 characters." }),
});

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    console.log(values);
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Login Successful",
        description: "Redirecting you to the dashboard...",
      });
      // router.push('/dashboard')
    }, 2000);
  }

  return (
    <GlassCard className="w-full max-w-md mx-auto">
      <GlassCardHeader className="text-center">
        <GlassCardTitle>Welcome Back</GlassCardTitle>
        <GlassCardDescription>
          Enter your credentials to access your account.
        </GlassCardDescription>
      </GlassCardHeader>
      <GlassCardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="you@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full font-bold" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Login
            </Button>
          </form>
        </Form>
        <Separator className="my-6" />
        <div className="space-y-4">
             <Button variant="outline" className="w-full font-semibold">
                Login with OTP
             </Button>
            <Button variant="outline" className="w-full font-semibold flex items-center gap-2">
                <IndianFlagIcon className="w-5 h-5"/>
                Login with Aadhaar
             </Button>
        </div>
        <p className="mt-6 text-center text-sm text-foreground/70">
            Don't have an account?{" "}
            <Link href="/register" className="font-semibold text-primary hover:underline">
                Register here
            </Link>
        </p>
      </GlassCardContent>
    </GlassCard>
  );
}
