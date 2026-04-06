const JobCardSkeleton = () => {
  return (
    <div className="border border-border bg-card p-6 rounded-lg animate-pulse">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1 space-y-3">
          <div className="h-6 bg-muted rounded w-3/4"></div>
          <div className="flex flex-wrap gap-2">
            <div className="h-5 bg-muted rounded w-20"></div>
            <div className="h-5 bg-muted rounded w-24"></div>
            <div className="h-5 bg-muted rounded w-16"></div>
          </div>
          <div className="h-4 bg-muted rounded w-full"></div>
          <div className="h-4 bg-muted rounded w-5/6"></div>
        </div>
        <div className="flex-shrink-0">
          <div className="h-10 bg-muted rounded w-32"></div>
        </div>
      </div>
    </div>
  );
};

export default JobCardSkeleton;
