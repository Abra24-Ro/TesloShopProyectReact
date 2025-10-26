import { cn } from "@/lib/utils";

interface StatusSectionProps {
  stock: number;
  imagesCount: number;
  sizesCount: number;
}

export const StatusSection = ({ stock, imagesCount, sizesCount }: StatusSectionProps) => {
  const getStockStatus = () => {
    if (stock > 10) {
      return {
        label: "En stock",
        className: "bg-green-50 text-green-700",
      };
    }
    if (stock > 6) {
      return {
        label: "Bajo",
        className: "bg-yellow-50 text-yellow-700",
      };
    }
    return {
      label: "Agotado",
      className: "bg-red-50 text-red-700",
    };
  };

  const stockStatus = getStockStatus();

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-lg font-light tracking-tight text-gray-900 mb-6">
        Estado
      </h2>

      <div className="space-y-3">
        {/* Inventario */}
        <div className="flex items-center justify-between py-2.5">
          <span className="text-sm font-light text-gray-600">Inventario</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-light text-gray-900">{stock}</span>
            <span
              className={cn(
                "px-2.5 py-1 text-xs font-light rounded-full",
                stockStatus.className
              )}
            >
              {stockStatus.label}
            </span>
          </div>
        </div>

        {/* Imágenes */}
        <div className="flex items-center justify-between py-2.5 border-t border-gray-100">
          <span className="text-sm font-light text-gray-600">Imágenes</span>
          <span className="text-sm font-light text-gray-900">{imagesCount}</span>
        </div>

        {/* Tallas */}
        <div className="flex items-center justify-between py-2.5 border-t border-gray-100">
          <span className="text-sm font-light text-gray-600">Tallas</span>
          <span className="text-sm font-light text-gray-900">{sizesCount}</span>
        </div>

        {/* Estado general */}
        <div className="flex items-center justify-between py-2.5 border-t border-gray-100">
          <span className="text-sm font-light text-gray-600">Estado</span>
          <span className="px-2.5 py-1 text-xs font-light bg-green-50 text-green-700 rounded-full">
            Activo
          </span>
        </div>
      </div>
    </div>
  );
};