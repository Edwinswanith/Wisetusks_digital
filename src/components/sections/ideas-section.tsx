
"use client";

import { useState, useEffect, useRef } from 'react';
import { ideas } from "@/lib/data";
import { ArrowRight, Download, BookOpen } from "lucide-react";
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function IdeasSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          } else {
            setIsVisible(false);
          }
        });
      },
      { threshold: 0.1 }
    );

    const currentSectionRef = sectionRef.current;
    if (currentSectionRef) {
      observer.observe(currentSectionRef);
    }

    return () => {
      if (currentSectionRef) {
        observer.unobserve(currentSectionRef);
      }
    };
  }, []);

  return (
    <section 
      id="ideas" 
      ref={sectionRef}
      className="py-20 lg:py-32 bg-secondary overflow-hidden"
    >
      <div className="container">
        <div className={cn("mb-12 text-center transition-all duration-700 ease-out", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
          <h2 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
            Our Ideas
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Insights and inspiration from the forefront of digital innovation.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ideas.map((idea, index) => (
            <Link 
              href="#" 
              key={idea.title} 
              className={cn(
                "group block transition-all duration-700 ease-out",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: `${150 + index * 150}ms` }}
            >
                <div className="overflow-hidden rounded-lg">
                    <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-lg shadow-lg transition-all duration-300 group-hover:shadow-2xl group-hover:-translate-y-2">
                        <div className="absolute inset-0 bg-background" />
                        <div className="p-8 flex flex-col justify-between h-full">
                           <div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                                {idea.type === 'Read' ? 
                                    <BookOpen className="h-4 w-4" /> : 
                                    <Download className="h-4 w-4" /> 
                                }
                                <span>{idea.type}</span>
                                </div>
                                
                                <h3 className="font-headline text-2xl font-semibold">
                                    {idea.title}
                                </h3>
                           </div>
                           <div className="flex items-center gap-2 font-semibold text-primary">
                                <span>{idea.type === 'Read' ? 'Read article' : 'Download now'}</span>
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-4">
                    <p className="text-muted-foreground">{idea.description}</p>
                </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
