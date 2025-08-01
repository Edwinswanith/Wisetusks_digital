import WorkSection from "@/components/sections/work-section";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Work | Wisetusks',
  description: 'Browse our portfolio of case studies and see how we partner with ambitious brands to create future-defining digital experiences.',
}

export default function WorkPage() {
    return (
        <main className="pt-20">
            <WorkSection />
        </main>
    );
}
