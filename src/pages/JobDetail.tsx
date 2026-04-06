import { useParams, Link } from "react-router-dom";
import { jobs } from "@/data/jobs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  MapPin,
  Clock,
  Briefcase,
  Users,
  Calendar,
  ExternalLink,
  CheckCircle2,
  CircleDot,
  Lock,
  Building2,
} from "lucide-react";

const typeLabels: Record<string, string> = {
  remote: "Remote",
  onsite: "On-site",
  hybrid: "Hybrid",
};

const BulletSection = ({
  title,
  items,
  icon: Icon,
}: {
  title: string;
  items: string[];
  icon: React.ElementType;
}) => (
  <div>
    <h2 className="text-base font-semibold text-foreground mb-3 flex items-center gap-2">
      <Icon className="w-4 h-4 text-primary" />
      {title}
    </h2>
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex items-start gap-2.5 text-sm text-muted-foreground"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const JobDetail = () => {
  const { id } = useParams();
  const job = jobs.find((j) => j.id === id);

  if (!job) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-xl font-bold text-foreground mb-3">
          Position Not Found
        </h1>
        <p className="text-sm text-muted-foreground mb-5">
          This job doesn't exist or has been removed.
        </p>
        <Button asChild variant="outline" size="sm">
          <Link to="/jobs">← Back to Jobs</Link>
        </Button>
      </div>
    );
  }

  const isClosed = job.status === "closed";

  return (
    <div>
      {/* Hero */}
      <section className="bg-hero text-hero-foreground">
        <div className="container mx-auto px-4 pt-6 pb-10">
          <Breadcrumbs
            items={[
              { label: "Careers", href: "/" },
              { label: "Open Positions", href: "/jobs" },
              { label: job.title },
            ]}
          />
          <div className="mt-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <h1 className="text-2xl font-bold tracking-tight">
                  {job.title}
                </h1>
                {isClosed && (
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-hero-foreground/10 text-hero-foreground/60 border border-hero-foreground/20">
                    Closed
                  </span>
                )}
              </div>
              <p className="text-sm text-hero-foreground/60">
                {job.department} · {job.location} · {typeLabels[job.type]}
              </p>
            </div>
            {!isClosed && job.applyLinkType === "public" && (
              <Button
                asChild
                size="lg"
                className="bg-primary-foreground text-hero hover:bg-primary-foreground/90 shrink-0"
              >
                <a
                  href={job.applyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply Now <ExternalLink className="w-4 h-4 ml-1" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-8">
            {/* Warning Message for Restricted Jobs */}
            {!isClosed && job.applyLinkType !== "public" && (
              <div className="p-4 md:p-5 border-2 border-red-500/40 rounded-lg bg-red-50 dark:bg-red-950/20">
                <div className="flex items-start gap-2 md:gap-3">
                  {job.applyLinkType === "locked" ? (
                    <Lock className="w-4 h-4 md:w-5 md:h-5 text-red-600 dark:text-red-500 shrink-0 mt-0.5" />
                  ) : (
                    <Building2 className="w-4 h-4 md:w-5 md:h-5 text-red-600 dark:text-red-500 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-xs md:text-sm font-semibold text-red-900 dark:text-red-400 mb-1 md:mb-2">
                      {job.applyLinkType === "locked" ? "Closed for Public Access" : "Internal Candidates Only"}
                    </p>
                    <p className="text-[11px] md:text-xs text-red-700 dark:text-red-300 leading-relaxed">
                      {job.applyLinkType === "locked" 
                        ? "We apologize, but this position is currently closed for public applications. This role is invite-only and accessible through employee referrals. If you are a Sagenex employee, you may refer qualified candidates through our internal referral program."
                        : "We apologize, but this position is exclusively available to current Sagenex employees seeking internal role transitions or career advancement within the company. External applications are not being accepted at this time."}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div>
              <h2 className="text-base font-semibold text-foreground mb-2">
                About the Role
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {job.description}
              </p>
            </div>

            {job.responsibilities.length > 0 && (
              <BulletSection
                title="Key Responsibilities"
                items={job.responsibilities}
                icon={CircleDot}
              />
            )}

            {job.requirements.length > 0 && (
              <BulletSection
                title="Requirements"
                items={job.requirements}
                icon={CheckCircle2}
              />
            )}

            {job.benefits.length > 0 && (
              <BulletSection
                title="Benefits & Perks"
                items={job.benefits}
                icon={CheckCircle2}
              />
            )}

            <div>
              <h2 className="text-base font-semibold text-foreground mb-3">
                Required Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="text-xs font-normal px-2.5 py-1"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {isClosed && (
              <div className="bg-muted rounded-lg p-5 border border-border">
                <p className="font-medium text-foreground text-sm mb-1">
                  This position is closed
                </p>
                <p className="text-xs text-muted-foreground">
                  Applications are no longer being accepted. View{" "}
                  <Link
                    to="/jobs"
                    className="text-primary underline underline-offset-2"
                  >
                    open positions
                  </Link>{" "}
                  instead.
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="border border-border rounded-lg p-5 bg-card">
              <h3 className="font-semibold text-foreground text-sm mb-4">
                Job Details
              </h3>
              <div className="space-y-3.5 text-sm">
                {[
                  { icon: MapPin, label: "Location", value: job.location },
                  {
                    icon: Briefcase,
                    label: "Work Type",
                    value: typeLabels[job.type],
                  },
                  {
                    icon: Clock,
                    label: "Experience",
                    value: job.experienceRequired,
                  },
                  {
                    icon: Users,
                    label: "Positions",
                    value: job.totalPositions.toString(),
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <item.icon className="w-4 h-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-[11px] text-muted-foreground leading-none mb-0.5">
                        {item.label}
                      </p>
                      <p className="text-sm text-foreground">{item.value}</p>
                    </div>
                  </div>
                ))}
                {job.salary && (
                  <div className="flex items-center gap-3">
                    <span className="w-4 h-4 shrink-0 text-muted-foreground text-center font-semibold text-xs">
                      $
                    </span>
                    <div>
                      <p className="text-[11px] text-muted-foreground leading-none mb-0.5">
                        Salary
                      </p>
                      <p className="text-sm text-foreground">{job.salary}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
                  <div>
                    <p className="text-[11px] text-muted-foreground leading-none mb-0.5">
                      Posted
                    </p>
                    <p className="text-sm text-foreground">
                      {new Date(job.postedDate).toLocaleDateString("en-US", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
                {job.deadline && (
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-[11px] text-muted-foreground leading-none mb-0.5">
                        Deadline
                      </p>
                      <p className="text-sm text-foreground">
                        {new Date(job.deadline).toLocaleDateString("en-US", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {!isClosed && job.applyLinkType === "public" && (
              <Button asChild className="w-full" size="lg">
                <a
                  href={job.applyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply for this Position{" "}
                  <ExternalLink className="w-4 h-4 ml-1" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
