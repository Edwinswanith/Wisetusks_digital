
"use client";

import { useState, useEffect, useRef } from 'react';
import { capabilities } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Icons } from "@/components/icons";
import { cn } from '@/lib/utils';

const iconMap: { [key: string]: React.FC<React.SVGProps<SVGSVGElement>> } = {
  "AI Transformation": Icons.ai,
  "Product & Platform Innovation": Icons.product,
  "Intelligent Marketing": Icons.marketing,
};

export default function CapabilitiesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if(entry.isIntersecting) {
            setIsVisible(true);
          } else {
            setIsVisible(false);
          }
        });
      },
      { threshold: 0.1 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section id="capabilities" ref={sectionRef} className="py-20 lg:py-32 bg-secondary overflow-hidden">
      <div className="container">
        <div className={cn("mb-12 text-center transition-all duration-700 ease-out", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
          <h2 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
            Our Capabilities
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            We offer a complete suite of services to transform your vision into a digital reality.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability, index) => {
             const Icon = iconMap[capability.title];
            return (
              <Card
                key={capability.title}
                className={cn("group transform border-2 border-transparent bg-background transition-all duration-300 hover:-translate-y-2 hover:border-primary hover:shadow-2xl", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <CardHeader>
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-8 w-8 transition-transform duration-300 group-hover:rotate-12" />
                  </div>
                  <CardTitle className="font-headline text-2xl">
                    {capability.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {capability.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
