
"use client";

import { Icons } from '../icons';

const partners = [
  { name: 'QuantumLeap', icon: Icons.product },
  { name: 'FinovaBank', icon: Icons.ai },
  { name: 'Aether Cosmetics', icon: Icons.marketing },
  { name: 'ConnectSphere', icon: Icons.product },
  { name: 'GreenLeaf Organics', icon: Icons.marketing },
  { name: 'Stellar Solutions', icon: Icons.ai },
];

export default function PartnersSection() {
  const extendedPartners = [...partners, ...partners]; // Duplicate for smooth looping

  return (
    <div className="py-16 bg-background">
      <div className="container">
        <div className="text-center">
            <h3 className="text-sm font-semibold text-muted-foreground tracking-wider uppercase">Powering the world's most innovative companies</h3>
        </div>
        <div className="relative mt-8 overflow-hidden">
            <div className="flex animate-marquee motion-safe:animate-marquee hover:pause group">
                {extendedPartners.map((partner, index) => (
                    <div key={index} className="flex-shrink-0 w-48 h-16 mx-8 flex items-center justify-center">
                        <partner.icon className="h-10 w-10 text-muted-foreground/60 transition-colors group-hover:text-muted-foreground"/>
                    </div>
                ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background"></div>
        </div>
      </div>
       <style jsx>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .hover\:pause:hover {
            animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}
