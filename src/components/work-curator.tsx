"use client";

import { useState, useEffect, useRef } from "react";
import type { caseStudies as allCaseStudiesData, capabilities as allCapabilitiesData } from "@/lib/data";
import { Button } from "./ui/button";
import CaseStudyCard from "./case-study-card";
import { Skeleton } from "./ui/skeleton";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Icons } from "./icons";

type CaseStudy = (typeof allCaseStudiesData)[0];

interface WorkCuratorProps {
  allCaseStudies: CaseStudy[];
}

const iconMap: { [key: string]: React.FC<React.SVGProps<SVGSVGElement>> } = {
    "AI Transformation": Icons.ai,
    "Product & Platform Innovation": Icons.product,
    "Intelligent Marketing": Icons.marketing,
};

export default function WorkCurator({
  allCaseStudies,
}: WorkCuratorProps) {
  const [selectedInterest, setSelectedInterest] = useState<string>("All");
  const [curatedStudies, setCuratedStudies] =
    useState<CaseStudy[]>(allCaseStudies);
  const [isLoading, setIsLoading] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsLoading(true);
    if (selectedInterest === "All") {
      setCuratedStudies(allCaseStudies);
    } else {
        const filtered = allCaseStudies.filter(study => study.tags.includes(selectedInterest));
        setCuratedStudies(filtered);
    }
    setIsLoading(false);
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
       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoading ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i}>
                    <Skeleton className="aspect-[4/3] w-full rounded-lg" />
                    <Skeleton className="mt-4 h-6 w-3/4 rounded-md" />
                    <Skeleton className="mt-2 h-4 w-1/2 rounded-md" />
                </div>
            )) : curatedStudies.map((study) => (
                <CaseStudyCard key={study.id} study={study} />
            ))}
        </div>
        
        {!isLoading && curatedStudies.length === 0 && (
            <div className="flex h-64 w-full flex-col items-center justify-center text-center col-span-full">
            <p className="font-headline text-2xl">No relevant case studies found.</p>
            <p className="text-muted-foreground">Try selecting a different capability to see more of our work.</p>
            </div>
        )}
    </div>
  );
}
