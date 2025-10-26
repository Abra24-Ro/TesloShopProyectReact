import { Search} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { RefObject } from "react";

interface HeaderSearchProps {
  isSearchOpen: boolean;
  onSearchToggle: () => void;
  inputRef: RefObject<HTMLInputElement | null>;
  onSearch: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  query: string;
  
}

export const HeaderSearch = ({
  isSearchOpen,
  onSearchToggle,
  inputRef,
  onSearch,
  query
}: HeaderSearchProps) => {
  // Maneja el blur del input
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    // Pequeño delay para permitir click en el botón X
    e.preventDefault();
    setTimeout(() => {
      onSearchToggle();
    }, 150);
  };

  return (
    <div className="hidden md:block">
      {isSearchOpen ? (
        <div className="flex items-center space-x-2 animate-in fade-in slide-in-from-right-5 duration-300">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              ref={inputRef}
              placeholder="Buscar..."
              className="pl-11 pr-4 w-72 h-11 bg-gray-50 border-gray-200 rounded-full text-sm focus:bg-white transition-all duration-300"
              autoFocus
              onKeyDown={onSearch}
              onBlur={handleBlur}
              defaultValue={query}
            />
          </div>
        
        </div>
      ) : (
        <Button
          variant="ghost"
          size="icon"
          className="hover:bg-gray-50 transition-all duration-300"
          onClick={onSearchToggle}
        >
          <Search className="h-5 w-5 text-gray-700" />
        </Button>
      )}
    </div>
  );
};