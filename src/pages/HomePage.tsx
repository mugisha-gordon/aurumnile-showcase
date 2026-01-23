import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Globe, Award, Sparkles, TrendingUp, Users, MapPin, ChevronRight, Star, Gem, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ImageLightbox, { ClickableImage } from '@/components/ImageLightbox';
import GoldRushGame from '@/components/GoldRushGame';
import heroImage from '@/assets/hero-gold.jpg';
import goldBarsImg from '@/assets/gold-bars.jpg';
import emeraldsImg from '@/assets/emeralds.jpg';
import sapphiresImg from '@/assets/sapphires.jpg';

const HomePage = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState({ src: '', alt: '' });

  const openLightbox = (src: string, alt: string) => {
    setLightboxImage({ src, alt });
    setLightboxOpen(true);
  };

  const stats = [
    { value: '15+', label: 'Years Experience', icon: TrendingUp },
    { value: '50+', label: 'Global Partners', icon: Users },
    { value: '2', label: 'Countries', icon: MapPin },
    { value: '100%', label: 'Conflict-Free', icon: Shield },
  ];

  const featuredProducts = [
    {
      name: 'Premium Gold Bars',
      description: 'LBMA-grade refined gold bars',
      image: goldBarsImg,
      link: '/products',
    },
    {
      name: 'Natural Emeralds',
      description: 'AAA-grade Congolese emeralds',
      image: emeraldsImg,
      link: '/products',
    },
    {
      name: 'Blue Sapphires',
      description: 'Fine quality Ugandan sapphires',
      image: sapphiresImg,
      link: '/products',
    },
  ];

  const testimonials = [
    {
      quote: "AurumNile has been our trusted partner for over 5 years. Their commitment to ethical sourcing and quality is unmatched in the industry.",
      author: "Jean-Pierre Laurent",
      role: "Procurement Director",
      company: "Swiss Refinery Group",
    },
    {
      quote: "The documentation and compliance standards AurumNile provides give us complete confidence in our supply chain integrity.",
      author: "Sarah Chen",
      role: "VP of Operations",
      company: "Asian Gold Exchange",
    },
    {
      quote: "Working with AurumNile has transformed how we source African gemstones. Professional, reliable, and always exceeding expectations.",
      author: "Marcus Thompson",
      role: "Chief Buyer",
      company: "European Gem Traders",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Premium gold bars and nuggets"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        {/* Floating decorative elements */}
        <div className="absolute top-1/4 right-1/4 w-4 h-4 rounded-full bg-primary/60 animate-float" />
        <div className="absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-primary/40 animate-float animation-delay-200" />
        <div className="absolute bottom-1/3 right-1/4 w-3 h-3 rounded-full bg-primary/50 animate-float animation-delay-400" />

        <div className="container-custom relative z-10 pt-24 md:pt-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-primary">Ethically Sourced from East Africa</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight mb-6 opacity-0 animate-fade-in animation-delay-200">
              Premium Gold &
              <span className="block text-gradient-gold">Precious Stones</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 opacity-0 animate-fade-in animation-delay-400">
              Export-grade minerals from Uganda and the Democratic Republic of Congo. 
              Fully compliant, conflict-free, and ready for international markets.
            </p>

            <div className="flex flex-col sm:flex-row items-start gap-4 mb-16 opacity-0 animate-fade-in animation-delay-400">
              <Button
                asChild
                size="lg"
                className="bg-gradient-gold text-primary-foreground hover:opacity-90 font-medium px-8 py-6 text-base rounded-xl shadow-lg shadow-primary/25 animate-pulse-gold"
              >
                <Link to="/products">
                  View Products
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="gold-border hover:bg-primary/5 font-medium px-8 py-6 text-base rounded-xl"
              >
                <Link to="/contact">
                  Contact Us
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-subtle">
          <span className="text-xs text-muted-foreground">Scroll to explore</span>
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-primary blur-3xl" />
        </div>
        <div className="container-custom relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="text-center p-6 rounded-xl bg-card/80 backdrop-blur-sm border border-border/50 hover-lift group"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="font-display text-3xl md:text-4xl font-bold text-gradient-gold mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Shield, title: 'Conflict-Free', desc: 'OECD compliant sourcing' },
              { icon: Globe, title: 'Export Ready', desc: 'International standards' },
              { icon: Award, title: 'Certified', desc: 'Full documentation' },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-6 rounded-xl bg-card border border-border/50 hover-lift group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gradient-gold group-hover:text-primary-foreground transition-all duration-300">
                  <item.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-lg">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-muted/20">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Featured Collection
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Discover Our <span className="text-gradient-gold">Premium Selection</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hand-selected minerals from East Africa's finest deposits, ready for international markets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product, i) => (
              <div
                key={i}
                className="group card-luxury overflow-hidden hover-lift"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <ClickableImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onClick={() => openLightbox(product.image, product.name)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{product.description}</p>
                  <Link
                    to={product.link}
                    className="inline-flex items-center text-primary hover:text-primary/80 font-medium text-sm group/link"
                  >
                    View Details
                    <ChevronRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button asChild variant="outline" className="gold-border">
              <Link to="/products">
                View All Products
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Game Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <Gem className="w-4 h-4" />
              Interactive Experience
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Try Your Luck at <span className="text-gradient-gold">Gold Mining</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experience the thrill of treasure hunting! Click to collect gold nuggets and precious gems in our mini-game.
            </p>
          </div>

          <GoldRushGame />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Crown className="w-4 h-4" />
                Why AurumNile
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
                Your Trusted Partner in <span className="text-gradient-gold">Precious Minerals</span>
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                AurumNile connects responsible mining communities in East Africa with international buyers. 
                We provide fully documented, conflict-free gold and gemstones ready for global markets.
              </p>
              
              <div className="space-y-4">
                {[
                  'Complete chain of custody documentation',
                  'OECD-aligned due diligence processes',
                  'Direct relationships with licensed mines',
                  'Secure, insured international shipping',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 group">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                      <div className="w-2 h-2 rounded-full bg-primary group-hover:bg-primary-foreground transition-colors" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 mt-8">
                <Button asChild variant="outline" className="gold-border">
                  <Link to="/sourcing">Learn About Our Sourcing</Link>
                </Button>
                <Button asChild variant="outline" className="gold-border">
                  <Link to="/compliance">View Compliance</Link>
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-gold opacity-10 blur-3xl rounded-full" />
              <div className="relative grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                    <ClickableImage
                      src={goldBarsImg}
                      alt="Gold bars"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      onClick={() => openLightbox(goldBarsImg, 'Premium Gold Bars')}
                    />
                  </div>
                  <div className="aspect-square rounded-2xl overflow-hidden">
                    <ClickableImage
                      src={sapphiresImg}
                      alt="Sapphires"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      onClick={() => openLightbox(sapphiresImg, 'Blue Sapphires')}
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="aspect-square rounded-2xl overflow-hidden">
                    <ClickableImage
                      src={emeraldsImg}
                      alt="Emeralds"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      onClick={() => openLightbox(emeraldsImg, 'Natural Emeralds')}
                    />
                  </div>
                  <div className="aspect-[3/4] rounded-2xl bg-gradient-gold p-6 flex flex-col justify-end">
                    <p className="font-display text-3xl font-bold text-primary-foreground mb-2">15+</p>
                    <p className="text-primary-foreground/80 text-sm">Years of Excellence in African Minerals Trade</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <Star className="w-4 h-4" />
              Client Stories
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Trusted by <span className="text-gradient-gold">Industry Leaders</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className="card-luxury p-8 hover-lift group"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="text-foreground leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center">
                    <span className="text-primary-foreground font-semibold">
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}, {testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="relative p-8 md:p-16 rounded-3xl bg-gradient-to-r from-card via-card to-card border border-primary/20 overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary blur-3xl" />
              <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-primary blur-3xl" />
            </div>
            <div className="relative text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 animate-sparkle" />
                Start Your Partnership
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
                Ready to Source <span className="text-gradient-gold">Premium Minerals</span>?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                Join our network of international buyers and gain access to East Africa's finest gold and precious stones. 
                Our team is ready to discuss your requirements.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-gold text-primary-foreground hover:opacity-90 font-medium px-8 rounded-xl"
                >
                  <Link to="/contact">
                    Contact Our Team
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="gold-border"
                >
                  <Link to="/about">
                    Learn More About Us
                  </Link>
                </Button>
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

export default HomePage;
