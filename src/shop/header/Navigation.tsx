import { cn } from "@/lib/utils";
import { Link } from "react-router";
import { defaultNavItems, isActiveLink } from "@/lib/navigation-utils";

interface NavigationProps {
  items?: Array<{ label: string; href: string }>;
  gender?: string;
}

export const Navigation = ({ items, gender }: NavigationProps) => {
  const navItems = items || defaultNavItems;

  return (
    <nav className="hidden md:flex items-center space-x-8 lg:space-x-12">
      {navItems.map((item) => {
        const isActive = isActiveLink(item.href, gender);
        
        return (
          <Link
            key={item.label}
            to={item.href}
            className={cn(
              "text-sm font-light tracking-wide transition-all duration-300 relative group py-2",
              isActive 
                ? "text-gray-900" 
                : "text-gray-600 hover:text-gray-900"
            )}
          >
            {/* Texto del link */}
            <span className={cn(
              "relative",
              isActive && "font-medium"
            )}>
              {item.label}
            </span>
            
            {/* Línea inferior - Más sutil y elegante */}
            <span
              className={cn(
                "absolute -bottom-1 left-0 right-0 h-[1.5px] bg-gray-900 transition-all duration-500 ease-out",
                isActive 
                  ? "opacity-100 scale-x-100" 
                  : "opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100"
              )}
            />
            
            {/* Efecto de fondo sutil en hover */}
            <span className="absolute inset-x-0 -inset-y-2 bg-gray-50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
          </Link>
        );
      })}
    </nav>
  );
};