import Breadcrumbs from "@/components/Breadcrumbs";

const AboutUs = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-hero text-hero-foreground border-b border-border">
        <div className="container mx-auto px-4 pt-6 pb-16">
          <Breadcrumbs items={[{ label: "About Us" }]} />
          <div className="mt-12 max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              About Sagenex
            </h1>
            <p className="text-lg text-hero-foreground/80 leading-relaxed">
              We are a diversified global ecosystem combining blockchain
              technology, digital asset trading, and innovative financial
              solutions. Our mission is to build the future of digital finance
              through trust, innovation, and excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story with Background */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1738&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Modern workspace"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-background/95" />
        </div>
        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Our Story
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              Founded with a vision to revolutionize the digital finance
              landscape, Sagenex has grown from a startup to a global leader in
              blockchain and trading solutions. We operate a diversified
              portfolio of platforms serving clients worldwide.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Our integrated ecosystem includes trading platforms, blockchain
              infrastructure, loyalty programs, business networking, and
              tokenized securities, all built on the principles of innovation,
              trust, and growth.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
