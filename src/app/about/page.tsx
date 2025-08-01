import AboutSection from "@/components/sections/about-section";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us | Wisetusks',
  description: 'Learn about Wisetusks, a digital innovation agency crafting intelligent solutions that merge creativity with technology.',
}

export default function AboutPage() {
    return (
        <main className="pt-20">
            <AboutSection />
        </main>
    );
}
