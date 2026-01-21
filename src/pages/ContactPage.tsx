import { Mail, Phone, MapPin, Clock, Send, Globe, MessageSquare, Building, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import contactHeroImg from '@/assets/contact-hero.jpg';

const offices = [
  {
    city: 'Kampala',
    country: 'Uganda',
    address: 'Plot 45, Kira Road, Kamwokya',
    addressLine2: 'P.O. Box 12345, Kampala',
    phone: '+256 700 123 456',
    email: 'kampala@aurumnile.com',
    hours: 'Mon-Fri: 9:00 AM - 6:00 PM EAT',
    description: 'Our headquarters and primary operations center for Uganda-sourced minerals.',
  },
  {
    city: 'Goma',
    country: 'Democratic Republic of Congo',
    address: 'Avenue du Lac, Centre-Ville',
    addressLine2: 'Quartier Les Volcans',
    phone: '+243 970 123 456',
    email: 'goma@aurumnile.com',
    hours: 'Mon-Fri: 8:00 AM - 5:00 PM CAT',
    description: 'Regional office managing DRC sourcing operations and supplier relationships.',
  },
];

const contactReasons = [
  {
    icon: Globe,
    title: 'International Buyers',
    description: 'Inquiries about pricing, availability, and bulk orders for refineries, trading houses, and manufacturers.',
  },
  {
    icon: Building,
    title: 'Partnership Inquiries',
    description: 'Explore long-term supply agreements, exclusive partnerships, or joint ventures.',
  },
  {
    icon: MessageSquare,
    title: 'General Questions',
    description: 'Learn more about our sourcing practices, compliance standards, or request documentation.',
  },
];

const faqs = [
  {
    question: 'What is your minimum order quantity?',
    answer: 'Minimum orders vary by product. For gold, we typically work with orders of 1kg or more. For gemstones, minimum orders start at $10,000 in value. Contact us for specific requirements.',
  },
  {
    question: 'How long does shipping take?',
    answer: 'Shipping times depend on destination and customs processing. Typical delivery to Europe is 5-7 business days, North America 7-10 days, and Asia 5-8 days after customs clearance.',
  },
  {
    question: 'Do you offer sample shipments?',
    answer: 'Yes, we can arrange sample shipments for qualified buyers. Samples are subject to standard documentation and shipping costs. Contact us to discuss your requirements.',
  },
  {
    question: 'What payment terms do you offer?',
    answer: 'We work with established buyers on customized payment terms including letters of credit, bank transfers, and escrow arrangements. New partnerships typically start with upfront payment.',
  },
];

const ContactPage = () => {
  return (
    <div className="pt-20">
      {/* Hero Section with Image */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0">
          <img
            src={contactHeroImg}
            alt="Business partnership and collaboration"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 backdrop-blur-sm">
              <MessageSquare className="w-4 h-4" />
              Let's Connect
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
              Get in <span className="text-gradient-gold">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ready to source premium minerals from East Africa? Our team is here to answer 
              your questions, provide quotes, and help you navigate the process from inquiry 
              to delivery.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Reasons */}
      <section className="py-12 bg-muted/30">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactReasons.map((reason) => (
              <div key={reason.title} className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border/50">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <reason.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{reason.title}</h3>
                  <p className="text-sm text-muted-foreground">{reason.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2 card-luxury p-8">
              <h2 className="font-display text-2xl font-semibold mb-2">Send us a message</h2>
              <p className="text-muted-foreground mb-6">
                Fill out the form below and our team will respond within 24-48 business hours.
              </p>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      placeholder="John Smith"
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Company *</label>
                    <input
                      type="text"
                      placeholder="Your Company Ltd"
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Interest *</label>
                    <select className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors">
                      <option>Gold Products</option>
                      <option>Precious Stones</option>
                      <option>Both Gold & Stones</option>
                      <option>Partnership Inquiry</option>
                      <option>General Question</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Country *</label>
                    <input
                      type="text"
                      placeholder="Your country"
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message *</label>
                  <textarea
                    rows={5}
                    placeholder="Tell us about your requirements, expected volumes, and any specific questions..."
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none"
                  />
                </div>
                <div className="flex items-start gap-2">
                  <input type="checkbox" id="privacy" className="mt-1" />
                  <label htmlFor="privacy" className="text-sm text-muted-foreground">
                    I agree to the <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link> and 
                    consent to AurumNile processing my data for this inquiry.
                  </label>
                </div>
                <Button className="w-full bg-gradient-gold text-primary-foreground hover:opacity-90 py-6 text-base rounded-xl">
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  This form is for display purposes only. Please use the contact details provided to reach our team.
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
                  <p className="text-sm text-muted-foreground mb-4">{office.description}</p>
                  <div className="space-y-3 text-sm">
                    <p className="flex items-start gap-3 text-muted-foreground">
                      <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span>
                        {office.address}<br />
                        {office.addressLine2}
                      </span>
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
                  For international buyers, media inquiries, and partnership opportunities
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

      {/* FAQs */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Frequently Asked <span className="text-gradient-gold">Questions</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Quick answers to common questions about working with AurumNile.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {faqs.map((faq) => (
              <div key={faq.question} className="p-6 rounded-xl bg-card border border-border/50">
                <h3 className="font-semibold mb-2">{faq.question}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-muted-foreground mb-4">Have more questions?</p>
            <Link
              to="/compliance"
              className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
            >
              View our Compliance Documentation
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
