import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getProductByIdAction } from "../actions/get-product-by-id.action";
import { createUpdateProductAction } from "../actions/create-update-product.action";
import type { Product } from "@/interface/product.interface";

export const useProduct = (id: string) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductByIdAction(id),
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });

  const mutation = useMutation({
    mutationFn: createUpdateProductAction,
    onSuccess: (product: Product) => {
      // Invalida la lista general de productos
      queryClient.invalidateQueries({ queryKey: ["products"] });

      // Invalida y actualiza el producto actual
      queryClient.invalidateQueries({ queryKey: ["product", product.id] });
      queryClient.setQueryData(["product", product.id], product);
    },
  });

  return {
    ...query,
    mutation,
  };
};
