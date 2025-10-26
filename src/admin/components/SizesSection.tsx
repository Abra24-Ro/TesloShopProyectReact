import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Size } from "@/interface/product.interface";

interface SizesSectionProps {
  selectedSizes: Size[];
  onAddSize: (size: Size) => void;
  onRemoveSize: (size: Size) => void;
}

const availableSizes: Size[] = ["XS", "S", "M", "L", "XL", "XXL"];

export const SizesSection = ({ selectedSizes, onAddSize, onRemoveSize }: SizesSectionProps) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-lg font-light tracking-tight text-gray-900 mb-6">
        Tallas Disponibles
      </h2>

      {/* Tallas seleccionadas */}
      {selectedSizes.length > 0 && (
        <div className="mb-4">
          <p className="text-xs font-light text-gray-500 mb-3">Seleccionadas:</p>
          <div className="flex flex-wrap gap-2">
            {selectedSizes.map((size) => (
              <span
                key={size}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-light group cursor-pointer hover:bg-gray-800 transition-colors duration-200"
              >
                {size}
                <button
                  type="button"
                  onClick={() => onRemoveSize(size)}
                  className="hover:scale-110 transition-transform duration-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Todas las tallas disponibles */}
      <div className="pt-4 border-t border-gray-200">
        <p className="text-xs font-light text-gray-500 mb-3">Añadir tallas:</p>
        <div className="flex flex-wrap gap-2">
          {availableSizes.map((size) => {
            const isSelected = selectedSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => onAddSize(size)}
                disabled={isSelected}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-light transition-all duration-200",
                  isSelected
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 cursor-pointer"
                )}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};