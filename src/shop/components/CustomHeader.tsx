import { useRef, useState } from "react";
import { TesloLogo } from "@/components/custom/TesloLogo";
import { HeaderSearch, MobileMenu, MobileSearch, Navigation } from "../header";

import { useParams, useSearchParams } from "react-router";
import { AuthButtons } from "./AuthButtons";

export const CustomHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();

  const { gender } = useParams();

  const inputRef = useRef<HTMLInputElement>(null);
  const query = searchParams.get("query") || "";

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsMobileSearchOpen(false);
  };

  const handleMobileSearchToggle = () => {
    setIsMobileSearchOpen(!isMobileSearchOpen);
    setIsMenuOpen(false);
  };

  const handleSearch = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter") return;
    const queryValue = inputRef.current?.value.trim() || "";

    const newSearchParams = new URLSearchParams();

    if (!queryValue) {
      newSearchParams.delete("query");
      return;
    } else {
      newSearchParams.set("query", queryValue);
    }

    newSearchParams.set("query", inputRef.current!.value);
    setSearchParams(newSearchParams);
  };

  return (
    <header className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur-xl border-b border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          {/* Logo */}
          <TesloLogo
            showMobileMenu
            isMenuOpen={isMenuOpen}
            onMenuToggle={handleMenuToggle}
          />

          {/* Navigation - Desktop */}
          <Navigation gender={gender} />

          {/* Search, Auth Buttons */}
          <div className="flex items-center gap-2">
            <HeaderSearch
              inputRef={inputRef}
              onSearch={handleSearch}
              isSearchOpen={isSearchOpen}
              query={query}
              onSearchToggle={() => setIsSearchOpen(!isSearchOpen)}
            />

            <MobileSearch
              inputRef={inputRef}
              onSearch={handleSearch}
              query={query}
              isMobileSearchOpen={isMobileSearchOpen}
              onMobileSearchToggle={handleMobileSearchToggle}
            />

            {/* Auth Buttons Component */}
            <AuthButtons />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <MobileMenu
        gender={gender}
        isMenuOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </header>
  );
};
