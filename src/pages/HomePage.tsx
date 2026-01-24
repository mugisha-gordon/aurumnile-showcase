import { useState, memo, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Globe, Award, Sparkles, TrendingUp, Users, MapPin, ChevronRight, Star, Gem, Crown, Zap, Heart, Diamond } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ImageLightbox, { ClickableImage } from '@/components/ImageLightbox';
import { FloatingParticles, GlowOrb, GradientMesh, SparkleEffect, AnimatedBorder } from '@/components/effects';
import heroImage from '@/assets/hero-gold.jpg';
import goldBarsImg from '@/assets/gold-bars.jpg';
import emeraldsImg from '@/assets/emeralds.jpg';
import sapphiresImg from '@/assets/sapphires.jpg';

// Lazy load the game for performance
const GoldRushGame = lazy(() => import('@/components/GoldRushGame'));

// Memoized stat card for performance
const StatCard = memo(({ stat, index }: { stat: { value: string; label: string; icon: any }; index: number }) => (
  <div
    className="text-center p-6 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 hover-lift group tap-highlight tap-scale relative overflow-hidden"
    style={{ animationDelay: `${index * 100}ms` }}
  >
    <GradientMesh variant="card" />
    <div className="relative z-10">
      <div className="w-14 h-14 rounded-2xl bg-gradient-gold flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-primary/20">
        <stat.icon className="w-7 h-7 text-primary-foreground" />
      </div>
      <p className="font-display text-4xl md:text-5xl font-bold text-gradient-gold mb-2">{stat.value}</p>
      <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
    </div>
  </div>
));
StatCard.displayName = 'StatCard';

