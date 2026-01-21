import { Shield, FileCheck, Scale, Eye, Globe2, BadgeCheck, CheckCircle2, Award, FileText, Building } from 'lucide-react';
import { Link } from 'react-router-dom';
import complianceHeroImg from '@/assets/compliance-hero.jpg';

const complianceItems = [
  {
    icon: FileCheck,
    title: 'KYC/AML Procedures',
    description: 'Rigorous Know Your Customer and Anti-Money Laundering protocols ensure all transactions meet international banking standards.',
    details: 'We maintain comprehensive customer identification programs, transaction monitoring systems, and suspicious activity reporting procedures aligned with FATF recommendations.',
  },
  {
    icon: Scale,
    title: 'OECD Due Diligence',
    description: 'Full compliance with OECD Due Diligence Guidance for Responsible Supply Chains of Minerals from Conflict-Affected Areas.',
    details: 'Our five-step framework includes strong company management systems, supply chain risk identification, risk mitigation strategies, independent audits, and annual reporting.',
  },
  {
    icon: Shield,
    title: 'Conflict-Free Certification',
    description: 'All minerals are certified conflict-free with documentation tracing origin through every step of the supply chain.',
    details: 'We work with iTSCi (ITSCI Tin Supply Chain Initiative) and other international programs to ensure full conflict-free verification from mine to export.',
  },
  {
    icon: Eye,
    title: 'Third-Party Audits',
    description: 'Regular independent audits verify our sourcing practices, ensuring ongoing compliance with international standards.',
    details: 'Annual audits by internationally recognized firms assess our due diligence systems, supply chain controls, and compliance with applicable regulations.',
  },
  {
    icon: Globe2,
    title: 'Export Documentation',
    description: 'Complete export documentation including certificates of origin, assay reports, and customs clearance.',
    details: 'Every shipment includes government-issued export permits, independent assay certificates, insurance documentation, and chain of custody records.',
  },
  {
    icon: BadgeCheck,
    title: 'Industry Certifications',
    description: 'Membership in recognized industry bodies and adherence to Responsible Minerals Initiative guidelines.',
    details: 'We participate in industry initiatives and maintain certifications that demonstrate our commitment to responsible sourcing practices.',
  },
];

const certifications = [
  { name: 'OECD Aligned', description: 'Due Diligence Guidance Compliant' },
  { name: 'EU Import Ready', description: 'Conflict Minerals Regulation' },
  { name: 'US Compliant', description: 'Dodd-Frank Section 1502' },
  { name: 'LBMA Standards', description: 'Responsible Gold Guidance' },
];

const documents = [
  { name: 'Certificate of Origin', description: 'Government-issued proof of mineral source location' },
  { name: 'Assay Report', description: 'Independent laboratory analysis of purity and composition' },
  { name: 'Conflict-Free Certificate', description: 'Third-party verification of ethical sourcing' },
  { name: 'Export Permit', description: 'Official government authorization for export' },
  { name: 'Chain of Custody', description: 'Complete tracking from mine to delivery' },
  { name: 'Insurance Certificate', description: 'Full coverage for transit and delivery' },
];

const CompliancePage = () => {
  return (
    <div className="pt-20">
      {/* Hero Section with Image */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center">
        <div className="absolute inset-0">
          <img
            src={complianceHeroImg}
            alt="Compliance certifications and documents"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 backdrop-blur-sm">
              <Shield className="w-4 h-4" />
              Trust & Transparency
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
              Compliance & <span className="text-gradient-gold">Ethics</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Our rigorous compliance framework ensures every transaction meets the highest 
              standards of ethical sourcing and regulatory requirements. We believe transparency 
              is the foundation of trust—and trust is the foundation of lasting partnerships.
            </p>
            <div className="flex flex-wrap gap-3">
              {certifications.map((cert) => (
                <div key={cert.name} className="px-4 py-2 rounded-lg bg-card/80 backdrop-blur-sm border border-border/50">
                  <p className="font-medium text-sm">{cert.name}</p>
                  <p className="text-xs text-muted-foreground">{cert.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Framework */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Our Compliance <span className="text-gradient-gold">Framework</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We've built a comprehensive compliance system that exceeds international standards, 
              giving our partners confidence in every transaction.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {complianceItems.map((item) => (
              <div
                key={item.title}
                className="card-luxury p-8 hover-lift group"
              >
                <div className="w-16 h-16 rounded-xl bg-gradient-gold flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {item.description}
                </p>
                <p className="text-sm text-muted-foreground/80 leading-relaxed">
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documentation */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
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
                {documents.map((doc) => (
                  <div key={doc.name} className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border/50">
                    <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">{doc.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="p-8 rounded-xl bg-card border border-border/50">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full bg-gradient-gold flex items-center justify-center">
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
                  {['Uganda Ministry of Energy & Mineral Development', 'DRC Ministry of Mines', 'Uganda Revenue Authority', 'CEEC (DRC Certification Body)'].map((org) => (
                    <li key={org} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      {org}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 rounded-xl bg-primary/10 border border-primary/20">
                <div className="flex items-center gap-3 mb-3">
                  <Award className="w-6 h-6 text-primary" />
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
          <div className="p-8 md:p-12 rounded-2xl bg-gradient-to-r from-card via-card to-card border border-primary/20 gold-glow text-center">
            <h2 className="font-display text-2xl md:text-3xl font-semibold mb-4">
              Ready for International Markets
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              All AurumNile minerals come with complete documentation, ready for import into 
              the European Union, United States, United Arab Emirates, and other regulated 
              markets. Our compliance team is available to assist with any specific requirements.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {['EU Import Ready', 'US Dodd-Frank Compliant', 'UAE Certified', 'OECD Aligned', 'LBMA Standards'].map((badge) => (
                <span key={badge} className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  {badge}
                </span>
              ))}
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-gold text-primary-foreground rounded-xl font-medium hover:opacity-90 transition-opacity"
            >
              Request Compliance Documentation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CompliancePage;
