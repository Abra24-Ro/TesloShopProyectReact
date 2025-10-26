import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, X } from "lucide-react";

interface MobileSearchProps {
  isMobileSearchOpen: boolean;
  onMobileSearchToggle: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
  onSearch: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  query: string;
}

export const MobileSearch = ({
  isMobileSearchOpen,
  onMobileSearchToggle,
  inputRef,
  onSearch,
  query,
}: MobileSearchProps) => {
  const handleBlur = () => {
    // Pequeño delay para permitir click en el botón X
    setTimeout(() => {
      onMobileSearchToggle();
    }, 150);
  };

  return (
    <>
      {/* Mobile Search Button */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden hover:bg-transparent h-9 w-9"
        onClick={onMobileSearchToggle}
        onMouseDown={(e) => e.preventDefault()} // Previene blur antes del click
      >
        {isMobileSearchOpen ? (
          <X className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
        ) : (
          <Search className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
        )}
      </Button>

      {/* Mobile Search Bar */}
      {isMobileSearchOpen && (
        <div className="absolute top-full left-0 right-0 border-t border-gray-100 bg-white/95 backdrop-blur-xl animate-in slide-in-from-top duration-300">
          <div className="container mx-auto px-4 sm:px-6 py-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                ref={inputRef}
                placeholder="Buscar productos..."
                className="pl-11 pr-4 w-full h-11 bg-gray-50 border-gray-200 rounded-full text-sm focus:bg-white transition-all duration-300"
                autoFocus
                onKeyDown={onSearch}
                onBlur={handleBlur}
                defaultValue={query}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};