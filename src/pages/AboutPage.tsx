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

const stats = [
  { value: '10+', label: 'Years Experience' },
  { value: '50+', label: 'Partner Mines' },
  { value: '100%', label: 'Compliant' },
  { value: '20+', label: 'Countries Served' },
];

const AboutPage = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-hero">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
              Building <span className="text-gradient-gold">Trust</span> Through Excellence
            </h1>
            <p className="text-lg text-muted-foreground">
              AurumNile was founded with a singular vision: to transform how the world sources precious minerals from East Africa.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
                Our <span className="text-gradient-gold">Story</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Based in Uganda and the Democratic Republic of Congo, AurumNile bridges the gap between local mining communities and international markets. We understand the unique challenges and opportunities in East African mineral sourcing.
                </p>
                <p>
                  Our team combines decades of experience in mining, international trade, and regulatory compliance. We've built relationships with mining cooperatives, government ministries, and global buyers to create a supply chain that works for everyone.
                </p>
                <p>
                  From the mines of Kampala to the gemstone deposits of Goma, we ensure every mineral is sourced responsibly, documented thoroughly, and delivered with the highest standards of quality and ethics.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="card-luxury p-6 text-center">
                  <p className="font-display text-4xl font-bold text-gradient-gold mb-2">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-center mb-12">
            What Drives <span className="text-gradient-gold">Us</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="p-8 rounded-xl bg-card border border-border/50 hover-lift"
              >
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
