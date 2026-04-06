const PageSkeleton = () => {
  return (
    <div className="animate-pulse">
      {/* Hero Skeleton */}
      <div className="bg-muted/50 h-80 md:h-96">
        <div className="container mx-auto px-4 pt-6">
          <div className="h-4 bg-muted rounded w-32 mb-12"></div>
          <div className="space-y-4 mt-16 max-w-xl">
            <div className="h-12 bg-muted rounded w-3/4"></div>
            <div className="h-6 bg-muted rounded w-full"></div>
            <div className="h-6 bg-muted rounded w-5/6"></div>
            <div className="h-12 bg-muted rounded w-48 mt-8"></div>
          </div>
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="container mx-auto px-4 py-20">
        <div className="space-y-8">
          <div className="h-8 bg-muted rounded w-64"></div>
          <div className="grid md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-3 border-l-4 border-muted pl-6 py-4">
                <div className="h-6 bg-muted rounded w-48"></div>
                <div className="h-4 bg-muted rounded w-full"></div>
                <div className="h-4 bg-muted rounded w-5/6"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageSkeleton;
