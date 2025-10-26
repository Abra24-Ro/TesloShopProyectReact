import { Button } from "@/components/ui/button";
import type { Product } from "@/interface/product.interface";
import { currencyFormatter } from "@/lib/currency-formatter";

import { Edit2, Trash2 } from "lucide-react";
import { Link } from "react-router";

interface AdminProductsPageMobileProps {
  data:
    | {
        products: Product[];
        pages?: number;
      }
    | undefined;
}

export const AdminProductsPageMobile = ({
  data,
}: AdminProductsPageMobileProps) => {
  return (
    <div className="lg:hidden space-y-4">
      {data?.products.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300"
        >
          <div className="p-4">
            <div className="flex gap-4">
              {/* Imagen */}
              <img
                src={product.images[0]}
                alt={product.title}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-lg object-cover border border-gray-200 flex-shrink-0 shadow-sm"
              />

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-base text-gray-900 line-clamp-2">
                  {product.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1">ID: {product.id}</p>

                <div className="mt-2 flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700">
                    {product.gender}
                  </span>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      product.stock < 12
                        ? "bg-red-100 text-red-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {product.stock} unidades
                  </span>
                </div>
              </div>
            </div>

            {/* Detalles */}
            <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-3">
              <div>
                <span className="text-xs font-medium text-gray-500 block">
                  Precio
                </span>
                <span className="text-lg font-semibold text-gray-900 block mt-0.5">
                  {currencyFormatter(product.price)}
                </span>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 block">
                  Tallas
                </span>
                <span className="text-sm text-gray-900 block mt-0.5">
                  {product.sizes}
                </span>
              </div>
            </div>

            {/* Acciones */}
            <div className="mt-4 flex gap-2">
              <Link to={`/admin/products/${product.id}`} className="flex-1">
                <Button
                  variant="outline"
                  className="w-full border-gray-300 hover:bg-gray-100 font-medium rounded-lg h-10 transition-colors"
                >
                  <Edit2 className="h-4 w-4 mr-2" />
                  Editar
                </Button>
              </Link>
              <Button
                variant="outline"
                className="w-auto px-4 border-red-300 text-red-600 hover:bg-red-50 font-medium rounded-lg h-10 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
