import { ideas } from "@/lib/data";
import { ArrowRight, Download, BookOpen } from "lucide-react";
import Link from 'next/link';

export default function IdeasSection() {
  return (
    <section id="ideas" className="py-20 lg:py-32 bg-background">
      <div className="container">
        <div className="mb-12">
          <h2 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
            Ideas —
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground font-body">
            We uncover the trends and perspectives that shape the future of digital experiences and business growth.
          </p>
        </div>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {ideas.map((idea) => (
            <Link href="#" key={idea.title} className="group block">
                <div>
                    <div className="text-sm text-muted-foreground font-bold uppercase mb-2 tracking-wider">{idea.category}</div>
                    <h3 className="font-headline text-2xl font-bold mb-4">{idea.title}</h3>
                </div>
                <div className="flex items-center gap-2 font-semibold text-primary">
                    <span>{idea.type === 'Read' ? 'Read article' : 'Download now'}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
            </Link>
          ))}
        </div>
        <div className="mt-16 text-center">
            <Link href="/ideas" className="font-bold text-lg text-primary hover:underline">
                Explore all Ideas
            </Link>
        </div>
      </div>
    </section>
  );
}
