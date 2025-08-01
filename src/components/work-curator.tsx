"use client";

import { useState, useEffect, useRef } from "react";
import type { capabilities, caseStudies as allCaseStudiesData } from "@/lib/data";
import type { CaseStudyCuratorOutput } from "@/ai/flows/case-study-curator";
import { getCuratedCaseStudiesAction } from "@/app/actions";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import CaseStudyCard from "./case-study-card";
import { Skeleton } from "./ui/skeleton";
import { ArrowLeft, ArrowRight } from "lucide-react";

type CaseStudy = (typeof allCaseStudiesData)[0];
type Capability = Omit<(typeof capabilities)[0], 'icon'>;

interface WorkCuratorProps {
  allCaseStudies: CaseStudy[];
  allCapabilities: Capability[];
}

export default function WorkCurator({
  allCaseStudies,
  allCapabilities,
}: WorkCuratorProps) {
  const [selectedInterest, setSelectedInterest] = useState<string>("All");
  const [curatedStudies, setCuratedStudies] =
    useState<CaseStudy[]>(allCaseStudies);
  const [isLoading, setIsLoading] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedInterest === "All") {
      setCuratedStudies(allCaseStudies);
      return;
    }

    const handleCuration = async () => {
      setIsLoading(true);
      const result: CaseStudyCuratorOutput = await getCuratedCaseStudiesAction(
        {
          userInterest: selectedInterest,
          caseStudies: allCaseStudies.map(({ id, dataAiHint, ...study }) => study),
        }
      );

      // Map result back to original data to get images, etc.
      const newStudies = result
        .map((res) => allCaseStudies.find((s) => s.title === res.title))
        .filter((s): s is CaseStudy => s !== undefined);

      setCuratedStudies(newStudies.length > 0 ? newStudies : []);
      setIsLoading(false);
    };

    handleCuration();
  }, [selectedInterest, allCaseStudies]);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.offsetWidth * 0.8;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div>
      <div className="container mb-8">
        <div className="flex flex-wrap items-center gap-2">
          <p className="mr-4 font-medium text-muted-foreground">Filter by:</p>
          <Button
            size="sm"
            variant={selectedInterest === "All" ? "default" : "outline"}
            onClick={() => setSelectedInterest("All")}
            className="rounded-full"
          >
            All
          </Button>
          {allCapabilities.map((cap) => (
            <Button
              size="sm"
              key={cap.title}
              variant={selectedInterest === cap.title ? "default" : "outline"}
              onClick={() => setSelectedInterest(cap.title)}
              className="rounded-full"
            >
              {cap.title}
            </Button>
          ))}
        </div>
      </div>
      <div className="relative">
         <div
          ref={scrollContainerRef}
          className="flex snap-x snap-mandatory scroll-pl-8 gap-8 overflow-x-auto px-8 pb-12 scrollbar-hide"
        >
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="w-full max-w-sm flex-shrink-0 snap-start md:max-w-md lg:max-w-lg">
                  <Skeleton className="aspect-[4/3] w-full rounded-lg" />
                  <Skeleton className="mt-4 h-6 w-3/4 rounded-md" />
                  <Skeleton className="mt-2 h-4 w-1/2 rounded-md" />
                </div>
              ))
            : curatedStudies.map((study, index) => (
                <CaseStudyCard key={`${study.id}-${index}`} study={study} />
              ))}
          {!isLoading && curatedStudies.length === 0 && (
             <div className="flex h-64 w-full flex-col items-center justify-center text-center px-8">
                <p className="font-headline text-2xl">No relevant case studies found.</p>
                <p className="text-muted-foreground">Try selecting a different capability to see more of our work.</p>
            </div>
          )}
        </div>
        <div className="pointer-events-none absolute bottom-12 right-0 top-0 hidden w-32 bg-gradient-to-l from-secondary to-transparent md:block" />
        <div className="pointer-events-none absolute bottom-12 left-0 top-0 hidden w-32 bg-gradient-to-r from-secondary to-transparent md:block" />
        {curatedStudies.length > 2 && (
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 transform">
            <div className="flex gap-4 rounded-full border bg-background/50 p-2 backdrop-blur-sm">
              <Button size="icon" variant="outline" className="rounded-full" onClick={() => scroll('left')}>
                  <ArrowLeft/>
                  <span className="sr-only">Scroll left</span>
                </Button>
              <Button size="icon" variant="outline" className="rounded-full" onClick={() => scroll('right')}>
                  <ArrowRight/>
                  <span className="sr-only">Scroll right</span>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
