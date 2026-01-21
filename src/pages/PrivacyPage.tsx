import { Shield, Lock, Eye, FileText, Globe, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPage = () => {
  const lastUpdated = 'January 15, 2026';

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-hero">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              Your Privacy Matters
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
              Privacy <span className="text-gradient-gold">Policy</span>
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
                  AurumNile ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy 
                  explains how we collect, use, disclose, and safeguard your information when you visit our 
                  website or engage with our services. Please read this policy carefully to understand our 
                  practices regarding your personal data.
                </p>
              </div>

              {/* Sections */}
              <div className="space-y-12">
                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Eye className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="font-display text-xl font-semibold m-0">1. Information We Collect</h2>
                  </div>
                  <div className="text-muted-foreground space-y-4">
                    <p><strong>Personal Information:</strong> When you contact us, request a quote, or engage with our services, we may collect:</p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>Name and job title</li>
                      <li>Company name and address</li>
                      <li>Email address and phone number</li>
                      <li>Business registration details (for compliance purposes)</li>
                    </ul>
                    <p><strong>Automatically Collected Information:</strong> We may automatically collect certain information when you visit our website, including:</p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>IP address and browser type</li>
                      <li>Device information and operating system</li>
                      <li>Pages visited and time spent on pages</li>
                      <li>Referring website addresses</li>
                    </ul>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="font-display text-xl font-semibold m-0">2. How We Use Your Information</h2>
                  </div>
                  <div className="text-muted-foreground space-y-4">
                    <p>We use the information we collect to:</p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>Respond to your inquiries and provide customer service</li>
                      <li>Process transactions and send related information</li>
                      <li>Comply with legal and regulatory requirements, including KYC/AML obligations</li>
                      <li>Send marketing communications (with your consent)</li>
                      <li>Improve our website and services</li>
                      <li>Prevent fraudulent activity and ensure security</li>
                    </ul>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="font-display text-xl font-semibold m-0">3. Information Sharing</h2>
                  </div>
                  <div className="text-muted-foreground space-y-4">
                    <p>We may share your information with:</p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li><strong>Service Providers:</strong> Third parties who assist with our operations (e.g., shipping, banking)</li>
                      <li><strong>Regulatory Authorities:</strong> Government agencies as required by law for compliance purposes</li>
                      <li><strong>Business Partners:</strong> With your consent, for partnership-related communications</li>
                      <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                    </ul>
                    <p>We do not sell your personal information to third parties.</p>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Lock className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="font-display text-xl font-semibold m-0">4. Data Security</h2>
                  </div>
                  <div className="text-muted-foreground space-y-4">
                    <p>
                      We implement appropriate technical and organizational measures to protect your personal 
                      information against unauthorized access, alteration, disclosure, or destruction. These 
                      measures include encryption, access controls, and regular security assessments.
                    </p>
                    <p>
                      However, no method of transmission over the Internet or electronic storage is 100% secure. 
                      While we strive to protect your information, we cannot guarantee absolute security.
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="font-display text-xl font-semibold m-0">5. Your Rights</h2>
                  </div>
                  <div className="text-muted-foreground space-y-4">
                    <p>Depending on your location, you may have the following rights:</p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>Access your personal information</li>
                      <li>Correct inaccurate information</li>
                      <li>Request deletion of your information</li>
                      <li>Object to or restrict processing</li>
                      <li>Data portability</li>
                      <li>Withdraw consent at any time</li>
                    </ul>
                    <p>To exercise these rights, please contact us using the information below.</p>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="font-display text-xl font-semibold m-0">6. Contact Us</h2>
                  </div>
                  <div className="text-muted-foreground space-y-4">
                    <p>If you have questions about this Privacy Policy or our data practices, please contact us:</p>
                    <div className="p-4 rounded-lg bg-muted/50">
                      <p><strong>AurumNile</strong></p>
                      <p>Plot 45, Kira Road, Kamwokya</p>
                      <p>Kampala, Uganda</p>
                      <p>Email: <a href="mailto:privacy@aurumnile.com" className="text-primary hover:underline">privacy@aurumnile.com</a></p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Links */}
              <div className="mt-12 pt-8 border-t border-border flex flex-wrap gap-4">
                <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link>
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

export default PrivacyPage;
