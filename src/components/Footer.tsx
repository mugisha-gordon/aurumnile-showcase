import { Link } from 'react-router-dom';
import { Gem, Mail, MapPin } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
                <Gem className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display text-2xl font-semibold tracking-wide">
                <span className="text-gradient-gold">Aurum</span>
                <span className="text-foreground">Nile</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              East Africa's premier source for ethically-sourced gold and precious stones. Export-ready, conflict-free, and fully compliant.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="w-4 h-4" />
              <a href="mailto:info@aurumnile.com" className="hover:text-primary transition-colors">
                info@aurumnile.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-2">
              {[
                { path: '/', label: 'Home' },
                { path: '/products', label: 'Products' },
                { path: '/sourcing', label: 'Sourcing' },
                { path: '/compliance', label: 'Compliance' },
                { path: '/about', label: 'About' },
                { path: '/contact', label: 'Contact' },
              ].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="block text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Our Products</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Gold Bars</li>
              <li>Gold Nuggets</li>
              <li>Gold Dust</li>
              <li>Emeralds</li>
              <li>Sapphires</li>
              <li>Tourmaline</li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Our Offices</h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Kampala, Uganda</p>
                  <p className="text-muted-foreground">Plot 45, Kira Road</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Goma, DRC</p>
                  <p className="text-muted-foreground">Avenue du Lac</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} AurumNile. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <span>OECD Compliant</span>
            <span>•</span>
            <span>Conflict-Free Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
