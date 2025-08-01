"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { href: "/about", label: "About" },
  { href: "/what-we-do", label: "What we do" },
  { href: "/work", label: "Work" },
  { href: "/ideas", label: "Ideas" },
  { href: "/careers", label: "Careers" },
];

export default function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] bg-background/80 backdrop-blur-lg transition-opacity duration-500",
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      <div
        className={cn(
          "fixed inset-0 z-[101] bg-background transform transition-transform duration-500 ease-in-out",
          isOpen ? "translate-y-0" : "-translate-y-full"
        )}
      >
        <div className="container flex h-full flex-col">
          <div className="flex h-20 items-center justify-between">
            <Link href="/" className="font-headline text-2xl font-bold" onClick={onClose}>
              Huge
            </Link>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-6 w-6" />
              <span className="sr-only">Close menu</span>
            </Button>
          </div>
          <nav className="flex flex-1 flex-col items-center justify-center">
            <ul className="space-y-8 text-center">
              {navItems.map((item, index) => (
                <li
                  key={item.href}
                  className={cn("overflow-hidden transition-transform duration-300", isOpen ? "translate-y-0" : "-translate-y-full")}
                  style={{ animationDelay: `${150 + index * 100}ms` }}
                >
                  <Link
                    href={item.href}
                    className="font-headline text-5xl md:text-7xl font-medium transition-colors hover:text-primary"
                    onClick={onClose}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
