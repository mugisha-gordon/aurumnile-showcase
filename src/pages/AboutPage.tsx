import { Target, Heart, Handshake, TrendingUp, Award, Users, Globe, Shield, Quote, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import aboutHeroImg from '@/assets/about-hero.jpg';

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To be the most trusted source of ethically-sourced precious minerals from East Africa, connecting responsible mining communities with global markets while creating lasting positive impact.',
  },
  {
    icon: Heart,
    title: 'Our Values',
    description: 'Integrity, transparency, and sustainability guide every decision. We believe in creating value for all stakeholders—miners, communities, buyers, and the environment alike.',
  },
  {
    icon: Handshake,
    title: 'Our Partners',
    description: 'We work directly with licensed mining cooperatives, government agencies, international certifiers, and industry bodies to maintain the highest standards in everything we do.',
  },
  {
    icon: TrendingUp,
    title: 'Our Vision',
    description: 'A future where East African minerals are synonymous with quality, ethics, and reliability in global precious metals markets—setting the standard for responsible sourcing.',
  },
];

const stats = [
  { value: '10+', label: 'Years Experience', description: 'Decades of expertise in East African mineral trade' },
  { value: '50+', label: 'Partner Mines', description: 'Licensed mining cooperatives across Uganda & DRC' },
  { value: '100%', label: 'Compliant', description: 'Full OECD and international regulatory compliance' },
  { value: '20+', label: 'Countries Served', description: 'Global reach from Europe to Asia and Americas' },
];

const team = [
  {
    name: 'Executive Leadership',
    description: 'Our leadership team combines decades of experience in mining, international trade, finance, and regulatory compliance. With backgrounds spanning East African mining operations, European commodity trading, and international development, we bring a unique perspective to responsible mineral sourcing.',
  },
  {
    name: 'Regional Operations',
    description: 'Our teams in Kampala and Goma manage day-to-day relationships with mining cooperatives, quality control, and logistics. Many of our regional staff come from mining communities themselves, bringing invaluable local knowledge and trusted relationships.',
  },
  {
    name: 'Compliance & Documentation',
    description: 'A dedicated compliance team ensures every transaction meets international standards. From due diligence assessments to export documentation, our specialists navigate complex regulatory requirements with precision.',
  },
];

const testimonials = [
  {
    quote: "AurumNile has been our trusted partner for East African gold sourcing for over five years. Their documentation is impeccable, and their commitment to ethical sourcing aligns perfectly with our corporate values.",
    author: "European Refinery Partner",
    role: "Procurement Director",
  },
  {
    quote: "What sets AurumNile apart is their deep understanding of both the local mining landscape and international compliance requirements. They make complex supply chains feel simple and trustworthy.",
    author: "International Trading House",
    role: "VP of Commodities",
  },
];

const AboutPage = () => {
  return (
    <div className="pt-20">
      {/* Hero Section with Image */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center">
        <div className="absolute inset-0">
          <img
            src={aboutHeroImg}
            alt="AurumNile executive team meeting"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 backdrop-blur-sm">
              <Award className="w-4 h-4" />
              Established Excellence
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
              Building <span className="text-gradient-gold">Trust</span> Through Excellence
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              AurumNile was founded with a singular vision: to transform how the world sources 
              precious minerals from East Africa. We've built a company that proves ethical 
              business practices and commercial success go hand in hand.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
                Our <span className="text-gradient-gold">Story</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Based in Uganda and the Democratic Republic of Congo, AurumNile bridges the gap 
                  between local mining communities and international markets. We understand the 
                  unique challenges and opportunities in East African mineral sourcing because 
                  we've spent over a decade building relationships on the ground.
                </p>
                <p>
                  Our founders recognized that the region's incredible mineral wealth was often 
                  undervalued in global markets due to concerns about sourcing ethics and supply 
                  chain transparency. We set out to change that narrative by building a company 
                  that could deliver both exceptional quality and unimpeachable ethics.
                </p>
                <p>
                  Today, we work with over 50 licensed mining cooperatives, supporting thousands 
                  of artisanal miners and their families. Our team combines local expertise with 
                  international standards, creating a supply chain that works for everyone—from 
                  the miners in Karamoja to refineries in Zurich.
                </p>
                <p>
                  From the gold fields of Uganda to the emerald deposits of the DRC, we ensure 
                  every mineral is sourced responsibly, documented thoroughly, and delivered 
                  with the highest standards of quality and ethics.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="card-luxury p-6 text-center hover-lift">
                  <p className="font-display text-4xl font-bold text-gradient-gold mb-2">{stat.value}</p>
                  <p className="font-semibold mb-1">{stat.label}</p>
                  <p className="text-xs text-muted-foreground">{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              What Drives <span className="text-gradient-gold">Us</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our values aren't just words on a wall—they're the principles that guide 
              every decision, every partnership, and every transaction.
            </p>
          </div>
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

      {/* Team */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Our <span className="text-gradient-gold">Team</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Behind AurumNile is a diverse team of professionals united by a shared commitment 
              to ethical mineral trade and regional development.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((dept) => (
              <div key={dept.name} className="p-6 rounded-xl bg-card border border-border/50 hover-lift">
                <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-3">{dept.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{dept.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              What Our <span className="text-gradient-gold">Partners</span> Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="p-8 rounded-xl bg-card border border-border/50 relative">
                <Quote className="w-10 h-10 text-primary/20 absolute top-6 right-6" />
                <p className="text-muted-foreground leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
            Ready to Work With <span className="text-gradient-gold">Us</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Whether you're seeking a reliable supplier, exploring partnership opportunities, 
            or simply want to learn more about ethical mineral sourcing in East Africa, 
            we'd love to hear from you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-gold text-primary-foreground rounded-xl font-medium hover:opacity-90 transition-opacity"
            >
              Contact Our Team
              <ChevronRight className="w-5 h-5" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-4 bg-card border border-primary/30 text-foreground rounded-xl font-medium hover:bg-primary/5 transition-colors"
            >
              View Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
