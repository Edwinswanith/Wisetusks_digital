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
]

const footerLinks = [
  { name: 'Privacy', href: '#' },
  { name: 'Accessibility', href: '#' },
  { name: 'Legal', href: '#' },
]

export default function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          <div className="flex flex-col items-start">
            <Link href="/" className="mb-4 flex items-center space-x-2">
                <Icons.logo className="h-8 w-auto text-foreground" />
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs font-body">
              A global experience agency that creates innovative products and experiences.
            </p>
             <div className="mt-4 flex items-center space-x-2">
                <Button variant="link" asChild className="text-muted-foreground px-0">
                    <Link href="mailto:newsletter@hugeinc.com">Newsletter</Link>
                </Button>
              {socialLinks.map((social) => (
                <Button key={social.name} variant="ghost" size="icon" asChild>
                  <Link href={social.href} aria-label={social.name}>
                    <social.icon className="h-5 w-5 text-muted-foreground" />
                  </Link>
                </Button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold">Our Offices</h3>
            <div className="mt-4 grid grid-cols-2 gap-8">
              {offices.map((office) => (
                <div key={office.city}>
                  <h4 className="font-semibold">{office.city}</h4>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold">Contact Us</h3>
            <div className="mt-4 flex flex-col items-start space-y-1 font-body">
              <Button variant="link" asChild className="text-muted-foreground px-0 h-auto">
                <Link href="mailto:press@hugeinc.com">press@hugeinc.com</Link>
              </Button>
              <Button variant="link" asChild className="text-muted-foreground px-0 h-auto">
                <Link href="mailto:jobs@hugeinc.com">jobs@hugeinc.com</Link>
              </Button>
               <Button variant="link" asChild className="text-muted-foreground px-0 h-auto">
                <Link href="mailto:business@hugeinc.com">business@hugeinc.com</Link>
              </Button>
              <Button variant="link" asChild className="text-muted-foreground px-0 h-auto">
                <Link href="mailto:hello@hugeinc.com">hello@hugeinc.com</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t pt-8 md:flex-row">
            <p className="text-sm text-muted-foreground font-body">
              © {new Date().getFullYear()} Huge, LLC. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              {footerLinks.map((link) => (
                <Link key={link.name} href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors font-body">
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
