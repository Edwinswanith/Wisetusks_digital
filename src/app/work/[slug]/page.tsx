
"use client";

import { caseStudies } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from 'react';

// NOTE: We are making this a client component to enable the parallax scroll effect.
// Metadata generation is not directly supported in client components in the same way,
// so we will manage the document title manually.

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const [scrollY, setScrollY] = useState(0);

  const handleScroll = () => {
    setScrollY(window.scrollY);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  const study = caseStudies.find((s) => s.slug === params.slug);

  useEffect(() => {
    if (study) {
      document.title = `${study.title} | Huge Inc. Case Study`;
    } else {
      document.title = 'Case Study Not Found';
    }
  }, [study]);


  if (!study) {
    notFound();
  }

  return (
    <div className="bg-background pt-20">
      <article>
        <header className="container py-12 text-center">
            <div className="mb-4 flex justify-center flex-wrap gap-2">
                {study.tags.map(tag => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
            </div>
            <h1 className="font-headline text-4xl font-bold tracking-tight md:text-6xl">{study.brand} —</h1>
            <p className="mt-4 text-xl text-muted-foreground font-body">{study.title}</p>
        </header>

        <div className="container my-8 flex justify-center">
            <div className="relative h-[500px] w-full max-w-6xl overflow-hidden rounded-2xl shadow-2xl">
                <Image
                    src={study.image}
                    alt={study.title}
                    data-ai-hint={study.dataAiHint}
                    fill
                    className="object-cover"
                    priority
                    style={{ transform: `translateY(${scrollY * 0.2}px)` }}
                />
            </div>
        </div>
        
        <div className="container max-w-4xl py-16">
            <div className="space-y-12 font-body text-lg text-muted-foreground">
                <section>
                    <h2 className="font-headline text-3xl font-bold mb-4 text-foreground">The Project</h2>
                    <p className="leading-relaxed">{study.content}</p>
                </section>
                
                <section className="flex justify-center">
                    <div className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-xl shadow-lg">
                        <Image 
                            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop"
                            alt="Detailed project image"
                            fill
                            className="object-cover"
                            data-ai-hint="data charts"
                        />
                    </div>
                </section>

                <section>
                    <h2 className="font-headline text-3xl font-bold mb-4 text-foreground">The Impact</h2>
                    <p className="leading-relaxed">The strategic solution delivered significant results, driving growth and reinforcing our client's market position. The combination of creative insight and technological execution created measurable value and a platform for future success.</p>
                </section>
            </div>

            <div className="mt-16 border-t pt-8 text-center">
                <Button asChild variant="outline" size="lg">
                    <Link href="/work">
                    <ArrowLeft />
                    See All Work
                    </Link>
                </Button>
            </div>
        </div>
      </article>
    </div>
  );
}
