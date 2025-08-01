import AboutSection from "@/components/sections/about-section";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us | Huge Inc.',
  description: 'The future will be defined by intelligent interactions between brands and users.',
}

export default function AboutPage() {
    return (
        <main className="pt-20">
            <AboutSection />
        </main>
    );
}
