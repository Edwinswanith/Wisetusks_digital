import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { capabilities } from "@/lib/data";
import { Icons } from "@/components/icons";

const iconMap: { [key: string]: React.FC<React.SVGProps<SVGSVGElement>> } = {
  "AI Transformation": Icons.ai,
  "Product & Platform Innovation": Icons.product,
  "Intelligent Marketing": Icons.marketing,
};


export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="py-20 lg:py-32 bg-secondary">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
            Our Capabilities
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            We offer a complete suite of services to transform your vision into
            a digital reality.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability) => {
            const Icon = iconMap[capability.title];
            return (
              <Card
                key={capability.title}
                className="group transform border-2 border-transparent bg-background transition-all duration-300 hover:-translate-y-2 hover:border-primary hover:shadow-2xl"
              >
                <CardHeader>
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {Icon && <Icon className="h-8 w-8" />}
                  </div>
                  <CardTitle className="font-headline text-2xl">
                    {capability.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {capability.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
