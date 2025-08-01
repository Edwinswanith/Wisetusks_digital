"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Icons } from "./icons";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import MenuOverlay from "./menu-overlay";
import ContactOverlay from "./contact-overlay";

const navItems = [
  { href: "/about", label: "About" },
  { href: "/what-we-do", label: "What we do" },
  { href: "/work", label: "Work" },
  { href: "/ideas", label: "Ideas" },
  { href: "/careers", label: "Careers" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      isMenuOpen || isContactOpen ? "hidden" : "auto";
  }, [isMenuOpen, isContactOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 z-50 w-full transition-all duration-300",
          hasScrolled ? "bg-background/80 backdrop-blur-sm shadow-sm" : "bg-transparent"
        )}
      >
        <div className="container flex h-20 items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Icons.logo className="h-8 w-auto text-foreground" />
            <span className="hidden font-headline text-2xl font-bold sm:inline-block">Huge</span>
          </Link>
          
          <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
            {navItems.map((item) => (
                <Link key={item.label} href={item.href} className="text-muted-foreground transition-colors hover:text-foreground hover:text-primary">
                    {item.label}
                </Link>
            ))}
          </nav>

          <div className="flex flex-1 items-center justify-end space-x-2">
            <Button onClick={() => setIsContactOpen(true)} variant="outline">Let's Talk</Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
              <span className="ml-2 hidden md:inline">Menu</span>
            </Button>
          </div>
        </div>
      </header>
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <ContactOverlay
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </>
  );
}
