import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CareersSection() {
  return (
    <section id="careers" className="py-20 lg:py-32 animate-fade-in-up">
      <div className="container">
          <div className="relative h-[500px] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop"
              alt="A diverse team working in a modern office"
              data-ai-hint="diverse team office"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"/>
            <div className="absolute inset-0 flex flex-col items-start justify-center p-8 md:p-16 lg:p-24">
                <div className="max-w-md text-white">
                    <h2 className="font-headline text-4xl font-bold tracking-tight text-white md:text-5xl">
                      Shape the future with us.
                    </h2>
                    <p className="mt-4 text-lg text-white/90">
                      We are a collective of dreamers and doers, united by a passion for creating work that makes a difference. Explore a career that inspires.
                    </p>
                    <Button asChild size="lg" className="mt-8 group">
                      <Link href="/careers">
                        See Job Openings
                        <ArrowRight className="transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                </div>
            </div>
          </div>
      </div>
    </section>
  );
}
