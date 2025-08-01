"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

const images = [
  { src: "https://placehold.co/1920x1080", dataAiHint: "abstract technology" },
  { src: "https://placehold.co/1920x1080", dataAiHint: "modern architecture" },
  { src: "https://placehold.co/1920x1080", dataAiHint: "data visualization" },
];

const headlines = [
  "We are Wisetusks.",
  "Delivering firsts.",
  "Defining the future.",
];

export default function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [visibleHeadlines, setVisibleHeadlines] = useState<boolean[]>([]);

  useEffect(() => {
    const timeouts = headlines.map((_, index) => 
      setTimeout(() => {
        setVisibleHeadlines(prev => {
          const newVisible = [...prev];
          newVisible[index] = true;
          return newVisible;
        });
      }, index * 200)
    );
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => {
      timeouts.forEach(clearTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <section className="relative flex h-dvh min-h-[700px] w-full flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        {images.map((image, index) => (
          <Image
            key={index}
            src={image.src}
            alt="Abstract background image"
            data-ai-hint={image.dataAiHint}
            fill
            priority={index === 0}
            className={cn(
              "object-cover transition-opacity duration-1000 ease-in-out",
              index === currentImageIndex ? "opacity-20" : "opacity-0"
            )}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="container relative z-10 flex flex-1 flex-col items-center justify-center text-center">
        <h1 className="font-headline text-5xl font-bold leading-tight tracking-tighter md:text-7xl lg:text-8xl">
          {headlines.map((line, index) => (
            <span key={index} className="block overflow-hidden">
              <span className={cn("block opacity-0", visibleHeadlines[index] && "animate-fade-in-up")}>
                {line}
              </span>
            </span>
          ))}
        </h1>
        <p className={cn("mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl opacity-0", visibleHeadlines[headlines.length - 1] && "animate-fade-in-up")} style={{animationDelay: `${headlines.length * 200}ms`}}>
          Wisetusks is a digital innovation agency crafting intelligent
          solutions that merge creativity with technology to drive real-world
          impact.
        </p>
        <div className={cn("mt-10 flex justify-center gap-4 opacity-0", visibleHeadlines[headlines.length - 1] && "animate-fade-in-up")} style={{animationDelay: `${(headlines.length + 1) * 200}ms`}}>
          <Button asChild size="lg">
            <Link href="/work">Our Work</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/what-we-do">Our Capabilities</Link>
          </Button>
        </div>
      </div>
      
      <div className="relative z-10 mb-8 flex flex-col items-center gap-2 text-sm text-muted-foreground animate-bob">
        <span className="font-medium">Scroll to explore</span>
        <ArrowDown className="h-4 w-4" />
      </div>
    </section>
  );
}
