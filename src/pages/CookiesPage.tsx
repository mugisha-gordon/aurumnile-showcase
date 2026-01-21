import { Cookie, Settings, BarChart, Shield, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const CookiesPage = () => {
  const lastUpdated = 'January 15, 2026';

  const cookieTypes = [
    {
      name: 'Essential Cookies',
      description: 'These cookies are necessary for the website to function and cannot be switched off. They are usually only set in response to actions made by you such as setting your privacy preferences, logging in, or filling in forms.',
      examples: ['Session management', 'Security tokens', 'Load balancing'],
      canDisable: false,
    },
    {
      name: 'Analytics Cookies',
      description: 'These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us know which pages are the most and least popular and see how visitors move around the site.',
      examples: ['Page views', 'Traffic sources', 'User behavior patterns'],
      canDisable: true,
    },
    {
      name: 'Functional Cookies',
      description: 'These cookies enable the website to provide enhanced functionality and personalization. They may be set by us or by third party providers whose services we have added to our pages.',
      examples: ['Language preferences', 'Region settings', 'Personalized content'],
      canDisable: true,
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-hero">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Cookie className="w-4 h-4" />
              Cookie Information
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
              Cookie <span className="text-gradient-gold">Policy</span>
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
                  This Cookie Policy explains how AurumNile ("we," "our," or "us") uses cookies and 
                  similar technologies to recognize you when you visit our website. It explains what 
                  these technologies are and why we use them, as well as your rights to control our use of them.
                </p>
              </div>

              {/* What Are Cookies */}
              <div className="p-6 rounded-xl bg-card border border-border/50 mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Cookie className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="font-display text-xl font-semibold m-0">What Are Cookies?</h2>
                </div>
                <div className="text-muted-foreground space-y-4">
                  <p>
                    Cookies are small data files that are placed on your computer or mobile device when 
                    you visit a website. Cookies are widely used by website owners to make their websites 
                    work, or to work more efficiently, as well as to provide reporting information.
                  </p>
                  <p>
                    Cookies set by the website owner (in this case, AurumNile) are called "first party 
                    cookies." Cookies set by parties other than the website owner are called "third party 
                    cookies." Third party cookies enable third party features or functionality to be 
                    provided on or through the website.
                  </p>
                </div>
              </div>

              {/* Cookie Types */}
              <div className="mb-8">
                <h2 className="font-display text-2xl font-semibold mb-6">Types of Cookies We Use</h2>
                <div className="space-y-6">
                  {cookieTypes.map((cookie) => (
                    <div key={cookie.name} className="p-6 rounded-xl bg-card border border-border/50">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <h3 className="font-display text-lg font-semibold">{cookie.name}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          cookie.canDisable 
                            ? 'bg-primary/10 text-primary' 
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          {cookie.canDisable ? 'Optional' : 'Required'}
                        </span>
                      </div>
                      <p className="text-muted-foreground mb-4">{cookie.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {cookie.examples.map((example) => (
                          <span key={example} className="px-2 py-1 bg-muted rounded text-xs text-muted-foreground">
                            {example}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Managing Cookies */}
              <div className="p-6 rounded-xl bg-card border border-border/50 mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Settings className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="font-display text-xl font-semibold m-0">Managing Your Cookie Preferences</h2>
                </div>
                <div className="text-muted-foreground space-y-4">
                  <p>
                    You have the right to decide whether to accept or reject cookies. You can exercise 
                    your cookie rights by setting your preferences in our Cookie Consent Manager (when available) 
                    or through your browser settings.
                  </p>
                  <p>
                    Most web browsers allow you to control cookies through their settings preferences. 
                    However, if you limit the ability of websites to set cookies, you may impact your 
                    overall user experience.
                  </p>
                  <p>
                    <strong>Browser Settings:</strong> You can set or amend your web browser controls to 
                    accept or refuse cookies. If you choose to reject cookies, you may still use our 
                    website though your access to some functionality and areas may be restricted.
                  </p>
                </div>
              </div>

              {/* Third Party Cookies */}
              <div className="p-6 rounded-xl bg-card border border-border/50 mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <BarChart className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="font-display text-xl font-semibold m-0">Third Party Cookies</h2>
                </div>
                <div className="text-muted-foreground space-y-4">
                  <p>
                    In addition to our own cookies, we may also use various third parties' cookies to 
                    report usage statistics of the website and deliver advertisements on and through 
                    the website.
                  </p>
                  <p>
                    These third parties may include analytics providers and advertising networks. 
                    We have no control over these cookies and we recommend that you check the third 
                    party websites for more information about their cookies and how to manage them.
                  </p>
                </div>
              </div>

              {/* Updates */}
              <div className="p-6 rounded-xl bg-card border border-border/50 mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="font-display text-xl font-semibold m-0">Updates to This Policy</h2>
                </div>
                <div className="text-muted-foreground space-y-4">
                  <p>
                    We may update this Cookie Policy from time to time in order to reflect changes to 
                    the cookies we use or for other operational, legal, or regulatory reasons. Please 
                    revisit this Cookie Policy regularly to stay informed about our use of cookies 
                    and related technologies.
                  </p>
                  <p>
                    The date at the top of this Cookie Policy indicates when it was last updated.
                  </p>
                </div>
              </div>

              {/* Contact */}
              <div className="p-6 rounded-xl bg-card border border-border/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="font-display text-xl font-semibold m-0">Contact Us</h2>
                </div>
                <div className="text-muted-foreground space-y-4">
                  <p>If you have questions about our use of cookies or this Cookie Policy, please contact us:</p>
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p><strong>AurumNile</strong></p>
                    <p>Plot 45, Kira Road, Kamwokya</p>
                    <p>Kampala, Uganda</p>
                    <p>Email: <a href="mailto:privacy@aurumnile.com" className="text-primary hover:underline">privacy@aurumnile.com</a></p>
                  </div>
                </div>
              </div>

              {/* Footer Links */}
              <div className="mt-12 pt-8 border-t border-border flex flex-wrap gap-4">
                <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link>
                <Link to="/contact" className="text-primary hover:underline">Contact Us</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CookiesPage;
