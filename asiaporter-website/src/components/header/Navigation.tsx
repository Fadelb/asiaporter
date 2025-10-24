import React from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Navigation = () => {
  return (
    <nav className="flex items-center space-x-4">
      <Link
        href="/"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "text-lg font-medium"
        )}
      >
        Home
      </Link>
      <Link
        href="/about"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "text-lg font-medium"
        )}
      >
        About Us
      </Link>
      <Link
        href="/services"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "text-lg font-medium"
        )}
      >
        Services
      </Link>
      <Link
        href="/blog"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "text-lg font-medium"
        )}
      >
        Blog
      </Link>
      <Link
        href="/contact"
        className={cn(
          buttonVariants({ variant: "default" }),
          "text-lg font-medium"
        )}
      >
        Contact Us
      </Link>
    </nav>
  );
};

export default Navigation;
