import CapabilitiesSection from "@/components/sections/capabilities-section";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'What We Do | Huge Inc.',
  description: 'Explore our capabilities: AI Transformation, Product & Platform Innovation, and Intelligent Marketing.',
}

export default function WhatWeDoPage() {
    return (
        <main className="pt-20">
            <CapabilitiesSection />
        </main>
    );
}
