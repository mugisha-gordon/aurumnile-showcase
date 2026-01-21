import { MapPin, Users, Leaf, CheckCircle2, Globe, Heart, ShieldCheck, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import sourcingHeroImg from '@/assets/sourcing-hero.jpg';

const regions = [
  {
    country: 'Uganda',
    city: 'Kampala',
    description: 'Uganda represents one of Africa\'s most promising gold and gemstone regions. Our Kampala headquarters manages relationships with licensed mining cooperatives across the Karamoja and Busia gold fields, as well as sapphire deposits in the Elgon region.',
    longDescription: 'We work directly with over 30 licensed mining cooperatives, ensuring fair wages, safe working conditions, and environmental compliance. Our team conducts regular site visits and maintains close relationships with local mining authorities to ensure all operations meet national and international standards.',
    highlights: ['Licensed mining zones', 'Community partnerships', 'Environmental monitoring', 'Government approved'],
    stats: { mines: '30+', workers: '2,000+', years: '8' },
  },
  {
    country: 'Democratic Republic of Congo',
    city: 'Goma',
    description: 'The DRC holds some of the world\'s richest mineral deposits. Our Goma office specializes in conflict-free gold and emerald sourcing from the North and South Kivu provinces, with full supply chain traceability.',
    longDescription: 'Operating in the DRC requires exceptional due diligence. We\'ve invested heavily in our conflict-free verification systems, working with international monitors, local civil society organizations, and government agencies to ensure complete transparency from mine to export.',
    highlights: ['Conflict-free verified', 'Full traceability', 'OECD guidelines', 'International audited'],
    stats: { mines: '20+', workers: '1,500+', years: '6' },
  },
];

const practices = [
  {
    icon: Users,
    title: 'Community Empowerment',
    description: 'Direct partnerships with artisanal miners ensuring fair wages, safe working conditions, and community investment programs that support schools, healthcare, and local infrastructure.',
  },
  {
    icon: Leaf,
    title: 'Environmental Stewardship',
    description: 'Sustainable extraction methods that minimize environmental impact. We support land restoration projects and promote mercury-free gold processing techniques.',
  },
  {
    icon: MapPin,
    title: 'Complete Traceability',
    description: 'Every mineral is tracked from mine to export with GPS-tagged source locations, chain of custody documentation, and independent third-party verification.',
  },
  {
    icon: ShieldCheck,
    title: 'Rigorous Due Diligence',
    description: 'Our five-step due diligence framework exceeds OECD requirements, including on-site inspections, community consultations, and conflict risk assessments.',
  },
];

const process = [
  {
    step: '01',
    title: 'Mine Identification',
    description: 'We identify and assess potential mining partners through site visits, community consultations, and license verification with government authorities.',
  },
  {
    step: '02',
    title: 'Due Diligence',
    description: 'Comprehensive background checks, conflict risk assessment, and verification of environmental and labor practices before partnership approval.',
  },
  {
    step: '03',
    title: 'Partnership & Training',
    description: 'Formal partnership agreements with ongoing training on safety, environmental practices, and quality standards for mining cooperatives.',
  },
  {
    step: '04',
    title: 'Collection & Documentation',
    description: 'Minerals are collected with full documentation including weight, purity estimates, GPS coordinates, and chain of custody records.',
  },
  {
    step: '05',
    title: 'Processing & Certification',
    description: 'Independent assay testing, gemological grading, and preparation of export documentation meeting international standards.',
  },
  {
    step: '06',
    title: 'Export & Delivery',
    description: 'Secure, insured shipping with complete customs documentation, certificates of origin, and conflict-free certification.',
  },
];

const SourcingPage = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center">
        <div className="absolute inset-0">
          <img
            src={sourcingHeroImg}
            alt="Artisanal mining in East Africa"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 backdrop-blur-sm">
              <Globe className="w-4 h-4" />
              Ethical Supply Chain
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
              Responsible <span className="text-gradient-gold">Sourcing</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Our commitment to ethical mining practices sets the standard for responsible mineral 
              sourcing in East Africa. We believe that prosperity and ethics go hand in hand—our 
              supply chain proves it's possible to source exceptional minerals while uplifting 
              communities and protecting the environment.
            </p>
            <div className="flex flex-wrap gap-6">
              <div className="text-center">
                <p className="font-display text-3xl font-bold text-gradient-gold">50+</p>
                <p className="text-sm text-muted-foreground">Partner Mines</p>
              </div>
              <div className="text-center">
                <p className="font-display text-3xl font-bold text-gradient-gold">3,500+</p>
                <p className="text-sm text-muted-foreground">Workers Supported</p>
              </div>
              <div className="text-center">
                <p className="font-display text-3xl font-bold text-gradient-gold">100%</p>
                <p className="text-sm text-muted-foreground">Traceable</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regions */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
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
              <div key={region.country} className="card-luxury p-8 relative overflow-hidden group">
                {/* Decorative */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-gold flex items-center justify-center">
                      <MapPin className="w-8 h-8 text-primary-foreground" />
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

                  <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-muted/50 rounded-lg">
                    <div className="text-center">
                      <p className="font-display text-xl font-bold text-primary">{region.stats.mines}</p>
                      <p className="text-xs text-muted-foreground">Partner Mines</p>
                    </div>
                    <div className="text-center">
                      <p className="font-display text-xl font-bold text-primary">{region.stats.workers}</p>
                      <p className="text-xs text-muted-foreground">Workers</p>
                    </div>
                    <div className="text-center">
                      <p className="font-display text-xl font-bold text-primary">{region.stats.years} yrs</p>
                      <p className="text-xs text-muted-foreground">Operations</p>
                    </div>
                  </div>

                  <ul className="grid grid-cols-2 gap-3">
                    {region.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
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

      {/* Sourcing Process */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="text-center mb-16">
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
              <div key={item.step} className="relative p-6 rounded-xl bg-card border border-border/50 hover-lift group">
                <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center text-primary-foreground font-bold text-sm">
                  {item.step}
                </div>
                <div className="pt-4">
                  <h4 className="font-display text-lg font-semibold mb-2">{item.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practices */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Our <span className="text-gradient-gold">Ethical Practices</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We maintain the highest standards in ethical sourcing, ensuring every mineral 
              tells a story of responsible commerce and positive community impact.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {practices.map((practice) => (
              <div
                key={practice.title}
                className="flex gap-6 p-6 rounded-xl bg-card border border-border/50 hover-lift"
              >
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <practice.icon className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h4 className="font-display text-xl font-semibold mb-2">{practice.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{practice.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="container-custom">
          <div className="p-8 md:p-12 rounded-2xl bg-gradient-to-r from-card via-card to-card border border-primary/20 gold-glow">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1 text-center lg:text-left">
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
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-gold text-primary-foreground rounded-xl font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <Heart className="w-5 h-5" />
                Become a Partner
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SourcingPage;
