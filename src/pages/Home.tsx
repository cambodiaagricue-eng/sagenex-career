import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { jobs } from "@/data/jobs";
import JobCard from "@/components/JobCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import AnimatedStat from "@/components/AnimatedStat";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import careerHero from "@/assets/career-hero.jpg";
import ecosystemBg from "@/assets/ecosystem-bg.jpg";
import teamCulture from "@/assets/team-culture.jpg";

const openJobs = jobs.filter((j) => j.status === "open");

const values = [
  {
    title: "Innovation & Excellence",
    desc: "Be part of a team that pushes boundaries in digital asset trading and blockchain technology, delivering cutting-edge solutions to global markets.",
  },
  {
    title: "Global Opportunities",
    desc: "Work with a diverse international team across multiple sectors and platforms, with fully remote and flexible work arrangements.",
  },
  {
    title: "Career Development",
    desc: "Benefit from clear progression pathways, structured mentorship programs, and continuous learning opportunities to advance your professional journey.",
  },
  {
    title: "Trust & Integrity",
    desc: "Join an organization built on transparency, ethical practices, and a commitment to fostering a culture of mutual respect and collaboration.",
  },
];

const ecosystem = [
  {
    name: "SG Trading",
    desc: "Our flagship trading platform provides institutional-grade infrastructure for digital asset trading, serving clients across global markets with advanced technology and robust security.",
  },
  {
    name: "SGChain",
    desc: "A decentralized blockchain platform enabling secure, transparent, and scalable solutions for enterprises and developers building the next generation of applications.",
  },
  {
    name: "SGGOLD",
    desc: "An innovative loyalty and rewards program backed by tangible assets, offering customers value preservation and exclusive benefits across our ecosystem.",
  },
  {
    name: "SGBN",
    desc: "A professional networking platform connecting businesses, entrepreneurs, and industry leaders to foster collaboration and drive growth opportunities.",
  },
  {
    name: "SGSE",
    desc: "A regulated securities exchange platform facilitating compliant tokenized securities trading, bridging traditional finance with digital asset innovation.",
  },
];

const perksCategories = [
  {
    category: "Compensation & Recognition",
    items: [
      "Competitive base salary with performance-based bonuses",
      "Equity participation and long-term incentive plans",
    ],
  },
  {
    category: "Work-Life Balance",
    items: [
      "Fully remote work options with flexible scheduling",
      "Generous paid time off and holiday allowances",
    ],
  },
  {
    category: "Health & Wellbeing",
    items: [
      "Comprehensive health, dental, and vision insurance",
      "Mental health support and wellness programs",
    ],
  },
  {
    category: "Professional Development",
    items: [
      "Annual learning budget for courses and certifications",
      "Conference attendance and industry event participation",
    ],
  },
  {
    category: "Team & Culture",
    items: [
      "Global team summits and regional meetups",
      "Collaborative culture with cross-functional growth opportunities",
    ],
  },
];

