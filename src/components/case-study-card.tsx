
"use client";

import Image from "next/image";
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { caseStudies } from "@/lib/data";
import { useEffect, useRef, useState } from 'react';
import { cn } from "@/lib/utils";

type CaseStudy = typeof caseStudies[0];

interface CaseStudyCardProps {
  study: CaseStudy;
  index: number;
}

export default function CaseStudyCard({ study, index }: CaseStudyCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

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

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  const isEven = index % 2 === 0;

  return (
    <div 
      ref={cardRef}
      className={cn(
        "transition-all duration-700 ease-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      )}
    >
      <Link 
        href={`/work/${study.slug}`} 
        className={cn(
          "group grid items-center gap-8 overflow-hidden rounded-lg [transform-style:preserve-3d] md:grid-cols-2 md:gap-12"
        )}
      >
        <div className={cn("relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-lg transition-shadow duration-300 group-hover:shadow-2xl", { 'md:order-last': !isEven })}>
          <Image
            src={study.image}
            alt={`Showcase image for ${study.brand}`}
            data-ai-hint={study.dataAiHint}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="flex items-center gap-2 rounded-full border border-white/50 bg-white/20 px-4 py-2 font-semibold text-white backdrop-blur-sm">
              <span>View Case Study</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </div>
        <div className={cn("transition-transform duration-300 group-hover:[transform:translateZ(20px)]", { "md:text-right": !isEven })}>
          <h3 className="font-headline text-3xl font-bold">{study.brand}</h3>
          <p className="mt-2 font-body text-lg text-muted-foreground">{study.description}</p>
        </div>
      </Link>
    </div>
  );
}
