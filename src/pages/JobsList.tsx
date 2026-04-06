import { useState, useEffect } from "react";
import { jobs } from "@/data/jobs";
import JobCard from "@/components/JobCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import JobCardSkeleton from "@/components/skeletons/JobCardSkeleton";
import { motion, AnimatePresence } from "framer-motion";

const departments = ["All", ...Array.from(new Set(jobs.map((j) => j.department)))];
const JOBS_PER_PAGE = 8;

const JobsList = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "open" | "closed">("all");
  const [dept, setDept] = useState("All");
  const [loading, setLoading] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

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

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, filter, dept]);

  // Pagination calculations
  const totalPages = Math.ceil(filtered.length / JOBS_PER_PAGE);
  const startIndex = (currentPage - 1) * JOBS_PER_PAGE;
  const endIndex = startIndex + JOBS_PER_PAGE;
  const paginatedJobs = filtered.slice(startIndex, endIndex);

  const openCount = jobs.filter((j) => j.status === "open").length;

  // Filter Panel Component
  const FilterPanel = () => (
    <div className="space-y-5">
      <div>
        <h3 className="font-semibold text-foreground text-xs mb-2.5">Status</h3>
        <div className="flex flex-col gap-1.5">
          {(["all", "open", "closed"] as const).map((f) => (
            <label
              key={f}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <input
                type="radio"
                name="status"
                checked={filter === f}
                onChange={() => setFilter(f)}
                className="w-3.5 h-3.5 text-primary focus:ring-primary focus:ring-2 focus:ring-offset-0 cursor-pointer"
              />
              <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors capitalize">
                {f}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-foreground text-xs mb-2.5">Department</h3>
        <div className="flex flex-col gap-1.5">
          {departments.map((d) => (
            <label
              key={d}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <input
                type="radio"
                name="department"
                checked={dept === d}
                onChange={() => setDept(d)}
                className="w-3.5 h-3.5 text-primary focus:ring-primary focus:ring-2 focus:ring-offset-0 cursor-pointer"
              />
              <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                {d}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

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
        <div className="flex gap-6">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-6 border border-border rounded-lg p-5 bg-card">
              <h2 className="font-bold text-foreground mb-4 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </h2>
              <FilterPanel />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Search and Mobile Filter Button */}
            <div className="flex gap-3 mb-5">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by title, department, or skill..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 h-10 text-sm"
                />
              </div>
              <Button
                onClick={() => setFilterOpen(true)}
                variant="outline"
                className="lg:hidden shrink-0"
                size="default"
              >
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Filters
              </Button>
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
                  <>
                    <div className="space-y-2.5">
                      {paginatedJobs.map((job) => (
                        <JobCard key={job.id} job={job} />
                      ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                      <div className="flex items-center justify-center gap-2 mt-8">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                          disabled={currentPage === 1}
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </Button>
                        
                        <div className="flex gap-1">
                          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <Button
                              key={page}
                              variant={currentPage === page ? "default" : "outline"}
                              size="sm"
                              onClick={() => setCurrentPage(page)}
                              className="w-9"
                            >
                              {page}
                            </Button>
                          ))}
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                          disabled={currentPage === totalPages}
                        >
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Overlay */}
      <AnimatePresence>
        {filterOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setFilterOpen(false)}
            />
            
            {/* Panel */}
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 bg-card border-t border-border rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto"
            >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-foreground flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5" />
                Filters
              </h2>
              <button
                onClick={() => setFilterOpen(false)}
                className="p-2 hover:bg-muted rounded-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterPanel />
            <Button
              onClick={() => setFilterOpen(false)}
              className="w-full mt-6"
              size="lg"
            >
              Apply Filters
            </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default JobsList;
