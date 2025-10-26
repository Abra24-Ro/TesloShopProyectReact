
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";

interface TesloLogoProps {
  // Props para el menú móvil
  showMobileMenu?: boolean;
  isMenuOpen?: boolean;
  onMenuToggle?: () => void;

  // Personalización
  logoText?: string;
  logoSize?: "sm" | "md" | "lg";
  className?: string;
  logoClassName?: string;

  // Tema visual
  theme?: "light" | "dark" | "neutral"; 

  // Navegación
  href?: string;
  onClick?: () => void;
}

export const TesloLogo = ({
  showMobileMenu = false,
  isMenuOpen = false,
  onMenuToggle,
  logoText = "TESLO",
  logoSize = "md",
  className = "",
  logoClassName = "",
  theme = "light", 
  href = "/",
  onClick,
}: TesloLogoProps) => {
  // Tamaños de texto
  const sizeClasses = {
    sm: "text-lg sm:text-xl tracking-[0.15em] sm:tracking-[0.18em]",
    md: "text-lg sm:text-xl md:text-2xl tracking-[0.15em] sm:tracking-[0.2em]",
    lg: "text-xl sm:text-2xl md:text-3xl tracking-[0.18em] sm:tracking-[0.22em]",
  };


  const colorThemes = {
    light: "text-gray-900 hover:opacity-70",
    dark: "text-white hover:text-neutral-300",
    neutral: "text-neutral-300 hover:text-white", 
  };

  return (
    <div className={`flex items-center space-x-2 sm:space-x-8 ${className}`}>
      {/* Botón del menú móvil */}
      {showMobileMenu && (
        <Button
          variant="ghost"
          size="icon"
          className={`md:hidden -ml-2 hover:bg-transparent h-9 w-9 sm:h-10 sm:w-10 ${
            theme === "dark" || theme === "neutral" ? "text-white" : "text-gray-900"
          }`}
          onClick={onMenuToggle}
        >
          {isMenuOpen ? (
            <X className="h-4 w-4 sm:h-5 sm:w-5" />
          ) : (
            <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
          )}
        </Button>
      )}

      {/* Logo con navegación o acción */}
      {onClick ? (
        <button
          onClick={onClick}
          className={`${sizeClasses[logoSize]} font-light transition-all duration-300 cursor-pointer no-underline ${colorThemes[theme]} ${logoClassName}`}
        >
          {logoText}
        </button>
      ) : (
        <Link
          to={href}
          className={`${sizeClasses[logoSize]} font-light transition-all duration-300 cursor-pointer no-underline ${colorThemes[theme]} ${logoClassName}`}
        >
          {logoText}
        </Link>
      )}
    </div>
  );
};
