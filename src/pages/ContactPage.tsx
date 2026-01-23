import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Globe, MessageSquare, Building, ChevronRight, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import contactHeroImg from '@/assets/contact-hero.jpg';

const offices = [
  {
    city: 'Kampala',
    country: 'Uganda',
    flag: '🇺🇬',
    address: 'Plot 45, Kira Road, Kamwokya',
    addressLine2: 'P.O. Box 12345, Kampala',
    phone: '+256 700 123 456',
    email: 'kampala@aurumnile.com',
    hours: 'Mon-Fri: 9:00 AM - 6:00 PM EAT',
    description: 'Our headquarters and primary operations center for Uganda-sourced minerals.',
    color: 'from-yellow-500 to-amber-600',
  },
  {
    city: 'Goma',
    country: 'Democratic Republic of Congo',
    flag: '🇨🇩',
    address: 'Avenue du Lac, Centre-Ville',
    addressLine2: 'Quartier Les Volcans',
    phone: '+243 970 123 456',
    email: 'goma@aurumnile.com',
    hours: 'Mon-Fri: 8:00 AM - 5:00 PM CAT',
    description: 'Regional office managing DRC sourcing operations and supplier relationships.',
    color: 'from-emerald-500 to-green-600',
  },
];

const contactReasons = [
  {
    icon: Globe,
    title: 'International Buyers',
    description: 'Inquiries about pricing, availability, and bulk orders for refineries, trading houses, and manufacturers.',
    emoji: '🌍',
  },
  {
    icon: Building,
    title: 'Partnership Inquiries',
    description: 'Explore long-term supply agreements, exclusive partnerships, or joint ventures.',
    emoji: '🤝',
  },
  {
    icon: MessageSquare,
    title: 'General Questions',
    description: 'Learn more about our sourcing practices, compliance standards, or request documentation.',
    emoji: '💬',
  },
];

const faqs = [
  {
    question: 'What is your minimum order quantity?',
    answer: 'Minimum orders vary by product. For gold, we typically work with orders of 1kg or more. For gemstones, minimum orders start at $10,000 in value. Contact us for specific requirements.',
    icon: '📦',
  },
  {
    question: 'How long does shipping take?',
    answer: 'Shipping times depend on destination and customs processing. Typical delivery to Europe is 5-7 business days, North America 7-10 days, and Asia 5-8 days after customs clearance.',
    icon: '✈️',
  },
  {
    question: 'Do you offer sample shipments?',
    answer: 'Yes, we can arrange sample shipments for qualified buyers. Samples are subject to standard documentation and shipping costs. Contact us to discuss your requirements.',
    icon: '🎁',
  },
  {
    question: 'What payment terms do you offer?',
    answer: 'We work with established buyers on customized payment terms including letters of credit, bank transfers, and escrow arrangements. New partnerships typically start with upfront payment.',
    icon: '💳',
  },
];

