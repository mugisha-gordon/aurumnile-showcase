import { Sparkles } from 'lucide-react';

const products = [
  {
    category: 'Gold',
    items: [
      {
        name: 'Gold Bars',
        origin: 'Uganda',
        description: 'Refined gold bars available in 1kg and 500g weights. 99.99% purity certified.',
        purity: '99.99%',
      },
      {
        name: 'Gold Nuggets',
        origin: 'DRC',
        description: 'Natural gold nuggets directly from artisanal mining operations. Various sizes available.',
        purity: '85-95%',
      },
      {
        name: 'Gold Dust',
        origin: 'Uganda & DRC',
        description: 'Fine gold dust suitable for refining. Bulk quantities available for industrial buyers.',
        purity: '75-90%',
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
      },
      {
        name: 'Sapphires',
        origin: 'Uganda',
        description: 'Vivid blue sapphires in various cuts. Certified origin documentation provided.',
        quality: 'Fine Quality',
      },
      {
        name: 'Tourmaline',
        origin: 'Uganda',
        description: 'Multi-colored tourmaline gemstones. Popular for jewelry manufacturing.',
        quality: 'Premium',
      },
    ],
  },
];

export const ProductsSection = () => {
  return (
    <section id="products" className="section-padding bg-muted/30">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Our Collection
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-4">
            Premium <span className="text-gradient-gold">Minerals</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Export-ready gold and precious stones sourced responsibly from East Africa's finest deposits.
          </p>
        </div>

        {/* Product Categories */}
        <div className="space-y-16">
          {products.map((category, catIndex) => (
            <div key={category.category}>
              <h3 className="font-display text-2xl md:text-3xl font-semibold mb-8 flex items-center gap-3">
                <span className="w-12 h-0.5 bg-gradient-gold" />
                {category.category}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((product, prodIndex) => (
                  <div
                    key={product.name}
                    className="card-luxury p-6 hover-lift group"
                  >
                    {/* Product Image Placeholder */}
                    <div className="aspect-square rounded-lg bg-gradient-to-br from-primary/5 to-primary/10 mb-6 flex items-center justify-center overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10" />
                      <Sparkles className="w-16 h-16 text-primary/30 group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute bottom-3 left-3 z-20">
                        <span className="px-2 py-1 text-xs font-medium bg-primary/90 text-primary-foreground rounded">
                          {product.origin}
                        </span>
                      </div>
                    </div>

                    {/* Product Info */}
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className="font-display text-xl font-semibold">{product.name}</h4>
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
  );
};
