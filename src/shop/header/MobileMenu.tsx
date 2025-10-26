import { useEffect, useRef } from "react";
import { defaultNavItems, isActiveLink } from "@/lib/navigation-utils";
import { cn } from "@/lib/utils";
import { Link } from "react-router";

interface NavItem {
  label: string;
  href: string;
}

interface MobileMenuProps {
  isMenuOpen: boolean;
  onClose: () => void;
  items?: NavItem[];
  gender?: string;
}

export const MobileMenu = ({
  isMenuOpen,
  onClose,
  items = defaultNavItems,
  gender,
}: MobileMenuProps) => {
  const menuRef = useRef<HTMLDivElement>(null);

  // Cierra el menú si el usuario hace clic fuera
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen, onClose]);

  if (!isMenuOpen) return null;

  return (
    <div
      ref={menuRef}
      className={cn(
        "absolute top-full left-0 right-0 z-50 md:hidden border-t border-gray-200",
        "bg-white/90 backdrop-blur-2xl shadow-lg animate-in fade-in slide-in-from-top duration-300"
      )}
    >
      <nav
        className={cn(
          "container mx-auto flex flex-col px-6 py-6 space-y-5 overflow-y-auto max-h-[85vh]",
          "transition-all duration-300 ease-out"
        )}
      >
        {items.map((item) => {
          const active = isActiveLink(item.href, gender);

          return (
            <Link
              key={item.label}
              to={item.href}
              onClick={onClose}
              className={cn(
                "relative text-base font-light tracking-wide",
                "transition-all duration-300 ease-out transform",
                active
                  ? "font-medium text-gray-900"
                  : "text-gray-700 hover:text-gray-900 hover:translate-x-2",
                "after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-gray-900 hover:after:w-6 after:transition-all after:duration-300"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};
