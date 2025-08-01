import Image from 'next/image';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-secondary text-secondary-foreground">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-headline text-3xl md:text-5xl font-medium">
              We believe — The future will be defined by intelligent interactions between brands and users. This next wave of experience will be anticipatory, personalized and conversational.
            </h2>
        </div>
      </div>
    </section>
  );
}
