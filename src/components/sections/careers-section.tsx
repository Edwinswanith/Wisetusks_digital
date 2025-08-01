
"use client";

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CareersSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="careers" ref={sectionRef} className="py-20 lg:py-32">
      <div className="container">
          <div className={cn("relative h-[500px] overflow-hidden rounded-2xl transition-all duration-1000 ease-out", isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95")}>
            <Image
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop"
              alt="A diverse team working in a modern office"
              data-ai-hint="diverse team office"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"/>
            <div className="absolute inset-0 flex flex-col items-start justify-center p-8 md:p-16 lg:p-24">
                <div className={cn("max-w-md text-white transition-all duration-700 ease-out", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                    <h2 className="font-headline text-4xl font-bold tracking-tight text-white md:text-5xl">
                      Shape the future with us.
                    </h2>
                    <p className={cn("mt-4 text-lg text-white/90 transition-all duration-700 ease-out delay-200", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                      We are a collective of dreamers and doers, united by a passion for creating work that makes a difference. Explore a career that inspires.
                    </p>
                    <div className={cn("transition-all duration-700 ease-out delay-300", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                      <Button asChild size="lg" className="mt-8 group">
                        <Link href="/careers">
                          See Job Openings
                          <ArrowRight className="transition-transform group-hover:translate-x-1" />
                        </Link>
                      </Button>
                    </div>
                </div>
            </div>
          </div>
      </div>
    </section>
  );
}
