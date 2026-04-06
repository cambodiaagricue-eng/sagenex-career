import Breadcrumbs from "@/components/Breadcrumbs";

const TermsOfService = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://plus.unsplash.com/premium_photo-1678917827802-721b5f5b4bf0?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Legal documents"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-hero/90" />
        </div>
        <div className="relative container mx-auto px-4 pt-6 pb-12 text-hero-foreground">
          <Breadcrumbs items={[{ label: "Terms of Service" }]} />
          <div className="mt-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              Terms of Service
            </h1>
            <p className="text-sm text-hero-foreground/70">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="prose prose-slate max-w-none">
          {/* Introduction */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Introduction</h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              Welcome to the Sagenex Careers Portal. These Terms of Service ("Terms") govern your access to and use of our careers website and related services. By accessing or using our careers portal, you agree to be bound by these Terms.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Please read these Terms carefully before using our services. If you do not agree with these Terms, please do not use our careers portal.
            </p>
          </div>

          {/* Use of Service */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Use of Service</h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              The Sagenex Careers Portal is provided for the purpose of:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground mb-4">
              <li>Viewing available job opportunities at Sagenex</li>
              <li>Submitting employment applications</li>
              <li>Learning about our company culture and values</li>
              <li>Accessing career-related information and resources</li>
            </ul>
            <p className="text-base text-muted-foreground leading-relaxed">
              You agree to use the service only for lawful purposes and in accordance with these Terms.
            </p>
          </div>

          {/* User Responsibilities */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">User Responsibilities</h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              When using our careers portal, you agree to:
            </p>
            <div className="space-y-4">
              <div className="border-l-4 border-primary pl-6 py-2">
                <h3 className="text-lg font-semibold text-foreground mb-2">Accurate Information</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Provide accurate, current, and complete information in all job applications and communications.
                </p>
              </div>
              <div className="border-l-4 border-primary pl-6 py-2">
                <h3 className="text-lg font-semibold text-foreground mb-2">Professional Conduct</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Maintain professional and respectful conduct in all interactions with our recruitment team.
                </p>
              </div>
              <div className="border-l-4 border-primary pl-6 py-2">
                <h3 className="text-lg font-semibold text-foreground mb-2">Confidentiality</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Respect confidential information about our company, positions, and recruitment processes.
                </p>
              </div>
            </div>
          </div>

          {/* Intellectual Property */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Intellectual Property</h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              All content on the Sagenex Careers Portal, including but not limited to text, graphics, logos, images, and software, is the property of Sagenex or its licensors and is protected by intellectual property laws.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              You may not copy, modify, distribute, sell, or lease any part of our services or content without our express written permission.
            </p>
          </div>

          {/* Application Process */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Application Process</h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              When you submit a job application through our portal:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
              <li>Your application becomes our property and will be reviewed according to our internal processes</li>
              <li>We reserve the right to verify all information provided in your application</li>
              <li>Submission of an application does not guarantee an interview or employment</li>
              <li>We will retain your application data as described in our Privacy Policy</li>
              <li>You may withdraw your application at any time by contacting us</li>
            </ul>
          </div>

          {/* Disclaimers */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Disclaimers</h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              The careers portal and all information provided are offered "as is" without warranties of any kind. We do not guarantee:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
              <li>Continuous, uninterrupted, or secure access to our services</li>
              <li>That job postings will remain available or current</li>
              <li>The accuracy or completeness of any information provided</li>
              <li>That the service will be error-free or free from viruses</li>
            </ul>
          </div>

          {/* Limitation of Liability */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Limitation of Liability</h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              To the fullest extent permitted by law, Sagenex shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or relating to your use of the careers portal or any job application process.
            </p>
          </div>

          {/* Changes to Terms */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Changes to Terms</h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              We reserve the right to modify these Terms at any time. We will notify users of any material changes by updating the "Last updated" date at the top of this page. Your continued use of the careers portal after such changes constitutes acceptance of the modified Terms.
            </p>
          </div>

          {/* Contact */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Contact Us</h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              If you have questions about these Terms of Service, please contact us at:
            </p>
            <div className="bg-muted/30 border border-border p-6 rounded-lg">
              <p className="text-sm text-foreground mb-2"><strong>Sagenex</strong></p>
              <p className="text-sm text-muted-foreground mb-2">Email: <a href="mailto:hr@sgxmeta.ai" className="text-primary hover:text-primary/80 underline">hr@sgxmeta.ai</a></p>
              <p className="text-sm text-muted-foreground">Website: <a href="https://sgxmeta.ai" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 underline">sgxmeta.ai</a></p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfService;
