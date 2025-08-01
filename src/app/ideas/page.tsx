import IdeasSection from "@/components/sections/ideas-section";
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Ideas | Huge Inc.',
  description: 'Insights and inspiration from the forefront of digital innovation.',
}

export default function IdeasPage() {
    return (
        <main className="pt-20">
            <IdeasSection />
        </main>
    );
}
