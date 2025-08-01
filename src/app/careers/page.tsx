import CareersSection from "@/components/sections/careers-section";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Careers | Wisetusks',
  description: 'Join our collective of dreamers and doers. Explore a career that inspires at Wisetusks.',
}

export default function CareersPage() {
    return (
        <main className="pt-20">
            <CareersSection />
        </main>
    );
}
