import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function CareersSection() {
  return (
    <section id="careers" className="py-20 lg:py-32 bg-secondary">
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
              <h2 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
                Careers —
              </h2>
              <p className="mt-4 text-lg text-muted-foreground font-body">
                We look for bold thinkers and skilled makers who elevate the work and craft exceptional experiences.
              </p>
              <Button asChild size="lg" className="mt-8">
                <Link href="/careers">
                  See job openings
                </Link>
              </Button>
          </div>
          <div className="relative h-80 w-full overflow-hidden rounded-lg lg:h-96">
            <Image
              src="https://images.unsplash.com/photo-1521737852577-684822132669?q=80&w=800&auto=format&fit=crop"
              alt="A diverse team working in a modern office"
              data-ai-hint="diverse team office"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
