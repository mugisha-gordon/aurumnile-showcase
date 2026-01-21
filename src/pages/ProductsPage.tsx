import { Sparkles } from 'lucide-react';
import goldBarsImg from '@/assets/gold-bars.jpg';
import goldNuggetsImg from '@/assets/gold-nuggets.jpg';
import goldDustImg from '@/assets/gold-dust.jpg';
import emeraldsImg from '@/assets/emeralds.jpg';
import sapphiresImg from '@/assets/sapphires.jpg';
import tourmalineImg from '@/assets/tourmaline.jpg';

const products = [
  {
    category: 'Gold',
    items: [
      {
        name: 'Gold Bars',
        origin: 'Uganda',
        description: 'Refined gold bars available in 1kg and 500g weights. 99.99% purity certified.',
        purity: '99.99%',
        image: goldBarsImg,
      },
      {
        name: 'Gold Nuggets',
        origin: 'DRC',
        description: 'Natural gold nuggets directly from artisanal mining operations. Various sizes available.',
        purity: '85-95%',
        image: goldNuggetsImg,
      },
      {
        name: 'Gold Dust',
        origin: 'Uganda & DRC',
        description: 'Fine gold dust suitable for refining. Bulk quantities available for industrial buyers.',
        purity: '75-90%',
        image: goldDustImg,
      },
    ],
  },
  {
    category: 'Precious Stones',
    items: [
      {
        name: 'Emeralds',
        origin: 'DRC',
        description: 'Exceptional green emeralds with remarkable clarity. Ethically sourced from licensed mines.',
        quality: 'AAA Grade',
        image: emeraldsImg,
      },
      {
        name: 'Sapphires',
        origin: 'Uganda',
        description: 'Vivid blue sapphires in various cuts. Certified origin documentation provided.',
        quality: 'Fine Quality',
        image: sapphiresImg,
      },
      {
        name: 'Tourmaline',
        origin: 'Uganda',
        description: 'Multi-colored tourmaline gemstones. Popular for jewelry manufacturing.',
        quality: 'Premium',
        image: tourmalineImg,
      },
    ],
  },
];

const ProductsPage = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-hero">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Our Collection
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
              Premium <span className="text-gradient-gold">Minerals</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Export-ready gold and precious stones sourced responsibly from East Africa's finest deposits.
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="space-y-20">
            {products.map((category) => (
              <div key={category.category}>
                <h2 className="font-display text-2xl md:text-3xl font-semibold mb-8 flex items-center gap-3">
                  <span className="w-12 h-0.5 bg-gradient-gold" />
                  {category.category}
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.items.map((product) => (
                    <div
                      key={product.name}
                      className="card-luxury overflow-hidden hover-lift group"
                    >
                      {/* Product Image */}
                      <div className="aspect-square overflow-hidden relative">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4">
                          <span className="px-3 py-1.5 text-xs font-medium bg-primary/90 text-primary-foreground rounded-full">
                            {product.origin}
                          </span>
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className="p-6">
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <h3 className="font-display text-xl font-semibold">{product.name}</h3>
                          <span className="px-2 py-0.5 text-xs font-medium bg-muted text-muted-foreground rounded">
                            {'purity' in product ? product.purity : product.quality}
                          </span>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {product.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/30">
        <div className="container-custom text-center">
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-4">
            Interested in Our Products?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Contact our team for pricing, availability, and detailed product specifications.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-gold text-primary-foreground rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            Request a Quote
          </a>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
