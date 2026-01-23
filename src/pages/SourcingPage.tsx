import { useState } from 'react';
import { MapPin, Users, Leaf, CheckCircle2, Globe, Heart, ShieldCheck, Sparkles, Mountain, Gem, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ImageLightbox, { ClickableImage } from '@/components/ImageLightbox';
import sourcingHeroImg from '@/assets/sourcing-hero.jpg';
import goldNuggetsImg from '@/assets/gold-nuggets.jpg';
import emeraldsImg from '@/assets/emeralds.jpg';

const regions = [
  {
    country: 'Uganda',
    city: 'Kampala',
    flag: '🇺🇬',
    description: 'Uganda represents one of Africa\'s most promising gold and gemstone regions. Our Kampala headquarters manages relationships with licensed mining cooperatives across the Karamoja and Busia gold fields, as well as sapphire deposits in the Elgon region.',
    longDescription: 'We work directly with over 30 licensed mining cooperatives, ensuring fair wages, safe working conditions, and environmental compliance. Our team conducts regular site visits and maintains close relationships with local mining authorities to ensure all operations meet national and international standards.',
    highlights: ['Licensed mining zones', 'Community partnerships', 'Environmental monitoring', 'Government approved'],
    stats: { mines: '30+', workers: '2,000+', years: '8' },
    color: 'from-yellow-500 to-amber-600',
  },
  {
    country: 'Democratic Republic of Congo',
    city: 'Goma',
    flag: '🇨🇩',
    description: 'The DRC holds some of the world\'s richest mineral deposits. Our Goma office specializes in conflict-free gold and emerald sourcing from the North and South Kivu provinces, with full supply chain traceability.',
    longDescription: 'Operating in the DRC requires exceptional due diligence. We\'ve invested heavily in our conflict-free verification systems, working with international monitors, local civil society organizations, and government agencies to ensure complete transparency from mine to export.',
    highlights: ['Conflict-free verified', 'Full traceability', 'OECD guidelines', 'International audited'],
    stats: { mines: '20+', workers: '1,500+', years: '6' },
    color: 'from-emerald-500 to-green-600',
  },
];

const practices = [
  {
    icon: Users,
    title: 'Community Empowerment',
    description: 'Direct partnerships with artisanal miners ensuring fair wages, safe working conditions, and community investment programs that support schools, healthcare, and local infrastructure.',
    emoji: '👥',
  },
  {
    icon: Leaf,
    title: 'Environmental Stewardship',
    description: 'Sustainable extraction methods that minimize environmental impact. We support land restoration projects and promote mercury-free gold processing techniques.',
    emoji: '🌿',
  },
  {
    icon: MapPin,
    title: 'Complete Traceability',
    description: 'Every mineral is tracked from mine to export with GPS-tagged source locations, chain of custody documentation, and independent third-party verification.',
    emoji: '📍',
  },
  {
    icon: ShieldCheck,
    title: 'Rigorous Due Diligence',
    description: 'Our five-step due diligence framework exceeds OECD requirements, including on-site inspections, community consultations, and conflict risk assessments.',
    emoji: '🛡️',
  },
];

const process = [
  {
    step: '01',
    title: 'Mine Identification',
    description: 'We identify and assess potential mining partners through site visits, community consultations, and license verification with government authorities.',
    icon: Mountain,
  },
  {
    step: '02',
    title: 'Due Diligence',
    description: 'Comprehensive background checks, conflict risk assessment, and verification of environmental and labor practices before partnership approval.',
    icon: ShieldCheck,
  },
  {
    step: '03',
    title: 'Partnership & Training',
    description: 'Formal partnership agreements with ongoing training on safety, environmental practices, and quality standards for mining cooperatives.',
    icon: Users,
  },
  {
    step: '04',
    title: 'Collection & Documentation',
    description: 'Minerals are collected with full documentation including weight, purity estimates, GPS coordinates, and chain of custody records.',
    icon: Gem,
  },
  {
    step: '05',
    title: 'Processing & Certification',
    description: 'Independent assay testing, gemological grading, and preparation of export documentation meeting international standards.',
    icon: CheckCircle2,
  },
  {
    step: '06',
    title: 'Export & Delivery',
    description: 'Secure, insured shipping with complete customs documentation, certificates of origin, and conflict-free certification.',
    icon: Globe,
  },
];

const SourcingPage = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState({ src: '', alt: '' });
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const openLightbox = (src: string, alt: string) => {
    setLightboxImage({ src, alt });
    setLightboxOpen(true);
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={sourcingHeroImg}
            alt="Artisanal mining in East Africa"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        {/* Floating particles */}
        <div className="absolute top-1/4 right-1/4 w-4 h-4 rounded-full bg-primary/60 animate-float" />
        <div className="absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-emerald-500/50 animate-float animation-delay-200" />
        <div className="absolute bottom-1/3 right-1/4 w-3 h-3 rounded-full bg-blue-500/40 animate-float animation-delay-400" />

        <div className="container-custom relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 backdrop-blur-sm animate-fade-in">
              <Globe className="w-4 h-4" />
              Ethical Supply Chain
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 opacity-0 animate-fade-in animation-delay-200">
              Responsible <span className="text-gradient-gold">Sourcing</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 opacity-0 animate-fade-in animation-delay-400">
              Our commitment to ethical mining practices sets the standard for responsible mineral 
              sourcing in East Africa. We believe that prosperity and ethics go hand in hand—our 
              supply chain proves it's possible to source exceptional minerals while uplifting 
              communities and protecting the environment.
            </p>
            <div className="flex flex-wrap gap-8 opacity-0 animate-fade-in animation-delay-400">
              {[
                { value: '50+', label: 'Partner Mines', icon: '⛏️' },
                { value: '3,500+', label: 'Workers Supported', icon: '👷' },
                { value: '100%', label: 'Traceable', icon: '🔍' },
              ].map((stat) => (
                <div key={stat.label} className="text-center group cursor-pointer">
                  <div className="text-2xl mb-1 group-hover:animate-bounce-subtle">{stat.icon}</div>
                  <p className="font-display text-3xl font-bold text-gradient-gold group-hover:scale-110 transition-transform">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="py-12 bg-muted/30">
        <div className="container-custom">
          <div className="flex items-center justify-center gap-8 flex-wrap">
            <div className="flex items-center gap-3 px-6 py-4 bg-card rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
              <span className="text-4xl group-hover:animate-wiggle">🌍</span>
              <div>
                <p className="font-semibold">East Africa Focus</p>
                <p className="text-sm text-muted-foreground">Uganda & DRC Operations</p>
              </div>
            </div>
            <ArrowRight className="w-6 h-6 text-muted-foreground hidden md:block" />
            <div className="flex items-center gap-3 px-6 py-4 bg-card rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
              <span className="text-4xl group-hover:animate-wiggle">🏭</span>
              <div>
                <p className="font-semibold">Processing Centers</p>
                <p className="text-sm text-muted-foreground">Kampala & Goma</p>
              </div>
            </div>
            <ArrowRight className="w-6 h-6 text-muted-foreground hidden md:block" />
            <div className="flex items-center gap-3 px-6 py-4 bg-card rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
              <span className="text-4xl group-hover:animate-wiggle">✈️</span>
              <div>
                <p className="font-semibold">Global Export</p>
                <p className="text-sm text-muted-foreground">20+ Countries Served</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regions */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <MapPin className="w-4 h-4" />
              Our Locations
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Our <span className="text-gradient-gold">Sourcing Regions</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We maintain permanent offices in both Uganda and the Democratic Republic of Congo, 
              with dedicated teams managing supplier relationships and quality control.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {regions.map((region) => (
              <div key={region.country} className="card-luxury p-8 relative overflow-hidden group hover-lift">
                {/* Decorative gradient */}
                <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl ${region.color} opacity-10 rounded-bl-full group-hover:w-48 group-hover:h-48 transition-all duration-500`} />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${region.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <span className="text-3xl">{region.flag}</span>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold">{region.country}</h3>
                      <p className="text-muted-foreground">{region.city} Office</p>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {region.description}
                  </p>
                  <p className="text-muted-foreground mb-6 leading-relaxed text-sm">
                    {region.longDescription}
                  </p>

                  <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-muted/50 rounded-xl">
                    {Object.entries(region.stats).map(([key, value]) => (
                      <div key={key} className="text-center group/stat cursor-pointer">
                        <p className="font-display text-xl font-bold text-primary group-hover/stat:scale-110 transition-transform">{value}</p>
                        <p className="text-xs text-muted-foreground capitalize">{key === 'years' ? 'Years Active' : key}</p>
                      </div>
                    ))}
                  </div>

                  <ul className="grid grid-cols-2 gap-3">
                    {region.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2 group/item cursor-pointer hover:text-primary transition-colors">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                        <span className="text-sm font-medium">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sourcing Process - Interactive Timeline */}
      <section className="section-padding bg-muted/30 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

        <div className="container-custom relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Step by Step
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Our <span className="text-gradient-gold">Sourcing Process</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From mine identification to final export, every step is designed to ensure 
              quality, traceability, and ethical compliance.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map((item, index) => (
              <div 
                key={item.step} 
                className={`relative p-6 rounded-2xl bg-card border transition-all duration-500 cursor-pointer group ${
                  activeStep === index 
                    ? 'border-primary shadow-lg shadow-primary/20 scale-105' 
                    : 'border-border/50 hover:border-primary/50'
                }`}
                onMouseEnter={() => setActiveStep(index)}
                onMouseLeave={() => setActiveStep(null)}
              >
                <div className={`absolute -top-3 -left-3 w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center text-primary-foreground font-bold text-sm shadow-lg group-hover:scale-110 transition-transform ${
                  activeStep === index ? 'animate-pulse-gold' : ''
                }`}>
                  {item.step}
                </div>
                <div className="pt-6">
                  <div className="flex items-center gap-3 mb-3">
                    <item.icon className={`w-5 h-5 transition-colors ${activeStep === index ? 'text-primary' : 'text-muted-foreground'}`} />
                    <h4 className="font-display text-lg font-semibold">{item.title}</h4>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
                
                {/* Connecting line */}
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border group-hover:bg-primary/50 transition-colors" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practices with Images */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Heart className="w-4 h-4" />
                Our Values
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
                Our <span className="text-gradient-gold">Ethical Practices</span>
              </h2>
              <p className="text-muted-foreground mb-8">
                We maintain the highest standards in ethical sourcing, ensuring every mineral 
                tells a story of responsible commerce and positive community impact.
              </p>
              <div className="space-y-4">
                {practices.map((practice, i) => (
                  <div
                    key={practice.title}
                    className="flex gap-4 p-5 rounded-xl bg-card border border-border/50 hover:border-primary/50 hover-lift group cursor-pointer transition-all duration-300"
                  >
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gradient-gold transition-all duration-300">
                      <span className="text-2xl group-hover:animate-bounce-subtle">{practice.emoji}</span>
                    </div>
                    <div>
                      <h4 className="font-display text-lg font-semibold mb-1 group-hover:text-primary transition-colors">{practice.title}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">{practice.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-gold opacity-10 blur-3xl rounded-full" />
              <div className="relative grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
                    <ClickableImage
                      src={goldNuggetsImg}
                      alt="Gold nuggets"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      onClick={() => openLightbox(goldNuggetsImg, 'Natural Gold Nuggets')}
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
                    <ClickableImage
                      src={emeraldsImg}
                      alt="Emeralds"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      onClick={() => openLightbox(emeraldsImg, 'Natural Emeralds')}
                    />
                  </div>
                  <div className="aspect-square rounded-2xl bg-gradient-gold p-6 flex flex-col justify-end shadow-xl">
                    <div className="text-4xl mb-2">🌱</div>
                    <p className="text-primary-foreground font-semibold">Sustainable</p>
                    <p className="text-primary-foreground/80 text-sm">Mining Practices</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="container-custom">
          <div className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-r from-card via-card to-card border border-primary/20 overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-primary blur-3xl animate-float" />
              <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-emerald-500 blur-3xl animate-float animation-delay-400" />
            </div>
            <div className="relative flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
                  <Sparkles className="w-4 h-4 animate-sparkle" />
                  Partnership Opportunities
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-semibold mb-4">
                  Partner With Us
                </h2>
                <p className="text-muted-foreground max-w-xl">
                  Whether you're a refinery, jewelry manufacturer, or investment firm, 
                  we offer reliable, ethical supply partnerships tailored to your needs.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-gold text-primary-foreground rounded-xl font-medium hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg shadow-primary/25 whitespace-nowrap"
              >
                <Heart className="w-5 h-5" />
                Become a Partner
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ImageLightbox
        src={lightboxImage.src}
        alt={lightboxImage.alt}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
};

export default SourcingPage;
