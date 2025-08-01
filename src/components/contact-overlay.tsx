"use client";

import { X, Mail, ArrowRight, Briefcase, Megaphone, HelpCircle, MessageSquare } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface ContactOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const contactOptions = [
  {
    icon: Briefcase,
    title: "Become a client",
    email: "business@hugeinc.com",
    description: "Let's build something great together.",
  },
  {
    icon: Mail,
    title: "Join us",
    email: "jobs@hugeinc.com",
    description: "We're always looking for talent.",
  },
  {
    icon: Megaphone,
    title: "Press inquiries",
    email: "press@hugeinc.com",
    description: "Get the latest news and assets.",
  },
  {
    icon: HelpCircle,
    title: "Everything else",
    email: "hello@hugeinc.com",
    description: "For anything and everything else.",
  },
];

export default function ContactOverlay({ isOpen, onClose }: ContactOverlayProps) {
  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] bg-background/80 backdrop-blur-lg transition-opacity duration-500",
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
      onClick={onClose}
    >
      <div
        className={cn(
          "fixed right-0 top-0 bottom-0 z-[101] w-full max-w-md transform bg-background shadow-2xl transition-transform duration-500 ease-in-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="container flex h-full flex-col">
          <div className="flex h-20 items-center justify-between">
            <span className="font-headline text-2xl font-bold">
              Let's Talk
            </span>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-6 w-6" />
              <span className="sr-only">Close contact overlay</span>
            </Button>
          </div>
          <div className="flex flex-1 flex-col justify-center">
            <div className="mb-12">
                <h2 className="font-headline text-3xl md:text-4xl font-medium">
                Chat with Us
                </h2>
                <p className="mt-4 text-muted-foreground">
                Get instant answers to your questions.
                </p>
                 <Button asChild size="lg" className="mt-4 w-full">
                    <Link href="#">
                        <MessageSquare/>
                        Start Chat
                    </Link>
                </Button>
            </div>

            <h2 className="font-headline text-3xl md:text-4xl font-medium">
              Get in touch
            </h2>
            <p className="mt-4 text-muted-foreground">
              We'd love to hear from you. Select a topic below to get started.
            </p>
            <div className="mt-8 grid gap-4">
              {contactOptions.map((option) => (
                <Link
                  key={option.title}
                  href={`mailto:${option.email}`}
                  className="group rounded-lg border p-4 text-left transition-all hover:border-primary hover:bg-primary/5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <option.icon className="h-7 w-7 text-primary" />
                      <div>
                        <h3 className="font-headline text-lg font-semibold">
                          {option.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">{option.description}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-primary opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
