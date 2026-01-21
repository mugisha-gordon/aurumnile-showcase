import { MapPin, Users, Leaf, CheckCircle2 } from 'lucide-react';
import sourcingHeroImg from '@/assets/sourcing-hero.jpg';

const regions = [
  {
    country: 'Uganda',
    city: 'Kampala',
    description: 'Our operations in Uganda focus on gold and sapphire extraction from licensed mining zones, supporting local communities through fair employment.',
    highlights: ['Licensed mining zones', 'Community partnerships', 'Environmental monitoring'],
  },
  {
    country: 'Democratic Republic of Congo',
    city: 'Goma',
    description: 'In the DRC, we source gold, emeralds, and other precious minerals through verified conflict-free supply chains with full traceability.',
    highlights: ['Conflict-free verified', 'Full traceability', 'OECD guidelines'],
  },
];

const practices = [
  {
    icon: Users,
    title: 'Community Support',
    description: 'Direct partnerships with artisanal miners ensuring fair wages and safe working conditions.',
  },
  {
    icon: Leaf,
    title: 'Environmental Care',
    description: 'Sustainable extraction methods that minimize environmental impact and support land restoration.',
  },
  {
    icon: MapPin,
    title: 'Full Traceability',
    description: 'Every mineral is tracked from mine to export with complete documentation chain.',
  },
];

const SourcingPage = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0">
          <img
            src={sourcingHeroImg}
            alt="Artisanal mining in East Africa"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
              Responsible <span className="text-gradient-gold">Sourcing</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Our commitment to ethical mining practices sets the standard for responsible mineral sourcing in East Africa.
            </p>
          </div>
        </div>
      </section>

      {/* Regions */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-center mb-12">
            Our <span className="text-gradient-gold">Regions</span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {regions.map((region) => (
              <div key={region.country} className="card-luxury p-8 relative overflow-hidden group">
                {/* Decorative */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-14 h-14 rounded-full bg-gradient-gold flex items-center justify-center">
                      <MapPin className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold">{region.country}</h3>
                      <p className="text-sm text-muted-foreground">{region.city} Office</p>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {region.description}
                  </p>

                  <ul className="space-y-3">
                    {region.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="font-medium">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practices */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-center mb-4">
            Our <span className="text-gradient-gold">Practices</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            We maintain the highest standards in ethical sourcing, ensuring every mineral tells a story of responsible commerce.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {practices.map((practice) => (
              <div
                key={practice.title}
                className="text-center p-8 rounded-xl bg-card border border-border/50 hover-lift"
              >
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <practice.icon className="w-10 h-10 text-primary" />
                </div>
                <h4 className="font-display text-xl font-semibold mb-3">{practice.title}</h4>
                <p className="text-muted-foreground leading-relaxed">
                  {practice.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SourcingPage;