const ContactPage = () => {
  const [formFocused, setFormFocused] = useState<string | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="pt-20">
      {/* Hero Section with Image */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={contactHeroImg}
            alt="Business partnership and collaboration"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        {/* Floating elements */}
        <div className="absolute top-1/4 right-1/4 w-4 h-4 rounded-full bg-primary/60 animate-float" />
        <div className="absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-primary/40 animate-float animation-delay-200" />

        <div className="container-custom relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 backdrop-blur-sm animate-fade-in">
              <MessageSquare className="w-4 h-4" />
              Let's Connect
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 opacity-0 animate-fade-in animation-delay-200">
              Get in <span className="text-gradient-gold">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed opacity-0 animate-fade-in animation-delay-400">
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
            {contactReasons.map((reason, i) => (
              <div 
                key={reason.title} 
                className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/50 hover-lift group cursor-pointer transition-all duration-300"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gradient-gold transition-all duration-300">
                  <span className="text-2xl group-hover:animate-bounce-subtle">{reason.emoji}</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">{reason.title}</h3>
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
            <div className="lg:col-span-2 card-luxury p-8 relative overflow-hidden">
              {/* Decorative background */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
              
              <div className="relative">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-gradient-gold flex items-center justify-center">
                    <Send className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h2 className="font-display text-2xl font-semibold">Send us a message</h2>
                </div>
                <p className="text-muted-foreground mb-6">
                  Fill out the form below and our team will respond within 24-48 business hours.
                </p>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className={`transition-all duration-300 ${formFocused === 'name' ? 'scale-[1.02]' : ''}`}>
                      <label className="block text-sm font-medium mb-2">Full Name *</label>
                      <input
                        type="text"
                        placeholder="John Smith"
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300"
                        onFocus={() => setFormFocused('name')}
                        onBlur={() => setFormFocused(null)}
                      />
                    </div>
                    <div className={`transition-all duration-300 ${formFocused === 'company' ? 'scale-[1.02]' : ''}`}>
                      <label className="block text-sm font-medium mb-2">Company *</label>
                      <input
                        type="text"
                        placeholder="Your Company Ltd"
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300"
                        onFocus={() => setFormFocused('company')}
                        onBlur={() => setFormFocused(null)}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className={`transition-all duration-300 ${formFocused === 'email' ? 'scale-[1.02]' : ''}`}>
                      <label className="block text-sm font-medium mb-2">Email *</label>
                      <input
                        type="email"
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300"
                        onFocus={() => setFormFocused('email')}
                        onBlur={() => setFormFocused(null)}
                      />
                    </div>
                    <div className={`transition-all duration-300 ${formFocused === 'phone' ? 'scale-[1.02]' : ''}`}>
                      <label className="block text-sm font-medium mb-2">Phone</label>
                      <input
                        type="tel"
                        placeholder="+1 234 567 890"
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300"
                        onFocus={() => setFormFocused('phone')}
                        onBlur={() => setFormFocused(null)}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className={`transition-all duration-300 ${formFocused === 'interest' ? 'scale-[1.02]' : ''}`}>
                      <label className="block text-sm font-medium mb-2">Interest *</label>
                      <select 
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300"
                        onFocus={() => setFormFocused('interest')}
                        onBlur={() => setFormFocused(null)}
                      >
                        <option>Gold Products</option>
                        <option>Precious Stones</option>
                        <option>Both Gold & Stones</option>
                        <option>Partnership Inquiry</option>
                        <option>General Question</option>
                      </select>
                    </div>
                    <div className={`transition-all duration-300 ${formFocused === 'country' ? 'scale-[1.02]' : ''}`}>
                      <label className="block text-sm font-medium mb-2">Country *</label>
                      <input
                        type="text"
                        placeholder="Your country"
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300"
                        onFocus={() => setFormFocused('country')}
                        onBlur={() => setFormFocused(null)}
                      />
                    </div>
                  </div>
                  <div className={`transition-all duration-300 ${formFocused === 'message' ? 'scale-[1.01]' : ''}`}>
                    <label className="block text-sm font-medium mb-2">Message *</label>
                    <textarea
                      rows={5}
                      placeholder="Tell us about your requirements, expected volumes, and any specific questions..."
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 resize-none"
                      onFocus={() => setFormFocused('message')}
                      onBlur={() => setFormFocused(null)}
                    />
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-xl">
                    <input type="checkbox" id="privacy" className="mt-1 w-4 h-4 accent-primary" />
                    <label htmlFor="privacy" className="text-sm text-muted-foreground">
                      I agree to the <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link> and 
                      consent to AurumNile processing my data for this inquiry.
                    </label>
                  </div>
                  <Button className="w-full bg-gradient-gold text-primary-foreground hover:opacity-90 py-6 text-base rounded-xl shadow-lg shadow-primary/25 group">
                    <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
                    Send Message
                    <ArrowRight className="w-5 h-5 ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    This form is for display purposes only. Please use the contact details provided to reach our team.
                  </p>
                </form>
              </div>
            </div>

            {/* Office Locations */}
            <div className="space-y-6">
              {offices.map((office, i) => (
                <div 
                  key={office.city} 
                  className="card-luxury p-6 hover-lift group relative overflow-hidden"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  {/* Decorative gradient */}
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${office.color} opacity-10 rounded-bl-full group-hover:w-32 group-hover:h-32 transition-all duration-500`} />
                  
                  <div className="relative">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${office.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                        <span className="text-2xl">{office.flag}</span>
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold">{office.city}</h3>
                        <p className="text-sm text-muted-foreground">{office.country}</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">{office.description}</p>
                    <div className="space-y-3 text-sm">
                      <p className="flex items-start gap-3 text-muted-foreground group/item hover:text-foreground transition-colors cursor-pointer">
                        <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 group-hover/item:text-primary transition-colors" />
                        <span>
                          {office.address}<br />
                          {office.addressLine2}
                        </span>
                      </p>
                      <a href={`tel:${office.phone}`} className="flex items-center gap-3 group/item hover:text-primary transition-colors">
                        <Phone className="w-4 h-4 text-primary flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                        {office.phone}
                      </a>
                      <a href={`mailto:${office.email}`} className="flex items-center gap-3 group/item hover:text-primary transition-colors">
                        <Mail className="w-4 h-4 text-primary flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                        {office.email}
                      </a>
                      <p className="flex items-center gap-3 text-muted-foreground">
                        <Clock className="w-4 h-4 flex-shrink-0" />
                        {office.hours}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* General Contact */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 hover-lift group">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center group-hover:animate-pulse-gold">
                    <Sparkles className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-lg font-semibold">General Inquiries</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  For international buyers, media inquiries, and partnership opportunities
                </p>
                <a
                  href="mailto:info@aurumnile.com"
                  className="flex items-center gap-2 text-primary font-medium hover:underline group/link"
                >
                  <Mail className="w-4 h-4 group-hover/link:scale-110 transition-transform" />
                  info@aurumnile.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs - Accordion Style */}
      <section className="section-padding bg-muted/30 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

        <div className="container-custom relative">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <MessageSquare className="w-4 h-4" />
              Quick Answers
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Frequently Asked <span className="text-gradient-gold">Questions</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Quick answers to common questions about working with AurumNile.
            </p>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <div 
                key={faq.question} 
                className={`rounded-2xl bg-card border transition-all duration-300 overflow-hidden cursor-pointer ${
                  expandedFaq === i ? 'border-primary shadow-lg shadow-primary/10' : 'border-border/50 hover:border-primary/50'
                }`}
                onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
              >
                <div className="p-6 flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    expandedFaq === i ? 'bg-gradient-gold' : 'bg-muted'
                  }`}>
                    <span className="text-xl">{faq.icon}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-semibold transition-colors ${expandedFaq === i ? 'text-primary' : ''}`}>
                      {faq.question}
                    </h3>
                  </div>
                  <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${
                    expandedFaq === i ? 'rotate-90' : ''
                  }`} />
                </div>
                <div className={`overflow-hidden transition-all duration-300 ${
                  expandedFaq === i ? 'max-h-40 pb-6' : 'max-h-0'
                }`}>
                  <p className="px-6 pl-[4.5rem] text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-muted-foreground mb-4">Have more questions?</p>
            <Link
              to="/compliance"
              className="inline-flex items-center gap-2 text-primary font-medium hover:underline group"
            >
              View our Compliance Documentation
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-12">
        <div className="container-custom">
          <div className="relative h-[300px] rounded-2xl overflow-hidden bg-muted/50 border border-border/50 flex items-center justify-center group hover:border-primary/50 transition-colors">
            <div className="text-center">
              <div className="text-6xl mb-4 group-hover:animate-bounce-subtle">🗺️</div>
              <p className="text-muted-foreground">Interactive map coming soon</p>
              <p className="text-sm text-muted-foreground mt-2">Our offices in Kampala, Uganda & Goma, DRC</p>
            </div>
            {/* Decorative pins */}
            <div className="absolute top-1/3 left-1/3 w-4 h-4 bg-primary rounded-full animate-pulse shadow-lg" />
            <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-emerald-500 rounded-full animate-pulse shadow-lg animation-delay-200" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
