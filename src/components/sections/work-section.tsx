
"use client";

import { caseStudies } from "@/lib/data";
import CaseStudyCard from "../case-study-card";
import { Button } from "../ui/button";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export default function WorkSection() {
  return (
    <section id="work" className="py-20 lg:py-32 overflow-hidden bg-secondary text-secondary-foreground">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-5xl font-bold tracking-tight md:text-6xl">
            Work—
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground mx-auto font-body">
            Ambitious work for ambitious brands.
          </p>
        </div>
         <div className="flex flex-col gap-16">
            {caseStudies.map((study, index) => (
                <CaseStudyCard key={study.id} study={study} index={index} />
            ))}
        </div>
        <div className="mt-16 text-center">
            <Button asChild size="lg">
                <Link href="/work">
                    See All Work
                </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
