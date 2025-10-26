import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";

interface FilterSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  isMobile?: boolean;
}

export const FilterSidebar = ({
  isOpen = true,
  onClose,
  isMobile = false,
}: FilterSidebarProps) => {
  // Bloquear scroll del body cuando el modal está abierto
  useEffect(() => {
    if (isMobile && isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup al desmontar
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobile, isOpen]);

  const [searchParams, setSearchParams] = useSearchParams();

  const currentSizes = searchParams.get("sizes")?.split(",") || [];
  const currentPrice = searchParams.get("price") || "any";

  const handleSizeChanged = (size: string) => {
    const newSizes = currentSizes.includes(size)
      ? currentSizes.filter((s) => s !== size)
      : [...currentSizes, size];

    searchParams.set("page", "1"); // Resetear a la página 1 al cambiar filtros
    searchParams.set("sizes", newSizes.join(","));
    setSearchParams(searchParams);
  };

  const sizes = [
    { id: "xs", label: "XS" },
    { id: "s", label: "S" },
    { id: "m", label: "M" },
    { id: "l", label: "L" },
    { id: "xl", label: "XL" },
    { id: "xxl", label: "XXL" },
  ];

  const handlePriceChanged = (price: string) => {
    searchParams.set("page", "1"); // Resetear a la página 1 al cambiar filtros
    searchParams.set("price", price);
    setSearchParams(searchParams);
  };

  const FilterContent = () => (
    <div className="space-y-8">
      {/* Header - Solo móvil */}
      {isMobile && (
        <div className="flex items-center justify-between pb-2">
          <h3 className="text-xl font-light tracking-tight text-gray-900">
            Filtros
          </h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="hover:bg-gray-100 rounded-full h-10 w-10"
          >
            <X className="h-5 w-5 text-gray-600" />
          </Button>
        </div>
      )}

      {/* Header - Desktop */}
      {!isMobile && (
        <div>
          <h3 className="text-xl font-light tracking-tight text-gray-900">
            Filtros
          </h3>
        </div>
      )}

      {/* Sizes */}
      <div className="space-y-4">
        <h4 className="text-sm font-light tracking-wider uppercase text-gray-700">
          Tallas
        </h4>
        <div className="grid grid-cols-3 gap-2">
          {sizes.map((size) => (
            <Button
              key={size.id}
              variant={currentSizes.includes(size.id) ? "default" : "outline"}
              size="sm"
              className="h-10 border-gray-200 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300 font-light rounded-md"
              onClick={() => handleSizeChanged(size.id)}
            >
              {size.label}
            </Button>
          ))}
        </div>
      </div>

      <Separator className="bg-gray-200" />

      {/* Price Range */}
      <div className="space-y-4">
        <h4 className="text-sm font-light tracking-wider uppercase text-gray-700">
          Precio
        </h4>
        <RadioGroup defaultValue="" className="space-y-3">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <RadioGroupItem
              value="any"
              checked={currentPrice === "any"}
              id="priceAny"
              onClick={() => handlePriceChanged("any")}
              className="border-gray-300 text-gray-900"
            />
            <Label
              htmlFor="priceAny"
              className="text-sm font-light text-gray-600 cursor-pointer group-hover:text-gray-900 transition-colors duration-300"
            >
              Cualquier precio
            </Label>
          </div>
          <div className="flex items-center space-x-3 group cursor-pointer">
            <RadioGroupItem
              value="0-50"
              id="price1"
              checked={currentPrice === "0-50"}
              onClick={() => handlePriceChanged("0-50")}
              className="border-gray-300 text-gray-900"
            />
            <Label
              htmlFor="price1"
              className="text-sm font-light text-gray-600 cursor-pointer group-hover:text-gray-900 transition-colors duration-300"
            >
              $0 - $50
            </Label>
          </div>
          <div className="flex items-center space-x-3 group cursor-pointer">
            <RadioGroupItem
              value="50-100"
              id="price2"
              checked={currentPrice === "50-100"}
              onClick={() => handlePriceChanged("50-100")}
              className="border-gray-300 text-gray-900"
            />
            <Label
              htmlFor="price2"
              className="text-sm font-light text-gray-600 cursor-pointer group-hover:text-gray-900 transition-colors duration-300"
            >
              $50 - $100
            </Label>
          </div>
          <div className="flex items-center space-x-3 group cursor-pointer">
            <RadioGroupItem
              value="100-200"
              checked={currentPrice === "100-200"}
              onClick={() => handlePriceChanged("100-200")}
              id="price3"
              className="border-gray-300 text-gray-900"
            />
            <Label
              htmlFor="price3"
              className="text-sm font-light text-gray-600 cursor-pointer group-hover:text-gray-900 transition-colors duration-300"
            >
              $100 - $200
            </Label>
          </div>
          <div className="flex items-center space-x-3 group cursor-pointer">
            <RadioGroupItem
              value="200+"
              id="price4"
              checked={currentPrice === "200+"}
              onClick={() => handlePriceChanged("200+")}
              className="border-gray-300 text-gray-900"
            />
            <Label
              htmlFor="price4"
              className="text-sm font-light text-gray-600 cursor-pointer group-hover:text-gray-900 transition-colors duration-300"
            >
              $200+
            </Label>
          </div>
        </RadioGroup>
      </div>

      <Separator className="bg-gray-200" />

      {/* Clear Filters Button */}
      <Button
        variant="ghost"
        className="w-full justify-center text-sm font-light text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-all duration-300"
      >
        Limpiar filtros
      </Button>

      {/* Apply Button - Solo móvil */}
      {isMobile && (
        <Button
          onClick={onClose}
          className="w-full bg-gray-900 hover:bg-gray-800 text-white h-12 rounded-lg font-light tracking-wide transition-all duration-300"
        >
          Aplicar filtros
        </Button>
      )}
    </div>
  );

  // Versión Desktop
  if (!isMobile) {
    return (
      <div className="w-64">
        <FilterContent />
      </div>
    );
  }

  // Versión Móvil con overlay y animación
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] animate-in fade-in duration-300 lg:hidden"
        onClick={onClose}
      />

      {/* Modal Sidebar */}
      <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-white z-[70] shadow-2xl animate-in slide-in-from-right duration-300 lg:hidden">
        <div className="h-full overflow-y-auto p-6">
          <FilterContent />
        </div>
      </div>
    </>
  );
};

// ==================== Ejemplo de uso ====================
export const FilterSidebarExample = () => {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Botón para abrir filtros móviles */}
      <Button
        onClick={() => setIsMobileFilterOpen(true)}
        className="lg:hidden mb-8"
      >
        Abrir Filtros Móviles
      </Button>

      <div className="flex gap-8">
        {/* Desktop - Siempre visible */}
        <div className="hidden lg:block">
          <FilterSidebar isMobile={false} />
        </div>

        {/* Móvil - Modal */}
        <FilterSidebar
          isOpen={isMobileFilterOpen}
          onClose={() => setIsMobileFilterOpen(false)}
          isMobile={true}
        />

        {/* Contenido principal */}
        <div className="flex-1">
          <div className="bg-white p-8 rounded-lg">
            <h2 className="text-2xl font-light mb-4">Productos</h2>
            <p className="text-gray-600">Contenido principal aquí...</p>
          </div>
        </div>
      </div>
    </div>
  );
};
