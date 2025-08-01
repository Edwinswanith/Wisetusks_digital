import CareersSection from "@/components/sections/careers-section";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Careers | Huge Inc.',
  description: 'Join our collective of dreamers and doers. Explore a career that inspires.',
}

export default function CareersPage() {
    return (
        <main className="pt-20">
            <CareersSection />
        </main>
    );
}
