import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Size } from "@/interface/product.interface";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  sizes: Size[]
}

export const ProductCard = ({ name, price, image, category,sizes }: ProductCardProps) => {
 

  return (
    <Card className="group border-0 shadow-none cursor-pointer transition-all duration-300">
      <CardContent className="p-0">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gray-100 rounded-lg mb-4">
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Overlay sutil en hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-300" />

          {/* Botón que aparece en hover - Versión Desktop */}
          <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 hidden sm:block">
            <Button
              size="sm"
              className="w-full bg-white text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300 font-light tracking-wide h-11 rounded-full"
            >
              Agregar al carrito
            </Button>
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          <div className="space-y-1">
            <p className="text-xs font-light text-gray-500 uppercase tracking-wider">
              {category} - <span className="font-bold">{sizes.join(", ")}</span>
            </p>
            <h3 className="font-light text-base sm:text-lg tracking-tight text-gray-900 group-hover:text-gray-600 transition-colors duration-300">
              {name}
            </h3>
          </div>

          <div className="flex items-center justify-between pt-2">
            <p className="font-light text-xl sm:text-2xl text-gray-900">
              ${price}
            </p>

            {/* Botón móvil - siempre visible */}
            <Button
              size="sm"
              variant="outline"
              className="sm:hidden border-gray-200 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300 font-light text-xs px-4 h-9 rounded-full"
            >
              Agregar
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};