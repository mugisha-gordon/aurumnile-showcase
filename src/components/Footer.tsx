import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Gem, Mail, MapPin, Phone, ArrowUpRight, Heart, Sparkles } from 'lucide-react';
import { FloatingParticles } from '@/components/effects';

const FooterLink = memo(({ to, children }: { to: string; children: React.ReactNode }) => (
  <Link
    to={to}
    className="group flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors text-sm tap-highlight"
  >
    {children}
    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
  </Link>
));
FooterLink.displayName = 'FooterLink';

export const Footer = memo(() => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/products', label: 'Products' },
    { path: '/sourcing', label: 'Sourcing' },
    { path: '/compliance', label: 'Compliance' },
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact' },
  ];

  const products = ['Gold Bars', 'Gold Nuggets', 'Gold Dust', 'Emeralds', 'Sapphires', 'Tourmaline'];

  const certifications = ['OECD Compliant', 'Conflict-Free Certified', 'LBMA Standards', 'RMI Member'];

  return (
    <footer className="relative bg-card border-t border-border overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary/3 rounded-full blur-3xl" />
      </div>
      <FloatingParticles count={8} className="opacity-20" />

      <div className="container-custom py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6 group tap-highlight">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-gold rounded-xl blur-md opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="relative w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center shadow-lg">
                  <Gem className="w-6 h-6 text-primary-foreground" />
                </div>
              </div>
              <span className="font-display text-2xl font-bold tracking-wide">
                <span className="text-gradient-gold">Aurum</span>
                <span className="text-foreground">Nile</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8">
              East Africa's premier source for ethically-sourced gold and precious stones. Export-ready, conflict-free, and fully compliant with international standards.
            </p>
            <div className="space-y-3">
              <a 
                href="mailto:info@aurumnile.com" 
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors group tap-highlight"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                info@aurumnile.com
              </a>
              <a 
                href="tel:+256700123456" 
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors group tap-highlight"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                +256 700 123 456
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Quick Links
            </h4>
            <nav className="space-y-3">
              {quickLinks.map((item) => (
                <FooterLink key={item.path} to={item.path}>
                  {item.label}
                </FooterLink>
              ))}
            </nav>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6 flex items-center gap-2">
              <Gem className="w-4 h-4 text-primary" />
              Our Products
            </h4>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product} className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-default">
                  {product}
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Our Offices
            </h4>
            <div className="space-y-5">
              {[
                { city: 'Kampala, Uganda', address: 'Plot 45, Kira Road', flag: '🇺🇬' },
                { city: 'Goma, DRC', address: 'Avenue du Lac', flag: '🇨🇩' },
              ].map((office) => (
                <div key={office.city} className="flex items-start gap-3 group">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
                    {office.flag}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{office.city}</p>
                    <p className="text-sm text-muted-foreground">{office.address}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-16 pt-8 border-t border-border/50">
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {certifications.map((cert) => (
              <div
                key={cert}
                className="px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-xs font-medium text-muted-foreground"
              >
                {cert}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              © {currentYear} AurumNile. Made with <Heart className="w-4 h-4 text-primary fill-primary" /> in East Africa
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link to="/privacy" className="text-muted-foreground hover:text-foreground transition-colors tap-highlight">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-muted-foreground hover:text-foreground transition-colors tap-highlight">
                Terms of Service
              </Link>
              <Link to="/cookies" className="text-muted-foreground hover:text-foreground transition-colors tap-highlight">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';
