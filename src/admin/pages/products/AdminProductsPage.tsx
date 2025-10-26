import { AdminTitle } from "@/admin/components/AdminTittle";
import { CustomPagination } from "@/components/custom/CustomPagination";
import { Button } from "@/components/ui/button";
import {
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  Table,
} from "@/components/ui/table";

import { useProducts } from "@/shop/hooks/useProducts";
import { PlusIcon, Edit2, Trash2, Package } from "lucide-react";
import { Link } from "react-router";
import { AdminProductsPageMobile } from "./AdminProductsPageMobile";
import { Loader } from "@/components/custom/Loader";
import { currencyFormatter } from "@/lib/currency-formatter";
import { EmptyState } from "@/components/custom/EmptyState";

export const AdminProductsPage = () => {
  const { data, isLoading } = useProducts();

  if (isLoading) return <Loader variant="dots" />;

  // Si no hay productos, se muestra mensaje una sola vez
  if (!data?.products || data.products.length === 0) {
    return (
      <EmptyState
        message="No hay productos disponibles"
        actionLabel="Agregar producto"
        actionLink="/admin/products/new"
        icon={Package}
        fullScreen
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <AdminTitle
            title="Productos"
            subtitle="Administra tu catálogo de productos"
          />

          <Link to="/admin/products/new" className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto bg-gray-900 hover:bg-gray-800 text-white h-11 px-6 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:shadow-md">
              <PlusIcon className="h-4 w-4" />
              <span>Nuevo Producto</span>
            </Button>
          </Link>
        </div>

        {/* Tabla Desktop */}
        <div className="hidden lg:block bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50 border-b border-gray-200">
                <TableHead>Producto</TableHead>
                <TableHead>Precio</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Tallas</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="flex items-center gap-4">
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-14 h-14 rounded-lg object-cover border border-gray-200"
                      />
                      <div>
                        <p className="font-medium text-sm text-gray-900">
                          {product.title}
                        </p>
                        <p className="text-xs text-gray-500">
                          ID: {product.id}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{currencyFormatter(product.price)}</TableCell>
                  <TableCell>{product.gender}</TableCell>
                  <TableCell>{product.stock}</TableCell>
                  <TableCell>{product.sizes}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Link to={`/admin/products/${product.id}`}>
                        <Button variant="ghost" size="icon">
                          <Edit2 className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Vista móvil */}
        <AdminProductsPageMobile data={data} />

        {/* Paginación */}
        {data.pages && data.pages > 1 && (
          <div className="flex justify-center pt-2">
            <CustomPagination totalPages={data.pages} />
          </div>
        )}
      </div>
    </div>
  );
};
