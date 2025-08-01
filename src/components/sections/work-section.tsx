import { caseStudies } from "@/lib/data";
import CaseStudyCard from "../case-study-card";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";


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
         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study) => (
                <CaseStudyCard key={study.id} study={study} />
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
