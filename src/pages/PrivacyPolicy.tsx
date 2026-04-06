import Breadcrumbs from "@/components/Breadcrumbs";

const PrivacyPolicy = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-hero text-hero-foreground border-b border-border">
        <div className="container mx-auto px-4 pt-6 pb-12">
          <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
          <div className="mt-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              Privacy Policy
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
              Sagenex ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our careers portal and apply for positions with our company.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
            </p>
          </div>

          {/* Information We Collect */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Information We Collect</h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              We may collect information about you in a variety of ways. The information we may collect via the careers portal includes:
            </p>
            <div className="space-y-4">
              <div className="border-l-4 border-primary pl-6 py-2">
                <h3 className="text-lg font-semibold text-foreground mb-2">Personal Data</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Personally identifiable information, such as your name, email address, phone number, resume, and other information you voluntarily provide to us when you apply for a position.
                </p>
              </div>
              <div className="border-l-4 border-primary pl-6 py-2">
                <h3 className="text-lg font-semibold text-foreground mb-2">Application Data</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Information about your education, work history, skills, and other professional qualifications submitted as part of your job application.
                </p>
              </div>
              <div className="border-l-4 border-primary pl-6 py-2">
                <h3 className="text-lg font-semibold text-foreground mb-2">Usage Data</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Information about how you access and use our careers portal, including your IP address, browser type, operating system, and referring URLs.
                </p>
              </div>
            </div>
          </div>

          {/* Use of Information */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Use of Your Information</h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              We use the information we collect in the following ways:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
              <li>To process and evaluate your job applications</li>
              <li>To communicate with you about your application and potential employment opportunities</li>
              <li>To verify your identity and conduct background checks as permitted by law</li>
              <li>To maintain records of our recruitment and hiring processes</li>
              <li>To improve our careers portal and recruitment processes</li>
              <li>To comply with legal obligations and protect our legal rights</li>
            </ul>
          </div>

          {/* Disclosure of Information */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Disclosure of Your Information</h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              We may share information we have collected about you in certain situations:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
              <li><strong>By Law or to Protect Rights:</strong> If we believe disclosure is necessary to comply with legal obligations or protect our rights</li>
              <li><strong>Third-Party Service Providers:</strong> We may share your information with third parties that perform services for us, such as applicant tracking systems</li>
              <li><strong>Business Transfers:</strong> We may share or transfer your information in connection with a merger, acquisition, or sale of assets</li>
            </ul>
          </div>

          {/* Data Retention */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Data Retention</h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              We will retain your application materials for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. If you are hired, your application information may become part of your employee file.
            </p>
          </div>

          {/* Your Rights */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Your Privacy Rights</h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              Depending on your location, you may have certain rights regarding your personal information:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
              <li>The right to access your personal information</li>
              <li>The right to correct inaccurate or incomplete information</li>
              <li>The right to request deletion of your information</li>
              <li>The right to object to or restrict processing of your information</li>
              <li>The right to data portability</li>
            </ul>
            <p className="text-base text-muted-foreground leading-relaxed mt-4">
              To exercise these rights, please contact us at <a href="mailto:hr@sgxmeta.ai" className="text-primary hover:text-primary/80 underline">hr@sgxmeta.ai</a>
            </p>
          </div>

          {/* Security */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Security of Your Information</h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              We use administrative, technical, and physical security measures to help protect your personal information. However, no security system is impenetrable, and we cannot guarantee the security of our systems or your information.
            </p>
          </div>

          {/* Contact */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Contact Us</h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              If you have questions or comments about this Privacy Policy, please contact us at:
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

export default PrivacyPolicy;
