import { AdminTitle } from "@/admin/components/AdminTittle";
import { BasicInfoSection } from "@/admin/components/BasicInfoSection";
import { ImagesSection } from "@/admin/components/ImagesSection";
import { SizesSection } from "@/admin/components/SizesSection";
import { StatusSection } from "@/admin/components/StatusSection";
import { TagsSection } from "@/admin/components/TagsSection";
import { useProductForm } from "@/admin/hooks/useProductForm";
import { Loader } from "@/components/custom/Loader";
import { Button } from "@/components/ui/button";

import type { Product } from "@/interface/product.interface";
import { X, Save } from "lucide-react";
import { Link } from "react-router";

interface ProductFormProps {
  title: string;
  subTitle: string;
  product: Product;
  isLoading: boolean;
  onSubmit: (
    productLike: Partial<Product> & { files?: File[] }
  ) => Promise<void>;
}

export const ProductForm = ({
  title,
  subTitle,
  product,
  onSubmit,
  isLoading,
}: ProductFormProps) => {
  const {
    register,
    handleSubmit,
    errors,
    selectedSizes,
    selectedTags,
    currentStock,
    labelInputRef,
    addTag,
    removeTag,
    addSize,
    removeSize,
    dragActive,
    files,
    handleDrag,
    handleDrop,
    handleFileChange,
  } = useProductForm({ product });

  if (isLoading) {
    return <Loader variant="dots" text="Actualizando..." />;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <AdminTitle title={title} subtitle={subTitle} />

        <div className="flex gap-2 sm:gap-3">
          <Link to="/admin/products" className="flex-1 sm:flex-initial">
            <Button
              type="button"
              variant="outline"
              className="w-full sm:w-auto border-gray-200 hover:bg-gray-50 font-light rounded-lg"
            >
              <X className="w-4 h-4 mr-2" />
              Cancelar
            </Button>
          </Link>

          <Button
            type="submit"
            disabled={isLoading}
            className="flex-1 sm:flex-initial bg-gray-900 hover:bg-gray-800 font-light rounded-lg"
          >
            <Save className="w-4 h-4 mr-2" />
            Guardar
          </Button>
        </div>
      </div>

      {/* Grid principal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna izquierda - Formulario */}
        <div className="lg:col-span-2 space-y-6">
          <BasicInfoSection register={register} errors={errors} />
          <SizesSection
            selectedSizes={selectedSizes}
            onAddSize={addSize}
            onRemoveSize={removeSize}
          />
          <TagsSection
          
            selectedTags={selectedTags}
            labelInputRef={labelInputRef}
            onAddTag={addTag}
            onRemoveTag={removeTag}
          />
        </div>

        {/* Columna derecha - Imágenes y Estado */}
        <div className="space-y-6">
          <ImagesSection
            currentImages={product.images}
            newFiles={files}
            dragActive={dragActive}
            onDrag={handleDrag}
            onDrop={handleDrop}
            onFileChange={handleFileChange}
          />
          <StatusSection
            stock={currentStock}
            imagesCount={product.images.length + files.length}
            sizesCount={selectedSizes.length}
          />
        </div>
      </div>
    </form>
  );
};
