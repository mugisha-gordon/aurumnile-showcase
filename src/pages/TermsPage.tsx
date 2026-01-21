import { FileText, Scale, AlertTriangle, Handshake, Globe, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const TermsPage = () => {
  const lastUpdated = 'January 15, 2026';

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-hero">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <FileText className="w-4 h-4" />
              Legal Agreement
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
              Terms of <span className="text-gradient-gold">Service</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Last updated: {lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              {/* Introduction */}
              <div className="mb-12">
                <p className="text-muted-foreground leading-relaxed">
                  Welcome to AurumNile. These Terms of Service ("Terms") govern your use of our website 
                  and services. By accessing or using our website, you agree to be bound by these Terms. 
                  If you do not agree to these Terms, please do not use our services.
                </p>
              </div>

              {/* Sections */}
              <div className="space-y-12">
                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Handshake className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="font-display text-xl font-semibold m-0">1. Acceptance of Terms</h2>
                  </div>
                  <div className="text-muted-foreground space-y-4">
                    <p>
                      By accessing and using the AurumNile website and services, you acknowledge that you 
                      have read, understood, and agree to be bound by these Terms of Service and our Privacy 
                      Policy. These Terms apply to all visitors, users, and others who access or use our services.
                    </p>
                    <p>
                      We reserve the right to update or modify these Terms at any time without prior notice. 
                      Your continued use of the website following any changes constitutes acceptance of 
                      those changes.
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="font-display text-xl font-semibold m-0">2. Services Description</h2>
                  </div>
                  <div className="text-muted-foreground space-y-4">
                    <p>
                      AurumNile provides information about our precious minerals sourcing and trading 
                      services. Our website serves as an informational platform and initial point of 
                      contact for potential business partners.
                    </p>
                    <p>
                      Actual transactions, including the purchase and sale of gold, gemstones, and other 
                      precious minerals, are subject to separate commercial agreements that will be 
                      negotiated directly with our team.
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Scale className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="font-display text-xl font-semibold m-0">3. Business Relationships</h2>
                  </div>
                  <div className="text-muted-foreground space-y-4">
                    <p>
                      All business relationships with AurumNile are subject to our compliance requirements, 
                      including but not limited to:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>Know Your Customer (KYC) verification</li>
                      <li>Anti-Money Laundering (AML) compliance</li>
                      <li>Sanctions screening</li>
                      <li>Due diligence assessments</li>
                    </ul>
                    <p>
                      We reserve the right to decline business relationships that do not meet our compliance 
                      standards or that present unacceptable risks.
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="font-display text-xl font-semibold m-0">4. Intellectual Property</h2>
                  </div>
                  <div className="text-muted-foreground space-y-4">
                    <p>
                      All content on this website, including text, graphics, logos, images, and software, 
                      is the property of AurumNile or its content suppliers and is protected by 
                      international copyright laws.
                    </p>
                    <p>
                      You may not reproduce, distribute, modify, create derivative works of, publicly 
                      display, or otherwise use any content from this website without our prior written consent.
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="font-display text-xl font-semibold m-0">5. Disclaimers & Limitations</h2>
                  </div>
                  <div className="text-muted-foreground space-y-4">
                    <p>
                      The information provided on this website is for general informational purposes only. 
                      While we strive to keep the information accurate and up-to-date, we make no 
                      representations or warranties of any kind about the completeness, accuracy, or 
                      reliability of the information.
                    </p>
                    <p>
                      Product availability, pricing, and specifications are subject to change without notice. 
                      All transactions are subject to separate commercial agreements.
                    </p>
                    <p>
                      To the fullest extent permitted by law, AurumNile shall not be liable for any 
                      indirect, incidental, special, consequential, or punitive damages arising from 
                      your use of our website or services.
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Scale className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="font-display text-xl font-semibold m-0">6. Governing Law</h2>
                  </div>
                  <div className="text-muted-foreground space-y-4">
                    <p>
                      These Terms shall be governed by and construed in accordance with the laws of Uganda. 
                      Any disputes arising under or in connection with these Terms shall be subject to the 
                      exclusive jurisdiction of the courts of Uganda.
                    </p>
                    <p>
                      For international business transactions, separate governing law provisions may apply 
                      as specified in commercial agreements.
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="font-display text-xl font-semibold m-0">7. Contact Information</h2>
                  </div>
                  <div className="text-muted-foreground space-y-4">
                    <p>If you have questions about these Terms, please contact us:</p>
                    <div className="p-4 rounded-lg bg-muted/50">
                      <p><strong>AurumNile</strong></p>
                      <p>Plot 45, Kira Road, Kamwokya</p>
                      <p>Kampala, Uganda</p>
                      <p>Email: <a href="mailto:legal@aurumnile.com" className="text-primary hover:underline">legal@aurumnile.com</a></p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Links */}
              <div className="mt-12 pt-8 border-t border-border flex flex-wrap gap-4">
                <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                <Link to="/cookies" className="text-primary hover:underline">Cookie Policy</Link>
                <Link to="/contact" className="text-primary hover:underline">Contact Us</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsPage;
