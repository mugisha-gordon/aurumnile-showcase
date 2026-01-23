import { useState } from 'react';
import { Target, Heart, Handshake, TrendingUp, Award, Users, Globe, Quote, ChevronRight, Sparkles, Star, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import ImageLightbox, { ClickableImage } from '@/components/ImageLightbox';
import aboutHeroImg from '@/assets/about-hero.jpg';
import goldBarsImg from '@/assets/gold-bars.jpg';
import sapphiresImg from '@/assets/sapphires.jpg';

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To be the most trusted source of ethically-sourced precious minerals from East Africa, connecting responsible mining communities with global markets while creating lasting positive impact.',
    emoji: '🎯',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    icon: Heart,
    title: 'Our Values',
    description: 'Integrity, transparency, and sustainability guide every decision. We believe in creating value for all stakeholders—miners, communities, buyers, and the environment alike.',
    emoji: '💖',
    color: 'from-pink-500 to-rose-600',
  },
  {
    icon: Handshake,
    title: 'Our Partners',
    description: 'We work directly with licensed mining cooperatives, government agencies, international certifiers, and industry bodies to maintain the highest standards in everything we do.',
    emoji: '🤝',
    color: 'from-emerald-500 to-green-600',
  },
  {
    icon: TrendingUp,
    title: 'Our Vision',
    description: 'A future where East African minerals are synonymous with quality, ethics, and reliability in global precious metals markets—setting the standard for responsible sourcing.',
    emoji: '📈',
    color: 'from-amber-500 to-orange-600',
  },
];

const stats = [
  { value: '15+', label: 'Years Experience', description: 'Decades of expertise in East African mineral trade', icon: '🏆' },
  { value: '50+', label: 'Partner Mines', description: 'Licensed mining cooperatives across Uganda & DRC', icon: '⛏️' },
  { value: '100%', label: 'Compliant', description: 'Full OECD and international regulatory compliance', icon: '✅' },
  { value: '20+', label: 'Countries Served', description: 'Global reach from Europe to Asia and Americas', icon: '🌍' },
];

const team = [
  {
    name: 'Executive Leadership',
    description: 'Our leadership team combines decades of experience in mining, international trade, finance, and regulatory compliance. With backgrounds spanning East African mining operations, European commodity trading, and international development, we bring a unique perspective to responsible mineral sourcing.',
    emoji: '👔',
  },
  {
    name: 'Regional Operations',
    description: 'Our teams in Kampala and Goma manage day-to-day relationships with mining cooperatives, quality control, and logistics. Many of our regional staff come from mining communities themselves, bringing invaluable local knowledge and trusted relationships.',
    emoji: '🏭',
  },
  {
    name: 'Compliance & Documentation',
    description: 'A dedicated compliance team ensures every transaction meets international standards. From due diligence assessments to export documentation, our specialists navigate complex regulatory requirements with precision.',
    emoji: '📋',
  },
];

const testimonials = [
  {
    quote: "AurumNile has been our trusted partner for East African gold sourcing for over five years. Their documentation is impeccable, and their commitment to ethical sourcing aligns perfectly with our corporate values.",
    author: "Jean-Pierre Laurent",
    role: "Procurement Director",
    company: "European Refinery Partner",
    rating: 5,
  },
  {
    quote: "What sets AurumNile apart is their deep understanding of both the local mining landscape and international compliance requirements. They make complex supply chains feel simple and trustworthy.",
    author: "Sarah Chen",
    role: "VP of Commodities",
    company: "International Trading House",
    rating: 5,
  },
];

const milestones = [
  { year: '2009', event: 'Founded in Kampala, Uganda', icon: '🚀' },
  { year: '2012', event: 'Expanded operations to DRC', icon: '🌍' },
  { year: '2015', event: 'Achieved OECD compliance', icon: '✅' },
  { year: '2018', event: 'Reached 50+ mining partners', icon: '🤝' },
  { year: '2022', event: 'Serving 20+ countries globally', icon: '🏆' },
  { year: '2024', event: 'Industry leadership recognition', icon: '⭐' },
];

