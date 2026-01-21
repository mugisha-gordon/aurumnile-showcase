import { Target, Heart, Handshake, TrendingUp } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To be the most trusted source of ethically-sourced precious minerals from East Africa, connecting responsible mining communities with global markets.',
  },
  {
    icon: Heart,
    title: 'Our Values',
    description: 'Integrity, transparency, and sustainability guide every decision. We believe in creating value for all stakeholders—miners, communities, and buyers alike.',
  },
  {
    icon: Handshake,
    title: 'Our Partners',
    description: 'We work directly with licensed mining cooperatives, government agencies, and international certifiers to maintain the highest standards.',
  },
  {
    icon: TrendingUp,
    title: 'Our Vision',
    description: 'A future where East African minerals are synonymous with quality, ethics, and reliability in global precious metals markets.',
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-6">
              Building <span className="text-gradient-gold">Trust</span> Through Excellence
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              AurumNile was founded with a singular vision: to transform how the world sources precious minerals from East Africa. Based in Uganda and the Democratic Republic of Congo, we bridge the gap between local mining communities and international markets.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Our team combines decades of experience in mining, international trade, and regulatory compliance. We've built relationships with mining cooperatives, government ministries, and global buyers to create a supply chain that works for everyone.
            </p>
            <div className="flex items-center gap-8">
              <div>
                <p className="font-display text-4xl font-bold text-gradient-gold">10+</p>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="font-display text-4xl font-bold text-gradient-gold">50+</p>
                <p className="text-sm text-muted-foreground">Partner Mines</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="font-display text-4xl font-bold text-gradient-gold">100%</p>
                <p className="text-sm text-muted-foreground">Compliant</p>
              </div>
            </div>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="p-6 rounded-xl bg-muted/30 border border-border/50 hover-lift"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-display text-lg font-semibold mb-2">{value.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
