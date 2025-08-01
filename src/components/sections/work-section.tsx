import { caseStudies, capabilities } from "@/lib/data";
import WorkCurator from "../work-curator";

export default function WorkSection() {
  const capabilitiesForClient = capabilities.map(({ icon, ...rest }) => rest);

  return (
    <section id="work" className="py-20 lg:py-32 overflow-hidden bg-secondary">
      <div className="container">
        <div className="mb-12">
          <h2 className="font-headline text-5xl font-bold tracking-tight md:text-6xl">
            Work—
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            We partner with ambitious brands to create future-defining digital experiences that drive real-world impact and inspire new possibilities.
          </p>
        </div>
      </div>
      <WorkCurator allCaseStudies={caseStudies} allCapabilities={capabilitiesForClient} />
    </section>
  );
}
