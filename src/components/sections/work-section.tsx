
"use client";

import { caseStudies } from "@/lib/data";
import { Button } from "../ui/button";
import Link from "next/link";
import { useEffect, useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import useEmblaCarousel from 'embla-carousel-react'
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function WorkSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      setActiveIndex(emblaApi.selectedScrollSnap());
    };
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section id="work" className="relative w-full overflow-hidden bg-black text-white" >
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {caseStudies.map((study, index) => (
            <div 
              key={study.id}
              className="relative flex min-w-0 flex-[0_0_100%] h-dvh items-center justify-center p-8"
            >
              {/* Background Image */}
               <Image
                src={study.image}
                alt={study.title}
                data-ai-hint={study.dataAiHint}
                fill
                priority={index === 0}
                className={cn(
                    "object-cover transition-opacity duration-1000 ease-in-out",
                    activeIndex === index ? "opacity-30" : "opacity-0"
                )}
              />
              <div className="container relative z-10 mx-auto text-center">
                <div className={cn("transition-all duration-700 ease-out", activeIndex === index ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12")}>
                    <div className="absolute top-1/2 left-8 -translate-y-[150px]">
                        <p className="text-lg font-code text-muted-foreground">W — {String(index + 1).padStart(2, '0')}</p>
                        <h2 className="font-headline text-8xl font-bold text-left">{study.brand}</h2>
                    </div>

                    <div className="relative mx-auto w-full max-w-lg aspect-[4/3]">
                        <Image
                            src={study.image}
                            alt={study.title}
                            data-ai-hint={study.dataAiHint}
                            fill
                            className={cn(
                                "object-contain transition-all duration-1000 ease-out",
                                activeIndex === index ? "opacity-100 scale-100" : "opacity-0 scale-90"
                            )}
                        />
                    </div>
                    
                    <div className="mt-8 max-w-md mx-auto">
                        <p className="text-xl text-muted-foreground">{study.description}</p>
                        <Button asChild variant="link" className="mt-4 text-lg text-white">
                            <Link href={`/work/${study.slug}`}>View Case Study <ArrowRight /></Link>
                        </Button>
                    </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
       <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 flex items-center gap-4">
            <Button onClick={scrollPrev} variant="outline" size="icon" className="bg-transparent text-white hover:bg-white/10 hover:text-white">
                <ArrowLeft />
            </Button>
            <div className="flex items-center gap-2">
            {caseStudies.map((_, index) => (
                <button 
                    key={index} 
                    onClick={() => emblaApi?.scrollTo(index)}
                    className={cn(
                        "h-2 w-2 rounded-full transition-all",
                        activeIndex === index ? "w-8 bg-primary" : "bg-muted/50"
                    )}
                />
            ))}
            </div>
            <Button onClick={scrollNext} variant="outline" size="icon" className="bg-transparent text-white hover:bg-white/10 hover:text-white">
                <ArrowRight />
            </Button>
        </div>
    </section>
  );
}
