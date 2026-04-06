import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Briefcase, Users, ArrowRight } from "lucide-react";
import type { Job } from "@/data/jobs";

const typeLabels: Record<Job["type"], string> = {
  remote: "Remote",
  onsite: "On-site",
  hybrid: "Hybrid",
};

const typeColors: Record<Job["type"], string> = {
  remote: "bg-emerald-50 text-emerald-700 border-emerald-200",
  onsite: "bg-blue-50 text-blue-700 border-blue-200",
  hybrid: "bg-amber-50 text-amber-700 border-amber-200",
};

const JobCard = ({ job }: { job: Job }) => {
  const isClosed = job.status === "closed";

  return (
    <Link
      to={`/jobs/${job.id}`}
      className={`group block border border-border rounded-lg bg-card p-5 transition-all hover:shadow-md hover:border-primary/40 ${isClosed ? "opacity-50" : ""}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
              {job.title}
            </h3>
            <span
              className={`inline-flex items-center text-[11px] font-medium px-2 py-0.5 rounded-full border ${typeColors[job.type]}`}
            >
              {typeLabels[job.type]}
            </span>
            {isClosed && (
              <Badge variant="outline" className="text-[11px]">
                Closed
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground mb-2.5 line-clamp-1">
            {job.shortDescription}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {job.location}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {job.experienceRequired}
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {job.totalPositions} position{job.totalPositions !== 1 ? "s" : ""}
            </span>
            <span className="flex items-center gap-1">
              <Briefcase className="w-3 h-3" />
              {job.department}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-wrap gap-1 justify-end max-w-[180px]">
            {job.skills.slice(0, 2).map((skill) => (
              <span
                key={skill}
                className="text-[11px] px-2 py-0.5 rounded bg-muted text-muted-foreground"
              >
                {skill}
              </span>
            ))}
            {job.skills.length > 2 && (
              <span className="text-[11px] px-2 py-0.5 rounded bg-muted text-muted-foreground">
                +{job.skills.length - 2}
              </span>
            )}
          </div>
          <ArrowRight className="hidden md:block w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
        </div>
      </div>
    </Link>
  );
};

export default JobCard;
