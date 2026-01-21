import { MapPin, Users, Leaf, CheckCircle2 } from 'lucide-react';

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

export const SourcingSection = () => {
  return (
    <section id="sourcing" className="section-padding">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-4">
            Responsible <span className="text-gradient-gold">Sourcing</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Our commitment to ethical mining practices sets the standard for responsible mineral sourcing in East Africa.
          </p>
        </div>

        {/* Regions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {regions.map((region) => (
            <div key={region.country} className="card-luxury p-8 relative overflow-hidden group">
              {/* Decorative */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{region.country}</h3>
                    <p className="text-sm text-muted-foreground">{region.city} Office</p>
                  </div>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {region.description}
                </p>

                <ul className="space-y-2">
                  {region.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Practices */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {practices.map((practice) => (
            <div
              key={practice.title}
              className="text-center p-8 rounded-xl bg-muted/30 border border-border/50 hover-lift"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <practice.icon className="w-8 h-8 text-primary" />
              </div>
              <h4 className="font-display text-xl font-semibold mb-3">{practice.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {practice.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
