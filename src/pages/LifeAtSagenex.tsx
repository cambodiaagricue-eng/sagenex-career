import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ArrowRight } from "lucide-react";

const LifeAtSagenex = () => {
  const cultureValues = [
    {
      title: "Collaborative Environment",
      description:
        "Work alongside talented professionals from diverse backgrounds, fostering innovation through teamwork and shared expertise.",
    },
    {
      title: "Global Impact",
      description:
        "Contribute to projects that serve clients worldwide, making a real difference in the digital finance ecosystem.",
    },
    {
      title: "Recognition & Growth",
      description:
        "Your achievements are celebrated, and your career progression is supported through continuous learning opportunities.",
    },
    {
      title: "Work-Life Balance",
      description:
        "We believe in sustainable success, offering flexible arrangements and supporting your wellbeing inside and outside of work.",
    },
    {
      title: "Innovation First",
      description:
        "Be at the forefront of blockchain and digital finance innovation, working with cutting-edge technologies.",
    },
    {
      title: "Inclusive Culture",
      description:
        "Join a diverse, supportive community where every voice matters and authenticity is valued.",
    },
  ];

  const workingAtSagenex = [
    {
      title: "Flexible Work Arrangements",
      description:
        "Choose where and how you work best with our fully remote-friendly policies and flexible scheduling options.",
    },
    {
      title: "Professional Development",
      description:
        "Access continuous learning resources, attend industry conferences, and participate in mentorship programs.",
    },
    {
      title: "Global Team Events",
      description:
        "Connect with colleagues through regular team summits, virtual socials, and regional meetups.",
    },
    {
      title: "Cutting-Edge Projects",
      description:
        "Work on innovative solutions across our ecosystem of trading platforms and blockchain technologies.",
    },
  ];

  return (
    <div>
      {/* Hero Section with Background Image */}
      <section className="relative overflow-hidden bg-hero text-hero-foreground">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1548&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Team collaboration at Sagenex"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-hero/95 via-hero/90 to-hero/85" />
        </div>
        <div className="relative container mx-auto px-4 pt-6 pb-32 md:pb-40">
          <Breadcrumbs
            items={[
              { label: "Careers", href: "/" },
              { label: "Life at Sagenex" },
            ]}
          />
          <div className="mt-16 max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
              Life at Sagenex
            </h1>
            <p className="text-lg text-hero-foreground/80 mb-8 leading-relaxed">
              Discover what it's like to be part of a global team building the
              future of digital finance. At Sagenex, we combine innovation,
              collaboration, and purpose to create an environment where talented
              professionals thrive.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary-foreground text-hero hover:bg-primary-foreground/90"
            >
              <Link to="/jobs">
                Explore Open Positions <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Culture & Values */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Culture & Values
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Our culture is built on the foundation of innovation, trust, and
            mutual respect. We foster an environment where every team member can
            contribute, grow, and succeed.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-1 max-w-6xl mx-auto">
          {cultureValues.map((value, index) => (
            <div
              key={value.title}
              className="group relative bg-card border border-border p-8 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <div className="absolute top-4 right-4 text-6xl font-bold text-primary/5 group-hover:text-primary-foreground/10">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="text-lg font-bold mb-3 relative z-10">
                {value.title}
              </h3>
              <p className="text-sm leading-relaxed relative z-10 group-hover:text-primary-foreground/90">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Working at Sagenex */}
      <section className="border-y border-border bg-gradient-to-br from-muted/30 to-muted/10">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Working at Sagenex
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              We provide the tools, resources, and environment you need to do
              your best work while maintaining a healthy work-life balance.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {workingAtSagenex.map((item, index) => (
              <div
                key={item.title}
                className="group bg-card border-2 border-border p-8 hover:border-primary hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div className="shrink-0">
                    <div className="w-16 h-16 border-4 border-primary flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diversity & Inclusion */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Diversity & Inclusion
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed mb-8">
            We are committed to building a diverse and inclusive workplace where
            everyone feels valued, respected, and empowered to bring their
            authentic selves to work. Our team spans across continents,
            cultures, and backgrounds, united by a shared passion for innovation
            and excellence.
          </p>
          <div className="grid sm:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary mb-2">Global</p>
              <p className="text-sm text-muted-foreground">Remote Teams</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary mb-2">30+</p>
              <p className="text-sm text-muted-foreground">
                Countries Represented
              </p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary mb-2">Equal</p>
              <p className="text-sm text-muted-foreground">
                Opportunity Employer
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-card">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Ready to Join Our Team?
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-8">
              Explore our current openings and find the role that's right for
              you. We're always looking for talented individuals who share our
              passion for innovation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link to="/jobs">
                  View Open Positions <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/">Learn More About Sagenex</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LifeAtSagenex;
