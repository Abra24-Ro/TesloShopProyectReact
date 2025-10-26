import { Button } from "@/components/ui/button";

import { Filter, Grid, List } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { FilterSidebar } from "./FilterSidebar";
import { useState } from "react";
import { useSearchParams } from "react-router";
import type { Product } from "@/interface/product.interface";

interface Props {
  products: Product[];
}

export const ProductsGrid = ({ products }: Props) => {
  const [showFilters, setShowFilters] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const viewMode = searchParams.get("viewMode") || "grid";

  const handleViewModeChange = (mode: "grid" | "list") => {
    searchParams.set("viewMode", mode);
    setSearchParams(searchParams);
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12">
      <div className="container mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10 sm:mb-12 lg:mb-16 gap-4">
          <div className="flex items-center space-x-3 sm:space-x-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-tight text-gray-900">
              Productos
            </h2>
            <span className="text-sm sm:text-base font-light text-gray-500">
              ({products.length})
            </span>
          </div>

          <div className="flex gap-2 items-center space-x-2 sm:space-x-3">
            {/* Botón Filtros - Solo móvil */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(true)}
              className="lg:hidden border-gray-200 hover:bg-gray-50 text-gray-700 font-light h-10 px-3 sm:px-4 rounded-lg"
            >
              <Filter className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Filtros</span>
            </Button>

            {/* Toggle de vista - Todas las pantallas */}
            <div className="flex border border-gray-200 rounded-lg overflow-hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleViewModeChange("grid")}
                className={`rounded-none border-r border-gray-200 h-12 w-12 sm:w-auto sm:px-4 p-0 transition-all duration-300 ${
                  viewMode === "grid"
                    ? "bg-gray-900 text-white hover:bg-gray-800"
                    : "hover:bg-gray-50 text-gray-700"
                }`}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleViewModeChange("list")}
                className={`rounded-none h-12 w-12 sm:w-auto sm:px-4 p-0 transition-all duration-300 ${
                  viewMode === "list"
                    ? "bg-gray-900 text-white hover:bg-gray-800"
                    : "hover:bg-gray-50 text-gray-700"
                }`}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex gap-8 lg:gap-12">
          {/* Filters Sidebar - Desktop */}
          <div className="hidden lg:block">
            <FilterSidebar isMobile={false} />
          </div>

          {/* Mobile Filters Modal */}
          <FilterSidebar
            isOpen={showFilters}
            onClose={() => setShowFilters(false)}
            isMobile={true}
          />

          {/* Products Grid/List */}
          <div className="flex-1">
            {viewMode === "grid" ? (
              // Vista Grid
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.title}
                    price={product.price}
                    image={product.images[0]}
                    category={product.gender}
                    sizes={product.sizes}
                  />
                ))}
              </div>
            ) : (
              // Vista List
              <div className="space-y-6">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="flex flex-col sm:flex-row gap-6 bg-white rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-300"
                  >
                    {/* Imagen */}
                    <div className="sm:w-64 sm:h-64 flex-shrink-0">
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 p-6 flex flex-col justify-between">
                      <div className="space-y-2">
                        <p className="text-xs font-light text-gray-500 uppercase tracking-wider">
                          {product.gender} /{" "}
                          <span className="font-bold">
                            {product.sizes.join(", ")}
                          </span>
                        </p>
                        <h3 className="text-xl sm:text-2xl font-light tracking-tight text-gray-900">
                          {product.title}
                        </h3>
                        <p className="text-sm text-gray-600 font-light">
                          Descripción del producto. Lorem ipsum dolor sit amet
                          consectetur adipisicing elit.
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <p className="text-2xl sm:text-3xl font-light text-gray-900">
                          ${product.price}
                        </p>
                        <Button className="bg-gray-900 hover:bg-gray-800 text-white h-11 px-6 rounded-full font-light tracking-wide">
                          Agregar al carrito
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
