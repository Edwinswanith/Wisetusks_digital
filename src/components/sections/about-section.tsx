import Image from 'next/image';
import { Button } from '../ui/button';
import Link from 'next/link';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-32 animate-fade-in-up">
        <div className="container">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                <div className="space-y-6">
                    <h2 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
                        The Intersection of <br /> 
                        <span className="text-primary">Insight & Innovation</span>.
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Wisetusks was founded on a simple principle: to build remarkable digital products that solve real problems. We are a collective of strategists, designers, and engineers who are passionate about using technology to create a better future.
                    </p>
                    <p className="text-lg text-muted-foreground">
                        Our approach is collaborative and transparent. We work as an extension of your team to uncover insights, challenge assumptions, and deliver solutions that not only look beautiful but also perform flawlessly and drive growth.
                    </p>
                </div>
                <div className="relative h-80 w-full overflow-hidden rounded-lg shadow-2xl lg:h-full">
                     <Image
                        src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=800&auto=format&fit=crop"
                        alt="A team of designers and engineers collaborating"
                        fill
                        className="object-cover"
                        data-ai-hint="team collaboration office"
                    />
                </div>
            </div>
        </div>
    </section>
  );
}
