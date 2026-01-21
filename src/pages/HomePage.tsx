import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Globe, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-gold.jpg';

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Premium gold bars and nuggets"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="container-custom relative z-10 pt-24 md:pt-32">
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-primary">Ethically Sourced from East Africa</span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight mb-6 opacity-0 animate-fade-in animation-delay-200">
              Premium Gold &
              <span className="block text-gradient-gold">Precious Stones</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 opacity-0 animate-fade-in animation-delay-400">
              Export-grade minerals from Uganda and the Democratic Republic of Congo. 
              Fully compliant, conflict-free, and ready for international markets.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start gap-4 mb-16 opacity-0 animate-fade-in animation-delay-400">
              <Button
                asChild
                size="lg"
                className="bg-gradient-gold text-primary-foreground hover:opacity-90 font-medium px-8 py-6 text-base rounded-xl shadow-lg shadow-primary/25"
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
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-muted/30">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Shield, title: 'Conflict-Free', desc: 'OECD compliant sourcing' },
              { icon: Globe, title: 'Export Ready', desc: 'International standards' },
              { icon: Award, title: 'Certified', desc: 'Full documentation' },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-6 rounded-xl bg-card border border-border/50 hover-lift"
              >
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-7 h-7 text-primary" />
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

      {/* Quick Overview */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
            Your Trusted Partner in <span className="text-gradient-gold">Precious Minerals</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-10">
            AurumNile connects responsible mining communities in East Africa with international buyers. 
            We provide fully documented, conflict-free gold and gemstones ready for global markets.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild variant="outline" className="gold-border">
              <Link to="/sourcing">Learn About Our Sourcing</Link>
            </Button>
            <Button asChild variant="outline" className="gold-border">
              <Link to="/compliance">View Compliance</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
