import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

const Breadcrumbs = ({ items }: { items: BreadcrumbItem[] }) => {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm">
      <Link
        to="/"
        className="text-hero-foreground/60 hover:text-hero-foreground transition-colors"
      >
        <Home className="w-3.5 h-3.5" />
      </Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <ChevronRight className="w-3.5 h-3.5 text-hero-foreground/40" />
          {item.href ? (
            <Link
              to={item.href}
              className="text-hero-foreground/60 hover:text-hero-foreground transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-hero-foreground/90 font-medium">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
};

export default Breadcrumbs;
