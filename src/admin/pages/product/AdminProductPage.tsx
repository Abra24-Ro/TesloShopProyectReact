import { Navigate, useNavigate, useParams } from "react-router";
import { useProduct } from "@/admin/hooks/useProduct";
import { Loader } from "@/components/custom/Loader";
import { ProductForm } from "./ui/ProductForm";
import type { Product } from "@/interface/product.interface";
import { toast } from "sonner";

export const AdminProductPage = () => {
  const { id } = useParams();
  const { isLoading, data: product, isError, mutation } = useProduct(id || "");

  const { isPending } = mutation;

  const navigate = useNavigate();

  const productTitle = id === "new" ? "Nuevo Producto" : "Editar Producto";
  const productSubtitle =
    id === "new"
      ? "Crea un nuevo producto para tu catálogo"
      : "Modifica los detalles del producto";

  const handleSubmit = async (
    productLike: Partial<Product> & { files?: File[] }
  ) => {
    await mutation.mutateAsync(productLike, {
      onSuccess: (data) => {
        toast.success("Producto actualizado correctamente", {
          position: "top-center",
        });
        navigate(`/admin/products/${data.id}`);
      },
      onError: (error) => {
        toast.error(error.message || "Error al actualizar el producto", {
          position: "top-center",
        });
      },
    });
  };

  if (isError) {
    return <Navigate to="/admin/products" />;
  }

  if (isLoading) return <Loader variant="dots" text="Buscando..." />;

  if (!product) return <Navigate to="/admin/products" />;

  return (
    <ProductForm
      title={productTitle}
      subTitle={productSubtitle}
      product={product}
      onSubmit={handleSubmit}
      isLoading={isPending}
    />
  );
};
