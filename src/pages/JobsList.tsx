import { useState, useEffect } from "react";
import { jobs } from "@/data/jobs";
import JobCard from "@/components/JobCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import JobCardSkeleton from "@/components/skeletons/JobCardSkeleton";

const departments = ["All", ...Array.from(new Set(jobs.map((j) => j.department)))];

const JobsList = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "open" | "closed">("all");
  const [dept, setDept] = useState("All");
  const [loading, setLoading] = useState(true);

  // Simulate loading on first visit
  useEffect(() => {
    const hasVisited = sessionStorage.getItem('jobsListVisited');
    if (!hasVisited) {
      const timer = setTimeout(() => {
        setLoading(false);
        sessionStorage.setItem('jobsListVisited', 'true');
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setLoading(false);
    }
  }, []);

  const filtered = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.department.toLowerCase().includes(search.toLowerCase()) ||
      job.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
    const matchesFilter =
      filter === "all" || job.status === filter;
    const matchesDept = dept === "All" || job.department === dept;
    return matchesSearch && matchesFilter && matchesDept;
  });

  const openCount = jobs.filter((j) => j.status === "open").length;

  return (
    <div>
      <section className="bg-hero text-hero-foreground">
        <div className="container mx-auto px-4 pt-6 pb-10">
          <Breadcrumbs items={[{ label: "Careers", href: "/" }, { label: "Open Positions" }]} />
          <div className="mt-6">
            <h1 className="text-2xl font-bold tracking-tight mb-1">Open Positions</h1>
            <p className="text-sm text-hero-foreground/60">{openCount} positions currently available at Sagenex</p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-6">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by title, department, or skill..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 h-9 text-sm"
            />
          </div>
          <div className="flex gap-1 bg-muted rounded-lg p-0.5">
            {(["all", "open", "closed"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors capitalize ${
                  filter === f ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Department tabs */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {departments.map((d) => (
            <button
              key={d}
              onClick={() => setDept(d)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                dept === d
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Results */}
        {loading ? (
          <>
            <div className="h-4 bg-muted rounded w-32 mb-3 animate-pulse"></div>
            <div className="space-y-2.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <JobCardSkeleton key={i} />
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="text-xs text-muted-foreground mb-3">{filtered.length} position{filtered.length !== 1 ? "s" : ""} found</p>
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground border border-dashed border-border rounded-lg">
                <p>No positions found matching your criteria.</p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {filtered.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default JobsList;
