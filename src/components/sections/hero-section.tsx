
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ArrowDown } from "lucide-react";

const images = [
  { src: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1920&auto=format&fit=crop", dataAiHint: "abstract technology" },
  { src: "https://images.unsplash.com/photo-1542370285-b8eb8317691c?q=80&w=1920&auto=format&fit=crop", dataAiHint: "modern architecture" },
  { src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1920&auto=format&fit=crop", dataAiHint: "data visualization" },
];

const headlines = [
  "Hello.",
  "We are delivering firsts,",
  "defining the future.",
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
      }, 500 + index * 400)
    );
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Changed interval to 5 seconds

    return () => {
      timeouts.forEach(clearTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <section className="relative flex h-dvh min-h-[700px] w-full flex-col items-center justify-center overflow-hidden bg-background text-foreground">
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
              "object-cover transition-opacity duration-1000 ease-in-out", // Slower fade
              index === currentImageIndex ? "opacity-20" : "opacity-0" // Darker overlay effect
            )}
          />
        ))}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="container relative z-10 flex flex-1 flex-col items-center justify-center text-center text-primary-foreground">
        <h1 className="font-headline text-5xl font-bold leading-tight tracking-tighter md:text-7xl lg:text-8xl">
          {headlines.map((line, index) => (
            <span key={index} className="block overflow-hidden">
              <span className={cn("block transform-gpu opacity-0 transition-all duration-700 ease-out", visibleHeadlines[index] && "translate-y-0 opacity-100", !visibleHeadlines[index] && "translate-y-12")}>
                {line}
              </span>
            </span>
          ))}
        </h1>
      </div>
      
      <div className={cn("relative z-10 mb-8 flex flex-col items-center gap-2 text-sm text-primary-foreground transition-opacity duration-500", visibleHeadlines[headlines.length - 1] ? "opacity-100" : "opacity-0")}>
        <span className="font-medium">Scroll to explore</span>
        <ArrowDown className="h-4 w-4 animate-bob" />
      </div>
    </section>
  );
}
