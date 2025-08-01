
"use client";

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function AboutSection() {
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
      { threshold: 0.1 }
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
    <section 
      id="about" 
      ref={sectionRef}
      className="py-20 lg:py-32"
    >
        <div className="container">
            <div className={cn("grid items-center gap-12 lg:grid-cols-2 lg:gap-20 transition-opacity duration-1000 ease-out", isVisible ? "opacity-100" : "opacity-0")}>
                <div className="space-y-6">
                    <h2 className={cn("font-headline text-4xl font-bold tracking-tight md:text-5xl transition-all duration-700 ease-out", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                        The Intersection of <br /> 
                        <span className="text-primary">Insight & Innovation</span>.
                    </h2>
                    <p className={cn("text-lg text-muted-foreground transition-all duration-700 ease-out delay-200", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                        Wisetusks was founded on a simple principle: to build remarkable digital products that solve real problems. We are a collective of strategists, designers, and engineers who are passionate about using technology to create a better future.
                    </p>
                    <p className={cn("text-lg text-muted-foreground transition-all duration-700 ease-out delay-300", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
                        Our approach is collaborative and transparent. We work as an extension of your team to uncover insights, challenge assumptions, and deliver solutions that not only look beautiful but also perform flawlessly and drive growth.
                    </p>
                </div>
                <div className={cn("relative h-80 w-full overflow-hidden rounded-lg shadow-2xl lg:h-full transition-all duration-1000 ease-out delay-400", isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95")}>
                     <Image
                        src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=800&auto=format&fit=crop"
                        alt="A team of designers and engineers collaborating"
                        fill
                        className="object-cover"
                        data-ai-hint="team collaboration office"
                    />
                </div>
            </div>
        </div>
    </section>
  );
}