const AboutPage = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState({ src: '', alt: '' });
  const [activeValue, setActiveValue] = useState<number | null>(null);

  const openLightbox = (src: string, alt: string) => {
    setLightboxImage({ src, alt });
    setLightboxOpen(true);
  };

  return (
    <div className="pt-20">
      {/* Hero Section with Image */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={aboutHeroImg}
            alt="AurumNile executive team meeting"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        {/* Floating elements */}
        <div className="absolute top-1/4 right-1/4 w-4 h-4 rounded-full bg-primary/60 animate-float" />
        <div className="absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-primary/40 animate-float animation-delay-200" />

        <div className="container-custom relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 backdrop-blur-sm animate-fade-in">
              <Award className="w-4 h-4" />
              Established Excellence
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 opacity-0 animate-fade-in animation-delay-200">
              Building <span className="text-gradient-gold">Trust</span> Through Excellence
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed opacity-0 animate-fade-in animation-delay-400">
              AurumNile was founded with a singular vision: to transform how the world sources 
              precious minerals from East Africa. We've built a company that proves ethical 
              business practices and commercial success go hand in hand.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 bg-muted/30 overflow-x-auto">
        <div className="container-custom">
          <div className="flex items-center gap-4 min-w-max pb-4">
            {milestones.map((milestone, i) => (
              <div 
                key={milestone.year}
                className="flex items-center gap-4 group cursor-pointer"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-card border border-border/50 flex items-center justify-center group-hover:bg-gradient-gold group-hover:border-primary transition-all duration-300 shadow-sm">
                    <span className="text-xl group-hover:animate-bounce-subtle">{milestone.icon}</span>
                  </div>
                  <div className="mt-2 text-center">
                    <p className="font-display font-bold text-primary">{milestone.year}</p>
                    <p className="text-xs text-muted-foreground max-w-[100px]">{milestone.event}</p>
                  </div>
                </div>
                {i < milestones.length - 1 && (
                  <div className="w-16 h-0.5 bg-border group-hover:bg-primary/50 transition-colors" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                Our Journey
              </div>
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
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div 
                  key={stat.label} 
                  className="card-luxury p-6 text-center hover-lift group cursor-pointer"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="text-3xl mb-2 group-hover:animate-bounce-subtle">{stat.icon}</div>
                  <p className="font-display text-3xl font-bold text-gradient-gold mb-2 group-hover:scale-110 transition-transform">{stat.value}</p>
                  <p className="font-semibold mb-1 text-sm">{stat.label}</p>
                  <p className="text-xs text-muted-foreground">{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values - Interactive Cards */}
      <section className="section-padding bg-muted/30 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

        <div className="container-custom relative">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <Heart className="w-4 h-4" />
              What Matters
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              What Drives <span className="text-gradient-gold">Us</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our values aren't just words on a wall—they're the principles that guide 
              every decision, every partnership, and every transaction.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, i) => (
              <div
                key={value.title}
                className="relative p-8 rounded-2xl bg-card border border-border/50 hover-lift group cursor-pointer overflow-hidden"
                onMouseEnter={() => setActiveValue(i)}
                onMouseLeave={() => setActiveValue(null)}
              >
                {/* Animated background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                      <span className="text-2xl">{value.emoji}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary transition-colors">{value.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <Users className="w-4 h-4" />
              The People
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Our <span className="text-gradient-gold">Team</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Behind AurumNile is a diverse team of professionals united by a shared commitment 
              to ethical mineral trade and regional development.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((dept, i) => (
              <div 
                key={dept.name} 
                className="p-6 rounded-2xl bg-card border border-border/50 hover-lift group cursor-pointer"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-16 h-16 rounded-full bg-gradient-gold flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <span className="text-3xl">{dept.emoji}</span>
                </div>
                <h3 className="font-display text-lg font-semibold mb-3 group-hover:text-primary transition-colors">{dept.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{dept.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-12">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden shadow-xl">
              <ClickableImage
                src={aboutHeroImg}
                alt="Team meeting"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                onClick={() => openLightbox(aboutHeroImg, 'AurumNile Team')}
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl aspect-square">
              <ClickableImage
                src={goldBarsImg}
                alt="Gold bars"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                onClick={() => openLightbox(goldBarsImg, 'Premium Gold Bars')}
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl aspect-square">
              <ClickableImage
                src={sapphiresImg}
                alt="Sapphires"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                onClick={() => openLightbox(sapphiresImg, 'Blue Sapphires')}
              />
            </div>
            <div className="rounded-2xl bg-gradient-gold p-6 flex flex-col justify-end shadow-xl aspect-square">
              <MapPin className="w-8 h-8 text-primary-foreground mb-2" />
              <p className="text-primary-foreground font-semibold">Uganda</p>
              <p className="text-primary-foreground/80 text-sm">Headquarters</p>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 p-6 flex flex-col justify-end shadow-xl aspect-square">
              <Globe className="w-8 h-8 text-white mb-2" />
              <p className="text-white font-semibold">DRC</p>
              <p className="text-white/80 text-sm">Regional Office</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <Star className="w-4 h-4" />
              Client Stories
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              What Our <span className="text-gradient-gold">Partners</span> Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="p-8 rounded-2xl bg-card border border-border/50 hover-lift relative overflow-hidden group">
                <Quote className="w-12 h-12 text-primary/10 absolute top-6 right-6 group-hover:text-primary/20 transition-colors" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                
                <p className="text-muted-foreground leading-relaxed mb-6 italic relative z-10">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center">
                    <span className="text-primary-foreground font-semibold">
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}, {testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="container-custom">
          <div className="relative p-8 md:p-16 rounded-3xl bg-gradient-to-r from-card via-card to-card border border-primary/20 overflow-hidden text-center">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-primary blur-3xl animate-float" />
              <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-primary blur-3xl animate-float animation-delay-400" />
            </div>
            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 animate-sparkle" />
                Join Us
              </div>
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
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-gold text-primary-foreground rounded-xl font-medium hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg shadow-primary/25"
                >
                  Contact Our Team
                  <ChevronRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-card border border-primary/30 text-foreground rounded-xl font-medium hover:bg-primary/5 transition-all duration-300"
                >
                  View Products
                </Link>
              </div>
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

export default AboutPage;
