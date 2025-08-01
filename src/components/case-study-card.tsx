"use client";

import Image from "next/image";
import Link from "next/link";
import { Badge } from "./ui/badge";
import { ArrowRight } from "lucide-react";
import type { caseStudies } from "@/lib/data";

type CaseStudy = (typeof caseStudies)[0];

interface CaseStudyCardProps {
  study: CaseStudy;
  index?: number;
}

export default function CaseStudyCard({ study }: CaseStudyCardProps) {
  return (
    <Link href={`/work/${study.slug}`} className="group block">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-lg transition-transform duration-300 group-hover:-translate-y-2">
        <Image
          src={study.image}
          alt={study.title}
          data-ai-hint={study.dataAiHint}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-headline text-2xl font-bold text-white">
            {study.brand}
          </h3>
          <div className="mt-2 flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
                {study.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="backdrop-blur-sm bg-black/30">
                        {tag}
                    </Badge>
                ))}
            </div>
            <ArrowRight className="h-6 w-6 text-white opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
        </div>
      </div>
      <div className="mt-4">
        <p className="font-body text-lg text-muted-foreground">
          {study.title}
        </p>
      </div>
    </Link>
  );
}
