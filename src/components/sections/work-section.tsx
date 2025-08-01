
"use client";

import { caseStudies } from "@/lib/data";
import { Button } from "../ui/button";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

export default function WorkSection() {
  const [activeCard, setActiveCard] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cardIndex = parseInt(entry.target.getAttribute('data-index') || '0', 10);
            setActiveCard(cardIndex);
            return; // Exit after finding the first intersecting element
          }
        }
      },
      {
        root: null, // viewport
        rootMargin: '-50% 0px -50% 0px', // Trigger when the element is in the vertical center
        threshold: 0,
      }
    );

    const currentCardRefs = cardRefs.current;
    currentCardRefs.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      currentCardRefs.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, [cardRefs]);

  return (
    <section id="work" className="py-20 lg:py-32 overflow-hidden bg-background" ref={sectionRef}>
      <div className="container mb-12 text-center">
        <h2 className="font-headline text-5xl font-bold tracking-tight md:text-6xl">
          Work—
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground mx-auto font-body">
          Ambitious work for ambitious brands.
        </p>
      </div>

      <div className="relative">
        <div className="sticky top-0 h-dvh flex items-center justify-center">
            <div className="relative w-full h-full">
                {caseStudies.map((study, index) => (
                    <Image
                    key={study.id}
                    src={study.image}
                    alt={study.title}
                    data-ai-hint={study.dataAiHint}
                    fill
                    priority={index === 0}
                    className={cn(
                        "object-cover transition-opacity duration-1000 ease-in-out",
                        activeCard === index ? "opacity-100" : "opacity-0"
                    )}
                    />
                ))}
                <div className="absolute inset-0 bg-black/60" />
            </div>
        </div>

        <div className="relative z-10 -mt-[100dvh]">
          {caseStudies.map((study, index) => (
            <div
              key={study.id}
              ref={(el) => { cardRefs.current[index] = el; }}
              data-index={index}
              className="h-dvh flex items-center justify-center text-white"
            >
                <div className={cn("container transition-all duration-500 ease-out", activeCard === index ? "opacity-100 scale-100" : "opacity-20 scale-95")}>
                    <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
                        <div className={cn("transition-all duration-1000", activeCard === index ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0')}>
                            <h3 className="font-headline text-4xl md:text-6xl font-bold">{study.title}</h3>
                        </div>
                        <div className={cn("transition-all duration-1000 delay-200", activeCard === index ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0')}>
                           <p className="font-body text-lg text-white/80">{study.description}</p>
                           <Button asChild variant="link" className="p-0 mt-4 text-lg">
                               <Link href={`/work/${study.slug}`}>View Case Study &rarr;</Link>
                           </Button>
                        </div>
                    </div>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
