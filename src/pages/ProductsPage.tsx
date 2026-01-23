import { useState } from 'react';
import { Sparkles, Shield, Award, Truck, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ImageLightbox, { ClickableImage } from '@/components/ImageLightbox';
import goldBarsImg from '@/assets/gold-bars.jpg';
import goldNuggetsImg from '@/assets/gold-nuggets.jpg';
import goldDustImg from '@/assets/gold-dust.jpg';
import emeraldsImg from '@/assets/emeralds.jpg';
import sapphiresImg from '@/assets/sapphires.jpg';
import tourmalineImg from '@/assets/tourmaline.jpg';
import productsHeroImg from '@/assets/products-hero.jpg';

const products = [
  {
    category: 'Gold',
    description: 'Our gold products are sourced from licensed mining operations across Uganda and the Democratic Republic of Congo. Each shipment comes with complete documentation including assay certificates, certificates of origin, and conflict-free verification.',
    items: [
      {
        name: 'Gold Bars',
        origin: 'Uganda',
        description: 'Refined gold bars available in 1kg, 500g, and 250g weights. Each bar is stamped with unique serial numbers and comes with LBMA-grade documentation. Ideal for institutional investors and refineries seeking export-ready bullion.',
        purity: '99.99%',
        image: goldBarsImg,
        features: ['Serial numbered', 'Assay certified', 'LBMA standards'],
      },
      {
        name: 'Gold Nuggets',
        origin: 'DRC',
        description: 'Natural alluvial gold nuggets sourced directly from artisanal mining cooperatives. Available in sizes ranging from 5g to 500g. Perfect for collectors, jewelers, and refineries looking for authentic African gold.',
        purity: '85-95%',
        image: goldNuggetsImg,
        features: ['Natural form', 'Authenticated origin', 'Various sizes'],
      },
      {
        name: 'Gold Dust',
        origin: 'Uganda & DRC',
        description: 'Fine placer gold dust ideal for large-scale refining operations. Available in bulk quantities from 1kg to 100kg shipments. Competitive pricing for industrial buyers with consistent supply capabilities.',
        purity: '75-90%',
        image: goldDustImg,
        features: ['Bulk available', 'Refinery grade', 'Consistent supply'],
      },
    ],
  },
  {
    category: 'Precious Stones',
    description: 'East Africa is home to some of the world\'s most exceptional gemstone deposits. Our precious stones are hand-selected for quality, ethically sourced from licensed mines, and come with gemological certificates for international trade.',
    items: [
      {
        name: 'Emeralds',
        origin: 'DRC',
        description: 'Exceptional green emeralds with remarkable clarity and saturation. Our emeralds range from 0.5 to 10 carats, with colors from light spring green to deep forest green. Each stone is graded by certified gemologists.',
        quality: 'AAA Grade',
        image: emeraldsImg,
        features: ['GIA gradable', 'Vivid saturation', 'Investment quality'],
      },
      {
        name: 'Sapphires',
        origin: 'Uganda',
        description: 'Vivid blue sapphires from Uganda\'s renowned deposits. Available in round, oval, and cushion cuts from 1 to 8 carats. Our sapphires exhibit the prized cornflower blue color sought by luxury jewelers worldwide.',
        quality: 'Fine Quality',
        image: sapphiresImg,
        features: ['Ceylon-type blue', 'Multiple cuts', 'Certified origin'],
      },
      {
        name: 'Tourmaline',
        origin: 'Uganda',
        description: 'Multi-colored tourmaline gemstones in pink, green, and watermelon varieties. Sizes range from 2 to 15 carats. Popular among jewelry manufacturers for their unique color combinations and excellent clarity.',
        quality: 'Premium',
        image: tourmalineImg,
        features: ['Rare colors', 'Large sizes', 'Jewelry-ready'],
      },
    ],
  },
];

const benefits = [
  {
    icon: Shield,
    title: 'Conflict-Free Guarantee',
    description: 'Every product is verified through our rigorous supply chain due diligence process.',
  },
  {
    icon: Award,
    title: 'Quality Certified',
    description: 'Independent assay reports and gemological certificates accompany all shipments.',
  },
  {
    icon: Truck,
    title: 'Global Shipping',
    description: 'Secure, insured shipping to destinations worldwide with full customs documentation.',
  },
];

const ProductsPage = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState({ src: '', alt: '' });

  const openLightbox = (src: string, alt: string) => {
    setLightboxImage({ src, alt });
    setLightboxOpen(true);
  };

  return (
    <div className="pt-20">
      {/* Hero Section with Image */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center">
        <div className="absolute inset-0">
          <img
            src={productsHeroImg}
            alt="Luxury gold and precious stones collection"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        {/* Floating decorative elements */}
        <div className="absolute top-1/4 right-1/4 w-4 h-4 rounded-full bg-primary/60 animate-float" />
        <div className="absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-primary/40 animate-float animation-delay-200" />

        <div className="container-custom relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 backdrop-blur-sm">
              <Sparkles className="w-4 h-4" />
              Curated Collection
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
              Premium <span className="text-gradient-gold">Minerals</span> & Gemstones
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Explore our carefully curated selection of export-grade gold and precious stones. 
              Every product is ethically sourced from East Africa's finest deposits, fully documented, 
              and ready for international markets.
            </p>
            <div className="flex flex-wrap gap-4">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
                  <benefit.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">{benefit.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="space-y-24">
            {products.map((category) => (
              <div key={category.category}>
                <div className="flex items-center gap-4 mb-4">
                  <span className="w-16 h-0.5 bg-gradient-gold" />
                  <h2 className="font-display text-3xl md:text-4xl font-semibold">
                    {category.category}
                  </h2>
                </div>
                <p className="text-muted-foreground max-w-3xl mb-10 leading-relaxed">
                  {category.description}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.items.map((product) => (
                    <div
                      key={product.name}
                      className="card-luxury overflow-hidden hover-lift group"
                    >
                      {/* Product Image */}
                      <div className="aspect-square overflow-hidden relative">
                        <ClickableImage
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onClick={() => openLightbox(product.image, product.name)}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent pointer-events-none" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                          <span className="px-3 py-1.5 text-xs font-medium bg-primary/90 text-primary-foreground rounded-full">
                            {product.origin}
                          </span>
                          <span className="px-3 py-1.5 text-xs font-medium bg-card/90 backdrop-blur-sm text-foreground rounded-full border border-border/50">
                            {'purity' in product ? product.purity : product.quality}
                          </span>
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className="p-6">
                        <h3 className="font-display text-xl font-semibold mb-3">{product.name}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                          {product.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {product.features.map((feature) => (
                            <span key={feature} className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded hover:bg-primary/10 hover:text-primary transition-colors">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Why Source From <span className="text-gradient-gold">AurumNile</span>?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We combine decades of regional expertise with international standards to deliver 
              exceptional value to our partners worldwide.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="text-center p-8 rounded-xl bg-card border border-border/50 hover-lift group">
                <div className="w-16 h-16 rounded-full bg-gradient-gold flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse-gold">
                  <benefit.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="relative p-8 md:p-12 rounded-2xl bg-gradient-to-r from-card via-card to-card border border-primary/20 gold-glow text-center overflow-hidden">
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-primary blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-primary blur-3xl" />
            </div>
            <div className="relative">
              <h2 className="font-display text-2xl md:text-3xl font-semibold mb-4">
                Ready to Source Premium Minerals?
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8">
                Contact our team for detailed product specifications, current pricing, and availability. 
                We offer competitive terms for bulk orders and long-term partnerships.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-gold text-primary-foreground rounded-xl font-medium hover:opacity-90 transition-opacity"
              >
                Request a Quote
                <ChevronRight className="w-5 h-5" />
              </Link>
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

export default ProductsPage;
