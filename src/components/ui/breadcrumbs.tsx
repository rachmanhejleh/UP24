import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="flex items-center text-sm font-medium text-gray-500 mb-6 sm:mb-8 overflow-x-auto whitespace-nowrap pb-2 scrollbar-hide">
      <Link 
        href="/" 
        className="flex items-center hover:text-[var(--color-neon-blue)] transition-colors"
        aria-label="Home"
      >
        <Home className="w-4 h-4" />
      </Link>
      
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        
        return (
          <div key={`${item.label}-${index}`} className="flex items-center">
            <ChevronRight className="w-4 h-4 mx-2 flex-shrink-0 text-gray-400" />
            
            {isLast || !item.href ? (
              <span className="text-gray-800 dark:text-gray-200" aria-current={isLast ? "page" : undefined}>
                {item.label}
              </span>
            ) : (
              <Link 
                href={item.href} 
                className="hover:text-[var(--color-neon-blue)] transition-colors"
              >
                {item.label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
