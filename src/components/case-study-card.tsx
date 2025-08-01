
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
}

export default function CaseStudyCard({ study }: CaseStudyCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLAnchorElement>(null);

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

  return (
    <Link 
      href={`/work/${study.slug}`} 
      ref={cardRef}
      className={cn(
        "group w-full flex-shrink-0 snap-start [transform-style:preserve-3d] transition-all duration-700 ease-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      )}
    >
      <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-lg shadow-lg transition-shadow duration-300 group-hover:shadow-2xl">
        <Image
          src={study.image}
          alt={`Showcase image for ${study.brand}`}
          data-ai-hint={study.dataAiHint}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex items-center gap-2 rounded-full border border-white/50 bg-white/20 px-4 py-2 font-semibold text-white backdrop-blur-sm">
            <span>View Case Study</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
        <div className="absolute bottom-4 left-4 right-4 transition-opacity duration-300 group-hover:opacity-0">
            <span className="text-xl font-bold text-white">{study.brand}</span>
        </div>
      </div>
      <div className="transition-transform duration-300 group-hover:[transform:translateZ(20px)] text-center">
        <p className="font-body text-lg">{study.description}</p>
      </div>
    </Link>
  );
}
