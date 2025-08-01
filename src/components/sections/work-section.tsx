
"use client";

import { caseStudies } from "@/lib/data";
import { Button } from "../ui/button";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function WorkSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const { top, height } = section.getBoundingClientRect();
      const scrollableHeight = height - window.innerHeight;
      const scrollY_within_section = -top;

      // Ensure we don't go below 0 or above the max scroll height
      if (scrollY_within_section < 0 || top > 0) {
        if (activeIndex !== 0) setActiveIndex(0);
        return;
      }
      if (scrollY_within_section > scrollableHeight + 100) {
        if (activeIndex !== caseStudies.length - 1) setActiveIndex(caseStudies.length - 1);
        return;
      }

      // Determine the active index based on scroll position
      const progress = scrollY_within_section / scrollableHeight;
      const newIndex = Math.min(Math.floor(progress * caseStudies.length), caseStudies.length - 1);
      
      if (newIndex !== activeIndex) {
        setActiveIndex(newIndex);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeIndex]);
  
  const activeStudy = caseStudies[activeIndex];

  return (
    <section 
        ref={sectionRef} 
        id="work" 
        className="relative bg-black text-white" 
        style={{ height: `${caseStudies.length * 125}vh` }}
    >
      <div className="sticky top-0 flex h-dvh w-full flex-col items-center justify-center overflow-hidden">
        {/* Background Images */}
        {caseStudies.map((study, index) => (
          <Image
            key={study.id}
            src={study.image}
            alt={study.title}
            data-ai-hint={study.dataAiHint}
            fill
            priority={index === 0}
            className={cn(
              "absolute inset-0 object-cover transition-opacity duration-1000 ease-in-out",
              activeIndex === index ? "opacity-30" : "opacity-0"
            )}
          />
        ))}

        <div className="container relative z-10 mx-auto flex h-full items-center">
            {/* Text Content */}
            <div className="w-full">
                {caseStudies.map((study, index) => (
                     <div key={study.id} className={cn("absolute inset-0 flex flex-col justify-center items-center text-center transition-opacity duration-700 ease-out", activeIndex === index ? "opacity-100" : "opacity-0 pointer-events-none")}>
                        <div className={cn("transition-all duration-1000 ease-out", activeIndex === index ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12")}>
                            <h2 className="font-headline text-5xl md:text-7xl font-bold">{study.brand}</h2>
                            <p className="mt-4 max-w-xl mx-auto text-lg md:text-xl text-muted-foreground">{study.description}</p>
                            <Button asChild variant="link" className="mt-6 text-lg text-white">
                                <Link href={`/work/${study.slug}`}>View Case Study <ArrowRight /></Link>
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        
         {/* Progress Dots */}
        <div className="absolute bottom-8 right-8 z-20 flex flex-col items-center gap-3">
          {caseStudies.map((_, index) => (
            <div
              key={index}
              className={cn(
                "h-2 w-2 rounded-full transition-all duration-300",
                activeIndex === index ? "w-2 bg-primary scale-150" : "bg-muted/50"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
