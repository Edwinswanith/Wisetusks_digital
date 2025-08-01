import Image from "next/image";
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { caseStudies } from "@/lib/data";

type CaseStudy = typeof caseStudies[0];

interface CaseStudyCardProps {
  study: CaseStudy;
}

export default function CaseStudyCard({ study }: CaseStudyCardProps) {
  return (
    <Link href={`/work/${study.slug}`} className="group w-full max-w-sm flex-shrink-0 snap-start [transform-style:preserve-3d] md:max-w-md lg:max-w-lg">
      <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-lg shadow-lg transition-shadow duration-300 group-hover:shadow-2xl">
        <Image
          src={study.image}
          alt={`Showcase image for ${study.brand}`}
          data-ai-hint={study.dataAiHint}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex items-center gap-2 rounded-full border border-white/50 bg-white/20 px-4 py-2 font-semibold text-white backdrop-blur-sm">
            <span>View Case Study</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
        <div className="absolute bottom-4 left-4 right-4 transition-opacity duration-300 group-hover:opacity-0">
            <span className="rounded-full bg-primary/80 px-3 py-1 text-sm font-semibold text-primary-foreground backdrop-blur-sm">{study.brand}</span>
        </div>
      </div>
      <div className="transition-transform duration-300 group-hover:[transform:translateZ(20px)]">
        <h3 className="font-headline text-xl font-semibold">{study.title}</h3>
        <p className="text-muted-foreground">{study.description}</p>
      </div>
    </Link>
  );
}
