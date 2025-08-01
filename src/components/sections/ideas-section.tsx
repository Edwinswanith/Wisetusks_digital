import { ideas } from "@/lib/data";
import { ArrowRight, Download, BookOpen } from "lucide-react";
import Link from 'next/link';

export default function IdeasSection() {
  return (
    <section id="ideas" className="py-20 lg:py-32 bg-secondary animate-fade-in-up">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
            Our Ideas
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Insights and inspiration from the forefront of digital innovation.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ideas.map((idea) => (
            <Link href="#" key={idea.title} className="group block">
                <div className="overflow-hidden rounded-lg">
                    <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-lg shadow-lg transition-shadow duration-300 group-hover:shadow-2xl">
                        <div className="absolute inset-0 bg-background" />
                        <div className="p-8 flex flex-col justify-between h-full">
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
                           </div>
                           <div className="flex items-center gap-2 font-semibold text-primary">
                                <span>{idea.type === 'Read' ? 'Read article' : 'Download now'}</span>
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-4">
                    <p className="text-muted-foreground">{idea.description}</p>
                </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
