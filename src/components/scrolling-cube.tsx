
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const cubeImages = [
    { src: 'https://images.unsplash.com/photo-1534723328310-e82dad3ee43f?q=80&w=200&auto=format&fit=crop', alt: 'AI Transformation concept', dataAiHint: 'abstract AI' },
    { src: 'https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?q=80&w=200&auto=format&fit=crop', alt: 'Product Innovation concept', dataAiHint: 'digital interface' },
    { src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=200&auto=format&fit=crop', alt: 'Intelligent Marketing concept', dataAiHint: 'data analytics' },
    { src: 'https://images.unsplash.com/photo-1521737852577-684822132669?q=80&w=200&auto=format&fit=crop', alt: 'Collaborative design process', dataAiHint: 'teamwork collaboration' },
    { src: 'https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?q=80&w=200&auto=format&fit=crop', alt: 'Cloud technology architecture', dataAiHint: 'cloud computing' },
    { src: 'https://images.unsplash.com/photo-1559028006-44a36b17c16c?q=80&w=200&auto=format&fit=crop', alt: 'User experience design', dataAiHint: 'wireframe sketch' },
];

export default function ScrollingCube() {
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            setIsVisible(scrollY > 200);
            
            const rotationX = (scrollY / 5) % 360;
            const rotationY = (scrollY / 8) % 360;
            setRotation({ x: rotationX, y: rotationY });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div 
            className={cn(
                "fixed top-8 left-1/2 z-[99] -translate-x-1/2 transition-opacity duration-500",
                isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
            )}
            style={{ perspective: '1000px' }}
        >
            <div
                className="relative w-16 h-16"
                style={{
                    transformStyle: 'preserve-3d',
                    transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                    transition: 'transform 0.1s linear'
                }}
            >
                {/* Front */}
                <div className="absolute w-16 h-16 bg-black/50" style={{ transform: 'rotateY(0deg) translateZ(32px)' }}>
                     <Image src={cubeImages[0].src} alt={cubeImages[0].alt} data-ai-hint={cubeImages[0].dataAiHint} layout="fill" className="object-cover opacity-70" />
                </div>
                {/* Back */}
                <div className="absolute w-16 h-16 bg-black/50" style={{ transform: 'rotateY(180deg) translateZ(32px)' }}>
                     <Image src={cubeImages[1].src} alt={cubeImages[1].alt} data-ai-hint={cubeImages[1].dataAiHint} layout="fill" className="object-cover opacity-70" />
                </div>
                {/* Right */}
                <div className="absolute w-16 h-16 bg-black/50" style={{ transform: 'rotateY(90deg) translateZ(32px)' }}>
                     <Image src={cubeImages[2].src} alt={cubeImages[2].alt} data-ai-hint={cubeImages[2].dataAiHint} layout="fill" className="object-cover opacity-70" />
                </div>
                {/* Left */}
                <div className="absolute w-16 h-16 bg-black/50" style={{ transform: 'rotateY(-90deg) translateZ(32px)' }}>
                     <Image src={cubeImages[3].src} alt={cubeImages[3].alt} data-ai-hint={cubeImages[3].dataAiHint} layout="fill" className="object-cover opacity-70" />
                </div>
                {/* Top */}
                <div className="absolute w-16 h-16 bg-black/50" style={{ transform: 'rotateX(90deg) translateZ(32px)' }}>
                     <Image src={cubeImages[4].src} alt={cubeImages[4].alt} data-ai-hint={cubeImages[4].dataAiHint} layout="fill" className="object-cover opacity-70" />
                </div>
                {/* Bottom */}
                <div className="absolute w-16 h-16 bg-black/50" style={{ transform: 'rotateX(-90deg) translateZ(32px)' }}>
                     <Image src={cubeImages[5].src} alt={cubeImages[5].alt} data-ai-hint={cubeImages[5].dataAiHint} layout="fill" className="object-cover opacity-70" />
                </div>
            </div>
        </div>
    );
}
