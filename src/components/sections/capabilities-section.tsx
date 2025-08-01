import { capabilities } from "@/lib/data";
import { Icons } from "@/components/icons";
import Link from "next/link";
import { Button } from "../ui/button";

const iconMap: { [key: string]: React.FC<React.SVGProps<SVGSVGElement>> } = {
  "AI Transformation": Icons.ai,
  "Product & Platform Innovation": Icons.product,
  "Intelligent Marketing": Icons.marketing,
};

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="py-20 lg:py-32 bg-background">
      <div className="container">
        <div className="mb-12 text-center lg:text-left">
          <h2 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
            What we do
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground lg:mx-0">
            Intelligent Experiences demand market-leading capabilities.
          </p>
        </div>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability, index) => {
            const Icon = iconMap[capability.title];
            return (
              <div key={capability.title} className="group relative overflow-hidden rounded-lg border bg-secondary p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                 <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-primary/10 opacity-0 transition-all duration-500 group-hover:scale-[10] group-hover:opacity-100" />
                 <div className="relative">
                    <div className="flex items-start gap-4">
                        <span className="font-headline text-primary text-lg font-bold">0{index + 1}</span>
                        <div>
                            <h3 className="font-headline text-2xl font-bold mb-2">
                                {capability.title}
                            </h3>
                            <p className="text-muted-foreground font-body text-lg">
                                {capability.description}
                            </p>
                        </div>
                    </div>
                  </div>
              </div>
            );
          })}
        </div>
        <div className="mt-20 border-t pt-12">
            <div className="grid gap-12 lg:grid-cols-2">
                <div>
                    <h3 className="font-headline text-2xl font-bold mb-2">Powered by LIVE</h3>
                    <p className="text-muted-foreground font-body text-lg">LIVE uses AI to analyze billions of data points, delivering actionable, culture-driven insights for growth and engagement.</p>
                </div>
                 <div>
                    <h3 className="font-headline text-2xl font-bold mb-2">And industry-leading partnerships</h3>
                    <p className="text-muted-foreground font-body text-lg">With trusted tech partners, we push the boundaries of what’s possible.</p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
