import tesloApi from "@/api/tesloApi";
import type { Product } from "@/interface/product.interface";

export const getProductByIdAction = async (id: string): Promise<Product> => {
  if (!id) throw new Error("Id is required");

  if (id === "new") {
    return {
      id: "new",
      title: "",
      price: 0,
      slug: "",
      description: "",
      images: [],
      sizes: [],
      gender: "men",
      tags: [],
      stock: 0,
    } as unknown as Product;
  }

  const { data } = await tesloApi.get(`/products/${id}`);

  const images = data.images.map((image: string) => {
    if (image.includes("http")) return image;
    return `${import.meta.env.VITE_API_URL}/files/product/${image}`;
  });

  return {
    ...data,
    images,
  };
};
