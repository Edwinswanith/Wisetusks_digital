import Link from 'next/link';
import { Button } from './ui/button';
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';
import { Icons } from './icons';
import { offices } from '@/lib/data';
import BackToTopButton from './back-to-top-button';

const socialLinks = [
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'GitHub', icon: Github, href: '#' },
]

const footerLinks = [
  { name: 'Privacy', href: '#' },
  { name: 'Accessibility', href: '#' },
  { name: 'Legal', href: '#' },
]

export default function SiteFooter() {
  return (
    <footer className="border-t bg-secondary">
      <div className="container py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          <div className="flex flex-col items-start">
            <Link href="/" className="mb-4 flex items-center space-x-2">
                <Icons.logo className="h-8 w-8 text-primary" />
                 <span className="font-headline text-xl font-bold">Wisetusks</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              A digital innovation agency crafting intelligent solutions that merge creativity with technology.
            </p>
          </div>
          <div className="lg:col-span-2">
            <h3 className="font-headline text-lg font-semibold">Our Offices</h3>
            <div className="mt-4 grid grid-cols-2 gap-8 md:grid-cols-3">
              {offices.map((office) => (
                <div key={office.city}>
                  <h4 className="font-semibold">{office.city}</h4>
                  <p className="mt-1 text-sm text-muted-foreground whitespace-pre-line">{office.address}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold">Connect With Us</h3>
            <div className="mt-4 flex items-center space-x-2">
              {socialLinks.map((social) => (
                <Button key={social.name} variant="ghost" size="icon" asChild>
                  <Link href={social.href} aria-label={social.name}>
                    <social.icon className="h-5 w-5" />
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t pt-8 md:flex-row">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear() + 1} Wisetusks. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              {footerLinks.map((link) => (
                <Link key={link.name} href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {link.name}
                </Link>
              ))}
            </div>
        </div>
      </div>
      <BackToTopButton />
    </footer>
  );
}
