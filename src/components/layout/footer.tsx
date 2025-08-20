import Link from "next/link";
import { BrandLogo } from "../icons/brand-logo";
import { Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background/50 border-t">
      <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <BrandLogo className="h-6 w-6" />
          <p className="text-sm text-foreground/80">
            &copy; {new Date().getFullYear()} D-Identity. All Rights Reserved.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Link href="#" aria-label="Twitter">
            <Twitter className="h-5 w-5 text-foreground/80 hover:text-primary transition-colors" />
          </Link>
          <Link href="#" aria-label="GitHub">
            <Github className="h-5 w-5 text-foreground/80 hover:text-primary transition-colors" />
          </Link>
          <Link href="#" aria-label="LinkedIn">
            <Linkedin className="h-5 w-5 text-foreground/80 hover:text-primary transition-colors" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
