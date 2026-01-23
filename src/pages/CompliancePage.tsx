import { useState } from 'react';
import { Shield, FileCheck, Scale, Eye, Globe2, BadgeCheck, CheckCircle2, Award, FileText, Building, Sparkles, Lock, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import complianceHeroImg from '@/assets/compliance-hero.jpg';

const complianceItems = [
  {
    icon: FileCheck,
    title: 'KYC/AML Procedures',
    description: 'Rigorous Know Your Customer and Anti-Money Laundering protocols ensure all transactions meet international banking standards.',
    details: 'We maintain comprehensive customer identification programs, transaction monitoring systems, and suspicious activity reporting procedures aligned with FATF recommendations.',
    color: 'from-amber-500 to-orange-600',
  },
  {
    icon: Scale,
    title: 'OECD Due Diligence',
    description: 'Full compliance with OECD Due Diligence Guidance for Responsible Supply Chains of Minerals from Conflict-Affected Areas.',
    details: 'Our five-step framework includes strong company management systems, supply chain risk identification, risk mitigation strategies, independent audits, and annual reporting.',
    color: 'from-emerald-500 to-green-600',
  },
  {
    icon: Shield,
    title: 'Conflict-Free Certification',
    description: 'All minerals are certified conflict-free with documentation tracing origin through every step of the supply chain.',
    details: 'We work with iTSCi (ITSCI Tin Supply Chain Initiative) and other international programs to ensure full conflict-free verification from mine to export.',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    icon: Eye,
    title: 'Third-Party Audits',
    description: 'Regular independent audits verify our sourcing practices, ensuring ongoing compliance with international standards.',
    details: 'Annual audits by internationally recognized firms assess our due diligence systems, supply chain controls, and compliance with applicable regulations.',
    color: 'from-purple-500 to-violet-600',
  },
  {
    icon: Globe2,
    title: 'Export Documentation',
    description: 'Complete export documentation including certificates of origin, assay reports, and customs clearance.',
    details: 'Every shipment includes government-issued export permits, independent assay certificates, insurance documentation, and chain of custody records.',
    color: 'from-cyan-500 to-teal-600',
  },
  {
    icon: BadgeCheck,
    title: 'Industry Certifications',
    description: 'Membership in recognized industry bodies and adherence to Responsible Minerals Initiative guidelines.',
    details: 'We participate in industry initiatives and maintain certifications that demonstrate our commitment to responsible sourcing practices.',
    color: 'from-pink-500 to-rose-600',
  },
];

const certifications = [
  { name: 'OECD Aligned', description: 'Due Diligence Guidance Compliant', icon: '🏛️' },
  { name: 'EU Import Ready', description: 'Conflict Minerals Regulation', icon: '🇪🇺' },
  { name: 'US Compliant', description: 'Dodd-Frank Section 1502', icon: '🇺🇸' },
  { name: 'LBMA Standards', description: 'Responsible Gold Guidance', icon: '🏆' },
];

const documents = [
  { name: 'Certificate of Origin', description: 'Government-issued proof of mineral source location', icon: '📜' },
  { name: 'Assay Report', description: 'Independent laboratory analysis of purity and composition', icon: '🔬' },
  { name: 'Conflict-Free Certificate', description: 'Third-party verification of ethical sourcing', icon: '✅' },
  { name: 'Export Permit', description: 'Official government authorization for export', icon: '📋' },
  { name: 'Chain of Custody', description: 'Complete tracking from mine to delivery', icon: '🔗' },
  { name: 'Insurance Certificate', description: 'Full coverage for transit and delivery', icon: '🛡️' },
];

const CompliancePage = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <div className="pt-20">
      {/* Hero Section with Image */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={complianceHeroImg}
            alt="Compliance certifications and documents"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        {/* Floating decorative elements */}
        <div className="absolute top-1/4 right-1/4 w-4 h-4 rounded-full bg-primary/60 animate-float" />
        <div className="absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-emerald-500/40 animate-float animation-delay-200" />
        <div className="absolute bottom-1/3 right-1/4 w-3 h-3 rounded-full bg-blue-500/50 animate-float animation-delay-400" />

        <div className="container-custom relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 backdrop-blur-sm animate-fade-in">
              <Shield className="w-4 h-4" />
              Trust & Transparency
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 opacity-0 animate-fade-in animation-delay-200">
              Compliance & <span className="text-gradient-gold">Ethics</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 opacity-0 animate-fade-in animation-delay-400">
              Our rigorous compliance framework ensures every transaction meets the highest 
              standards of ethical sourcing and regulatory requirements. We believe transparency 
              is the foundation of trust—and trust is the foundation of lasting partnerships.
            </p>
            <div className="flex flex-wrap gap-3 opacity-0 animate-fade-in animation-delay-400">
              {certifications.map((cert, i) => (
                <div 
                  key={cert.name} 
                  className="group px-4 py-3 rounded-xl bg-card/80 backdrop-blur-sm border border-border/50 hover:border-primary/50 hover:bg-card transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                  style={{ animationDelay: `${500 + i * 100}ms` }}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl group-hover:animate-bounce-subtle">{cert.icon}</span>
                    <div>
                      <p className="font-medium text-sm">{cert.name}</p>
                      <p className="text-xs text-muted-foreground">{cert.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Animated shield icon */}
        <div className="absolute bottom-20 right-20 hidden lg:block">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse" />
            <Shield className="w-32 h-32 text-primary/20 animate-float" />
          </div>
        </div>
      </section>

      {/* Interactive Trust Meter */}
      <section className="py-12 bg-muted/30">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-8 rounded-2xl bg-card border border-border/50">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-gold flex items-center justify-center animate-pulse-gold">
                <Lock className="w-8 h-8 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold">Trust Score</h3>
                <p className="text-sm text-muted-foreground">Based on our compliance standards</p>
              </div>
            </div>
            <div className="flex-1 max-w-md">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Compliance Level</span>
                <span className="font-semibold text-primary">100%</span>
              </div>
              <div className="h-4 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-gradient-gold rounded-full animate-shimmer" style={{ width: '100%' }} />
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
              <Zap className="w-4 h-4 text-emerald-500" />
              <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Fully Verified</span>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Framework */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Our Standards
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Our Compliance <span className="text-gradient-gold">Framework</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We've built a comprehensive compliance system that exceeds international standards, 
              giving our partners confidence in every transaction.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {complianceItems.map((item, index) => (
              <div
                key={item.title}
                className="card-luxury p-8 hover-lift group relative overflow-hidden"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Animated background gradient */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} 
                />
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <div className={`overflow-hidden transition-all duration-500 ${hoveredCard === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="text-sm text-muted-foreground/80 leading-relaxed pt-2 border-t border-border/50">
                      {item.details}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documentation */}
      <section className="section-padding bg-muted/30 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

        <div className="container-custom relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <FileText className="w-4 h-4" />
                Full Transparency
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
                Complete <span className="text-gradient-gold">Documentation</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Every AurumNile shipment comes with comprehensive documentation that satisfies 
                the requirements of customs authorities, financial institutions, and regulatory 
                bodies in all major markets. Our documentation package ensures smooth import 
                processes and full traceability.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {documents.map((doc, i) => (
                  <div 
                    key={doc.name} 
                    className="group flex items-start gap-3 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/50 hover:bg-card/80 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <span className="text-2xl group-hover:animate-bounce-subtle">{doc.icon}</span>
                    <div>
                      <p className="font-medium text-sm group-hover:text-primary transition-colors">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">{doc.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="p-8 rounded-2xl bg-card border border-border/50 hover-lift group">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full bg-gradient-gold flex items-center justify-center group-hover:animate-pulse-gold">
                    <Building className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold">Regulatory Partnerships</h3>
                    <p className="text-sm text-muted-foreground">Working with authorities</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We maintain strong working relationships with mining ministries, export 
                  authorities, and regulatory bodies in both Uganda and the Democratic 
                  Republic of Congo.
                </p>
                <ul className="space-y-2">
                  {['Uganda Ministry of Energy & Mineral Development', 'DRC Ministry of Mines', 'Uganda Revenue Authority', 'CEEC (DRC Certification Body)'].map((org, i) => (
                    <li 
                      key={org} 
                      className="flex items-center gap-2 text-sm group/item hover:text-primary transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary group-hover/item:scale-110 transition-transform" />
                      {org}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20 hover-lift group">
                <div className="flex items-center gap-3 mb-3">
                  <Award className="w-6 h-6 text-primary group-hover:animate-wiggle" />
                  <h4 className="font-display text-lg font-semibold">Audit Ready</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Our records are maintained to audit-ready standards. We welcome due diligence 
                  visits from prospective partners and can provide comprehensive documentation 
                  packages upon request.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="py-20 px-4">
        <div className="container-custom">
          <div className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-r from-card via-card to-card border border-primary/20 overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-primary blur-3xl animate-float" />
              <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-primary blur-3xl animate-float animation-delay-400" />
            </div>

            <div className="relative text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 animate-sparkle" />
                Global Standards
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-semibold mb-4">
                Ready for International Markets
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                All AurumNile minerals come with complete documentation, ready for import into 
                the European Union, United States, United Arab Emirates, and other regulated 
                markets. Our compliance team is available to assist with any specific requirements.
              </p>
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                {['EU Import Ready', 'US Dodd-Frank Compliant', 'UAE Certified', 'OECD Aligned', 'LBMA Standards'].map((badge, i) => (
                  <span 
                    key={badge} 
                    className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300 cursor-pointer hover:scale-105"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    {badge}
                  </span>
                ))}
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-gold text-primary-foreground rounded-xl font-medium hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg shadow-primary/25"
              >
                <FileText className="w-5 h-5" />
                Request Compliance Documentation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CompliancePage;
