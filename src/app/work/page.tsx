"use client";

import { caseStudies } from "@/lib/data";
import CaseStudyCard from "@/components/case-study-card";
import type { Metadata } from 'next'

// Manually defining metadata for client component
// export const metadata: Metadata = {
//   title: 'Our Work | Huge Inc.',
//   description: 'Browse our portfolio of case studies and see how we partner with ambitious brands to create future-defining digital experiences.',
// }

export default function WorkPage() {
  if (typeof document !== 'undefined') {
    document.title = 'Our Work | Wisetusks';
    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', 'Browse our portfolio of case studies and see how we partner with ambitious brands to create future-defining digital experiences.');
    }
  }

    return (
        <main className="pt-20 bg-background">
             <section id="work" className="py-20 lg:py-32 overflow-hidden">
                <div className="container">
                    <div className="mb-12 text-center">
                    <h2 className="font-headline text-5xl font-bold tracking-tight md:text-6xl">
                        Work—
                    </h2>
                    <p className="mt-4 max-w-2xl text-lg text-muted-foreground mx-auto font-body">
                        Ambitious work for ambitious brands.
                    </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
                        {caseStudies.map((study, index) => (
                            <CaseStudyCard key={study.id} study={study} index={index} />
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
