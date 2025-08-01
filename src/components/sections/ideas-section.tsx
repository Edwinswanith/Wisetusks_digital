
"use client";

import { ideas } from "@/lib/data";
import { ArrowRight, Download, BookOpen } from "lucide-react";
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function IdeasSection() {
  const extendedIdeas = [...ideas, ...ideas]; // Duplicate for smooth looping

  return (
    <section 
      id="ideas" 
      className="py-20 lg:py-32 bg-secondary overflow-hidden"
    >
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
            Our Ideas
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Insights and inspiration from the forefront of digital innovation.
          </p>
        </div>
        <div className="relative">
          <div className="flex animate-marquee motion-safe:animate-marquee hover:pause group">
            {extendedIdeas.map((idea, index) => (
              <div key={index} className="flex-shrink-0 w-[90%] md:w-1/3 px-4">
                <Link 
                  href="#" 
                  className="group/card block h-full"
                >
                  <div className="relative h-full overflow-hidden rounded-lg">
                      <div className="relative flex flex-col justify-between h-full p-8 bg-background aspect-square w-full overflow-hidden rounded-lg shadow-lg transition-all duration-300 group-hover/card:shadow-2xl group-hover/card:-translate-y-2">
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
                              <p className="mt-4 text-muted-foreground">{idea.description}</p>
                         </div>
                         <div className="flex items-center gap-2 font-semibold text-primary mt-4">
                              <span>{idea.type === 'Read' ? 'Read article' : 'Download now'}</span>
                              <ArrowRight className="h-4 w-4 transition-transform group-hover/card:translate-x-1" />
                          </div>
                      </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-transparent to-secondary"></div>
        </div>
      </div>
    </section>
  );
}
