import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

const offices = [
  {
    city: 'Kampala',
    country: 'Uganda',
    address: 'Plot 45, Kira Road, Kamwokya',
    phone: '+256 700 123 456',
    email: 'kampala@aurumnile.com',
    hours: 'Mon-Fri: 9:00 AM - 6:00 PM EAT',
  },
  {
    city: 'Goma',
    country: 'DRC',
    address: 'Avenue du Lac, Centre-Ville',
    phone: '+243 970 123 456',
    email: 'goma@aurumnile.com',
    hours: 'Mon-Fri: 8:00 AM - 5:00 PM CAT',
  },
];

const ContactPage = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-hero">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
              Get in <span className="text-gradient-gold">Touch</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Ready to source premium minerals from East Africa? Contact our team for inquiries, quotes, or partnership opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2 card-luxury p-8">
              <h2 className="font-display text-2xl font-semibold mb-6">Send us a message</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      placeholder="John Smith"
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Company</label>
                    <input
                      type="text"
                      placeholder="Your Company Ltd"
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      placeholder="john@company.com"
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <input
                      type="tel"
                      placeholder="+1 234 567 890"
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Interest</label>
                  <select className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors">
                    <option>Gold Products</option>
                    <option>Precious Stones</option>
                    <option>Partnership Inquiry</option>
                    <option>General Question</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    rows={5}
                    placeholder="Tell us about your requirements..."
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none"
                  />
                </div>
                <Button className="w-full bg-gradient-gold text-primary-foreground hover:opacity-90 py-6 text-base rounded-xl">
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  This form is for display purposes only. Please use the contact details provided.
                </p>
              </form>
            </div>

            {/* Office Locations */}
            <div className="space-y-6">
              {offices.map((office) => (
                <div key={office.city} className="card-luxury p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{office.city}</h3>
                      <p className="text-sm text-muted-foreground">{office.country}</p>
                    </div>
                  </div>
                  <div className="space-y-3 text-sm">
                    <p className="flex items-start gap-3 text-muted-foreground">
                      <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      {office.address}
                    </p>
                    <p className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                      <a href={`tel:${office.phone}`} className="text-foreground hover:text-primary transition-colors">
                        {office.phone}
                      </a>
                    </p>
                    <p className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                      <a href={`mailto:${office.email}`} className="text-foreground hover:text-primary transition-colors">
                        {office.email}
                      </a>
                    </p>
                    <p className="flex items-center gap-3 text-muted-foreground">
                      <Clock className="w-4 h-4 flex-shrink-0" />
                      {office.hours}
                    </p>
                  </div>
                </div>
              ))}

              {/* General Contact */}
              <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
                <h3 className="font-display text-lg font-semibold mb-2">General Inquiries</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  For international buyers and partnership opportunities
                </p>
                <a
                  href="mailto:info@aurumnile.com"
                  className="flex items-center gap-2 text-primary font-medium hover:underline"
                >
                  <Mail className="w-4 h-4" />
                  info@aurumnile.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