// Memoized product card
const ProductCard = memo(({ product, onImageClick }: { product: any; onImageClick: (src: string, alt: string) => void }) => (
  <AnimatedBorder>
    <div className="group card-luxury overflow-hidden hover-lift tap-highlight relative">
      <div className="aspect-[4/3] overflow-hidden relative">
        <ClickableImage
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          onClick={() => onImageClick(product.image, product.name)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent pointer-events-none" />
        <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Sparkles className="w-5 h-5 text-primary" />
        </div>
      </div>
      <div className="p-6 relative">
        <SparkleEffect count={4} />
        <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
        <p className="text-muted-foreground text-sm mb-4">{product.description}</p>
        <Link
          to={product.link}
          className="inline-flex items-center text-primary hover:text-primary/80 font-medium text-sm group/link"
        >
          View Details
          <ChevronRight className="w-4 h-4 ml-1 group-hover/link:translate-x-2 transition-transform duration-300" />
        </Link>
      </div>
    </div>
  </AnimatedBorder>
));
ProductCard.displayName = 'ProductCard';

// Memoized testimonial card
const TestimonialCard = memo(({ testimonial, index }: { testimonial: any; index: number }) => (
  <div
    className="card-luxury p-8 hover-lift group relative overflow-hidden tap-highlight"
    style={{ animationDelay: `${index * 150}ms` }}
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
    <div className="relative z-10">
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, j) => (
          <Star key={j} className="w-5 h-5 fill-primary text-primary" />
        ))}
      </div>
      <blockquote className="text-foreground leading-relaxed mb-6 italic text-lg">
        "{testimonial.quote}"
      </blockquote>
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-gradient-gold flex items-center justify-center shadow-lg shadow-primary/25">
          <span className="text-primary-foreground font-bold text-lg">
            {testimonial.author.split(' ').map((n: string) => n[0]).join('')}
          </span>
        </div>
        <div>
          <p className="font-semibold text-foreground">{testimonial.author}</p>
          <p className="text-sm text-muted-foreground">{testimonial.role}, {testimonial.company}</p>
        </div>
      </div>
    </div>
  </div>
));
TestimonialCard.displayName = 'TestimonialCard';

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
    { name: 'Premium Gold Bars', description: 'LBMA-grade refined gold bars with full certification', image: goldBarsImg, link: '/products' },
    { name: 'Natural Emeralds', description: 'AAA-grade Congolese emeralds, ethically sourced', image: emeraldsImg, link: '/products' },
    { name: 'Blue Sapphires', description: 'Fine quality Ugandan sapphires, expertly cut', image: sapphiresImg, link: '/products' },
  ];

  const testimonials = [
    { quote: "AurumNile has been our trusted partner for over 5 years. Their commitment to ethical sourcing and quality is unmatched in the industry.", author: "Jean-Pierre Laurent", role: "Procurement Director", company: "Swiss Refinery Group" },
    { quote: "The documentation and compliance standards AurumNile provides give us complete confidence in our supply chain integrity.", author: "Sarah Chen", role: "VP of Operations", company: "Asian Gold Exchange" },
    { quote: "Working with AurumNile has transformed how we source African gemstones. Professional, reliable, and always exceeding expectations.", author: "Marcus Thompson", role: "Chief Buyer", company: "European Gem Traders" },
  ];

  const trustFeatures = [
    { icon: Shield, title: 'Conflict-Free', desc: 'OECD compliant sourcing', color: 'from-primary to-gold-dark' },
    { icon: Globe, title: 'Export Ready', desc: 'International standards', color: 'from-primary to-gold-light' },
    { icon: Award, title: 'Certified', desc: 'Full documentation', color: 'from-gold-light to-primary' },
  ];

  const whyChooseFeatures = [
    { icon: Zap, text: 'Complete chain of custody documentation' },
    { icon: Heart, text: 'OECD-aligned due diligence processes' },
    { icon: Diamond, text: 'Direct relationships with licensed mines' },
    { icon: Shield, text: 'Secure, insured international shipping' },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Premium gold bars and nuggets"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
        </div>

        {/* Animated background effects */}
        <GradientMesh variant="hero" />
        <FloatingParticles count={15} />
        
        {/* Decorative morphing shapes */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-morph will-change-transform" />
        <div className="absolute bottom-1/4 right-1/3 w-48 h-48 bg-primary/15 rounded-full blur-2xl animate-morph will-change-transform" style={{ animationDelay: '-4s' }} />

        <div className="container-custom relative z-10 pt-24 md:pt-32">
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/15 border border-primary/30 mb-8 animate-fade-in backdrop-blur-md shadow-lg shadow-primary/10">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
              <span className="text-sm font-semibold text-primary">Ethically Sourced from East Africa</span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.9] mb-8 opacity-0 animate-fade-in animation-delay-200">
              Premium Gold &
              <span className="block shimmer-text mt-2">Precious Stones</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-12 opacity-0 animate-fade-in animation-delay-400 leading-relaxed">
              Export-grade minerals from Uganda and the Democratic Republic of Congo. 
              Fully compliant, conflict-free, and ready for international markets.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start gap-4 mb-16 opacity-0 animate-fade-in animation-delay-400">
              <Button
                asChild
                size="lg"
                className="bg-gradient-gold text-primary-foreground hover:opacity-90 font-semibold px-10 py-7 text-lg rounded-2xl shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all duration-300 hover:scale-105 tap-highlight tap-scale group"
              >
                <Link to="/products">
                  View Products
                  <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="gold-border hover:bg-primary/10 font-semibold px-10 py-7 text-lg rounded-2xl backdrop-blur-sm tap-highlight tap-scale"
              >
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>

            {/* Quick stats preview */}
            <div className="flex flex-wrap gap-8 opacity-0 animate-fade-in animation-delay-400">
              {[{ value: '15+', label: 'Years' }, { value: '50+', label: 'Partners' }, { value: '100%', label: 'Compliant' }].map((item, i) => (
                <div key={i} className="text-center">
                  <p className="font-display text-2xl font-bold text-primary">{item.value}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <span className="text-xs text-muted-foreground uppercase tracking-widest font-medium">Scroll to explore</span>
          <div className="w-7 h-12 rounded-full border-2 border-primary/30 flex items-start justify-center p-2 relative overflow-hidden">
            <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
            <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <GlowOrb color="gold" size="lg" position={{ top: '20%', left: '10%' }} />
          <GlowOrb color="gold" size="md" position={{ bottom: '10%', right: '15%' }} />
        </div>
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, i) => (
              <StatCard key={i} stat={stat} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20 relative">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {trustFeatures.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-5 p-7 rounded-2xl bg-card border border-border/50 hover-lift group cursor-pointer tap-highlight relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <item.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="relative z-10">
                  <p className="font-semibold text-foreground text-xl mb-1">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-muted/20 relative overflow-hidden">
        <GlowOrb color="gold" size="xl" position={{ top: '50%', left: '0%' }} blur="heavy" />
        <div className="container-custom relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4" />
              Featured Collection
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Discover Our <span className="shimmer-text">Premium Selection</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Hand-selected minerals from East Africa's finest deposits, ready for international markets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product, i) => (
              <ProductCard key={i} product={product} onImageClick={openLightbox} />
            ))}
          </div>

          <div className="text-center mt-14">
            <Button asChild variant="outline" size="lg" className="gold-border rounded-xl tap-highlight tap-scale">
              <Link to="/products">
                View All Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Game Section - Lazy loaded */}
      <section className="section-padding relative overflow-hidden">
        <FloatingParticles count={10} />
        <div className="container-custom relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
              <Gem className="w-4 h-4" />
              Interactive Experience
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Try Your Luck at <span className="shimmer-text">Gold Mining</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Experience the thrill of treasure hunting! Click to collect gold nuggets and precious gems in our mini-game.
            </p>
          </div>

          <Suspense fallback={
            <div className="max-w-4xl mx-auto h-[400px] rounded-xl bg-card animate-pulse flex items-center justify-center">
              <div className="text-muted-foreground">Loading game...</div>
            </div>
          }>
            <GoldRushGame />
          </Suspense>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-muted/30 relative overflow-hidden">
        <GradientMesh variant="section" />
        <div className="container-custom relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-8">
                <Crown className="w-4 h-4" />
                Why AurumNile
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Your Trusted Partner in <span className="shimmer-text">Precious Minerals</span>
              </h2>
              <p className="text-muted-foreground mb-10 text-lg leading-relaxed">
                AurumNile connects responsible mining communities in East Africa with international buyers. 
                We provide fully documented, conflict-free gold and gemstones ready for global markets.
              </p>
              
              <div className="space-y-5">
                {whyChooseFeatures.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-gradient-gold transition-all duration-300 shadow-lg shadow-primary/10">
                      <item.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <span className="text-foreground text-lg font-medium">{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 mt-10">
                <Button asChild variant="outline" className="gold-border rounded-xl tap-highlight tap-scale">
                  <Link to="/sourcing">Learn About Our Sourcing</Link>
                </Button>
                <Button asChild variant="outline" className="gold-border rounded-xl tap-highlight tap-scale">
                  <Link to="/compliance">View Compliance</Link>
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-8 bg-gradient-gold opacity-10 blur-3xl rounded-full animate-glow-pulse" />
              <div className="relative grid grid-cols-2 gap-5">
                <div className="space-y-5">
                  <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl shadow-primary/20">
                    <ClickableImage
                      src={goldBarsImg}
                      alt="Gold bars"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      onClick={() => openLightbox(goldBarsImg, 'Premium Gold Bars')}
                    />
                  </div>
                  <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl shadow-primary/20">
                    <ClickableImage
                      src={sapphiresImg}
                      alt="Sapphires"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      onClick={() => openLightbox(sapphiresImg, 'Blue Sapphires')}
                    />
                  </div>
                </div>
                <div className="space-y-5 pt-10">
                  <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl shadow-primary/20">
                    <ClickableImage
                      src={emeraldsImg}
                      alt="Emeralds"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      onClick={() => openLightbox(emeraldsImg, 'Natural Emeralds')}
                    />
                  </div>
                  <div className="aspect-[3/4] rounded-3xl bg-gradient-gold p-8 flex flex-col justify-end relative overflow-hidden shadow-2xl">
                    <SparkleEffect count={6} />
                    <p className="font-display text-5xl font-bold text-primary-foreground mb-3 relative z-10">15+</p>
                    <p className="text-primary-foreground/90 text-lg font-medium relative z-10">Years of Excellence in African Minerals Trade</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding relative overflow-hidden">
        <FloatingParticles count={8} />
        <div className="container-custom relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
              <Star className="w-4 h-4" />
              Client Stories
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Trusted by <span className="shimmer-text">Industry Leaders</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <TestimonialCard key={i} testimonial={testimonial} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-gold opacity-90" />
        <FloatingParticles count={12} className="opacity-30" />
        <SparkleEffect count={10} />
        <div className="container-custom relative z-10 text-center">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-8 leading-tight">
            Ready to Partner with <br />East Africa's Premier Mineral Exporter?
          </h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-12 text-xl leading-relaxed">
            Join our network of global buyers and access premium, ethically-sourced gold and gemstones with complete documentation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Button
              asChild
              size="lg"
              className="bg-background text-foreground hover:bg-background/90 font-semibold px-10 py-7 text-lg rounded-2xl shadow-2xl tap-highlight tap-scale"
            >
              <Link to="/contact">
                Start a Conversation
                <ArrowRight className="ml-3 w-5 h-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-10 py-7 text-lg rounded-2xl tap-highlight tap-scale"
            >
              <Link to="/products">Browse Products</Link>
            </Button>
          </div>
        </div>
      </section>

      <ImageLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        src={lightboxImage.src}
        alt={lightboxImage.alt}
      />
    </div>
  );
};

export default HomePage;
