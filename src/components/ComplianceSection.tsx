import { Shield, FileCheck, Scale, Eye, Globe2, BadgeCheck } from 'lucide-react';

const complianceItems = [
  {
    icon: FileCheck,
    title: 'KYC/AML Procedures',
    description: 'Rigorous Know Your Customer and Anti-Money Laundering protocols ensure all transactions meet international banking standards.',
  },
  {
    icon: Scale,
    title: 'OECD Due Diligence',
    description: 'Full compliance with OECD Due Diligence Guidance for Responsible Supply Chains of Minerals from Conflict-Affected Areas.',
  },
  {
    icon: Shield,
    title: 'Conflict-Free Certification',
    description: 'All minerals are certified conflict-free with documentation tracing origin through every step of the supply chain.',
  },
  {
    icon: Eye,
    title: 'Third-Party Audits',
    description: 'Regular independent audits verify our sourcing practices, ensuring ongoing compliance with international standards.',
  },
  {
    icon: Globe2,
    title: 'Export Documentation',
    description: 'Complete export documentation including certificates of origin, assay reports, and customs clearance.',
  },
  {
    icon: BadgeCheck,
    title: 'Industry Certifications',
    description: 'Membership in recognized industry bodies and adherence to Responsible Minerals Initiative guidelines.',
  },
];

export const ComplianceSection = () => {
  return (
    <section id="compliance" className="section-padding bg-muted/30 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.015]">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='1'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Shield className="w-4 h-4" />
            Trust & Transparency
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-4">
            Compliance & <span className="text-gradient-gold">Ethics</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Our rigorous compliance framework ensures every transaction meets the highest standards of ethical sourcing and regulatory requirements.
          </p>
        </div>

        {/* Compliance Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {complianceItems.map((item, index) => (
            <div
              key={item.title}
              className="card-luxury p-6 hover-lift group"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-gold flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <item.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h4 className="font-display text-lg font-semibold mb-2">{item.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Banner */}
        <div className="mt-16 p-8 md:p-12 rounded-2xl bg-gradient-to-r from-card via-card to-card border border-primary/20 gold-glow text-center">
          <h3 className="font-display text-2xl md:text-3xl font-semibold mb-4">
            Ready for International Markets
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            All AurumNile minerals come with complete documentation, ready for import into the European Union, United States, UAE, and other regulated markets.
          </p>
        </div>
      </div>
    </section>
  );
};