const Home = () => {
  return (
    <div>
      {/* Hero with Image */}
      <section className="relative overflow-hidden bg-hero text-hero-foreground">
        <div className="absolute inset-0">
          <img
            src={careerHero}
            alt="Sagenex team collaborating"
            className="w-full h-full object-cover opacity-20"
            width={1344}
            height={768}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-hero via-hero/95 to-hero/70" />
        </div>
        <div className="relative container mx-auto px-4 pt-6 pb-20 md:pb-24">
          <Breadcrumbs items={[{ label: "Careers" }]} />
          <div className="mt-10 max-w-xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-hero-foreground/50 mb-3">
              Careers at Sagenex
            </p>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-5 leading-tight">
              Build Your Career with Purpose
            </h1>
            <p className="text-base text-hero-foreground/75 mb-8 leading-relaxed max-w-lg">
              Join our global team of innovators, technologists, and
              professionals shaping the future of digital finance. Discover
              opportunities across our integrated ecosystem of trading platforms
              and blockchain solutions.
            </p>
            <div className="flex gap-3">
              <Button
                asChild
                size="lg"
                className="bg-primary-foreground text-hero hover:bg-primary-foreground/90"
              >
                <Link to="/jobs">
                  View Open Positions <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-b border-border bg-card">
        <div className="container mx-auto px-2 md:px-4 py-4 md:py-6">
          <div className="grid grid-cols-4 gap-2 md:gap-6 text-center">
            <AnimatedStat value={openJobs.length} label="Open Positions" index={0} />
            <AnimatedStat value="5+" label="Platforms" index={1} />
            <AnimatedStat value="Global" label="Remote Friendly" index={2} />
            <AnimatedStat value="6+" label="Sectors" index={3} />
          </div>
        </div>
      </section>

      {/* Why Join - Values */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Why Join Sagenex?
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Innovation. Trust. Growth. — The principles that drive everything we
            build. Discover what makes Sagenex a distinctive place to develop
            your career.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-8 md:gap-12">
          {values.map((v) => (
            <div key={v.title} className="group">
              <div className="border-l-4 border-primary pl-6 py-2">
                <h3 className="font-semibold text-foreground text-lg mb-3">
                  {v.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {v.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ecosystem */}
      <section className="border-y border-border bg-gradient-to-br from-muted/20 via-card to-muted/10">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Ecosystem
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Sagenex operates a diversified portfolio of platforms and services
              across the digital asset and blockchain sectors.
            </p>
          </div>

          {/* Cloud Visualization */}
          <div className="relative max-w-6xl mx-auto min-h-[500px] md:min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* SVG for connecting lines */}
            <motion.svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{ zIndex: 0 }}
            >
              {/* Line to SG Trading (top left) */}
              <motion.line
                x1="50%"
                y1="50%"
                x2="25%"
                y2="5%"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.3 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2, ease: "easeInOut" }}
              />
              {/* Line to SGChain (top right) */}
              <motion.line
                x1="50%"
                y1="50%"
                x2="95%"
                y2="25%"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.3 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.4, ease: "easeInOut" }}
              />
              {/* Line to SGGOLD (bottom right) */}
              <motion.line
                x1="50%"
                y1="50%"
                x2="72%"
                y2="70%"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.3 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.6, ease: "easeInOut" }}
              />
              {/* Line to SGBN (bottom left) */}
              <motion.line
                x1="50%"
                y1="50%"
                x2="35%"
                y2="95%"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.3 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.8, ease: "easeInOut" }}
              />
              {/* Line to SGSE (left) */}
              <motion.line
                x1="50%"
                y1="50%"
                x2="5%"
                y2="35%"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.3 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 1.0, ease: "easeInOut" }}
              />
            </motion.svg>

            {/* Central Hub */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-20 h-20 md:w-32 md:h-32 rounded-full bg-primary flex items-center justify-center shadow-2xl border-2 md:border-4 border-primary/20">
                <span className="text-white font-bold text-xs md:text-xl text-center leading-tight">
                  Sagenex
                  <br />
                  Ecosystem
                </span>
              </div>
            </div>

            {/* Orbital Platforms */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 1.4 }}
              className="absolute top-4 left-1/4 transform -translate-x-1/2 z-20"
            >
              <div className="group cursor-pointer">
                <div className="px-3 py-1.5 md:px-6 md:py-3 bg-card border border-primary md:border-2 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 relative">
                  <span className="text-xs md:text-sm font-semibold text-foreground">
                    SG Trading
                  </span>
                </div>
                <div className="absolute hidden group-hover:block top-full mt-2 w-64 bg-card border border-border p-3 rounded-lg shadow-xl z-20">
                  <p className="text-xs text-muted-foreground">
                    Advanced crypto & digital asset trading platform
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 1.6 }}
              className="absolute top-1/4 right-4 z-20"
            >
              <div className="group cursor-pointer">
                <div className="px-3 py-1.5 md:px-6 md:py-3 bg-card border border-primary md:border-2 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 relative">
                  <span className="text-xs md:text-sm font-semibold text-foreground">
                    SGChain
                  </span>
                </div>
                <div className="absolute hidden group-hover:block top-full mt-2 w-64 bg-card border border-border p-3 rounded-lg shadow-xl z-20 right-0">
                  <p className="text-xs text-muted-foreground">
                    Decentralized blockchain platform
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 1.8 }}
              className="absolute bottom-1/4 right-1/4 transform translate-x-4 md:translate-x-8 z-20"
            >
              <div className="group cursor-pointer">
                <div className="px-3 py-1.5 md:px-6 md:py-3 bg-card border border-primary md:border-2 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 relative">
                  <span className="text-xs md:text-sm font-semibold text-foreground">
                    SGGOLD
                  </span>
                </div>
                <div className="absolute hidden group-hover:block top-full mt-2 w-48 md:w-64 bg-card border border-border p-3 rounded-lg shadow-xl z-20 right-0 md:left-0">
                  <p className="text-xs text-muted-foreground">
                    Gold-backed loyalty rewards program
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 2.0 }}
              className="absolute bottom-4 left-1/3 z-20"
            >
              <div className="group cursor-pointer">
                <div className="px-3 py-1.5 md:px-6 md:py-3 bg-card border border-primary md:border-2 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 relative">
                  <span className="text-xs md:text-sm font-semibold text-foreground">
                    SGBN
                  </span>
                </div>
                <div className="absolute hidden group-hover:block bottom-full mb-2 w-64 bg-card border border-border p-3 rounded-lg shadow-xl z-20">
                  <p className="text-xs text-muted-foreground">
                    Professional business networking platform
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 2.2 }}
              className="absolute top-1/3 left-4 z-20"
            >
              <div className="group cursor-pointer">
                <div className="px-3 py-1.5 md:px-6 md:py-3 bg-card border border-primary md:border-2 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 relative">
                  <span className="text-xs md:text-sm font-semibold text-foreground">
                    SGSE
                  </span>
                </div>
                <div className="absolute hidden group-hover:block top-full mt-2 w-64 bg-card border border-border p-3 rounded-lg shadow-xl z-20">
                  <p className="text-xs text-muted-foreground">
                    Tokenized securities exchange platform
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Perks & Benefits with Team Photo */}
      <section className="relative overflow-hidden border-y border-border">
        <div className="absolute inset-0">
          <img
            src={teamCulture}
            alt="Sagenex team culture"
            className="w-full h-full object-cover"
            loading="lazy"
            width={1344}
            height={768}
          />
          <div className="absolute inset-0 bg-background/95" />
        </div>
        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Total Rewards & Benefits
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              We believe in rewarding talent and fostering an environment where
              our people can thrive. Our comprehensive benefits package is
              designed to support your professional development, health, and
              overall wellbeing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {perksCategories.map((category) => (
              <div
                key={category.category}
                className="space-y-4 bg-card/80 backdrop-blur-sm p-6 rounded-lg border border-border shadow-sm"
              >
                <h3 className="text-lg font-semibold text-foreground border-b-2 border-primary pb-2">
                  {category.category}
                </h3>
                <ul className="space-y-3">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <span className="text-sm text-muted-foreground leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-4 py-20">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Current Opportunities
              </h2>
              <p className="text-sm text-muted-foreground">
                Explore our latest openings and find your next role
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="hidden md:flex"
            >
              <Link to="/jobs">
                View All Positions <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
          <div className="space-y-3">
            {openJobs.slice(0, 3).map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
          <div className="mt-8 md:hidden">
            <Button asChild variant="outline" size="lg" className="w-full">
              <Link to="/jobs">
                View All Positions <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
