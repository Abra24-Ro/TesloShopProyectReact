import { cn } from "@/lib/utils";
import type { UseFormRegister, FieldErrors } from "react-hook-form";
import type { FormInputs } from "@/admin/hooks/useProductForm";

interface BasicInfoSectionProps {
  register: UseFormRegister<FormInputs>;
  errors: FieldErrors<FormInputs>;
}

export const BasicInfoSection = ({
  register,
  errors,
}: BasicInfoSectionProps) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-lg font-light tracking-tight text-gray-900 mb-6">
        Información del Producto
      </h2>

      <div className="space-y-5">
        {/* Título */}
        <div>
          <label className="block text-sm font-light text-gray-600 mb-2">
            Título
          </label>
          <input
            type="text"
            {...register("title", { required: "El título es requerido" })}
            className={cn(
              "w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-light focus:outline-none focus:border-gray-400 transition-colors duration-200",
              errors.title && "border-red-500 focus:border-red-500"
            )}
            placeholder="Nombre del producto"
          />
          {errors.title && (
            <span className="text-red-500 text-xs mt-1 block">
              {errors.title.message}
            </span>
          )}
        </div>

        {/* Precio y Stock */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-light text-gray-600 mb-2">
              Precio
            </label>
            <input
              type="number"
              step="0.01"
              {...register("price", {
                required: "El precio es requerido",
                min: { value: 0.01, message: "El precio debe ser mayor a 0" },
              })}
              className={cn(
                "w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-light focus:outline-none focus:border-gray-400 transition-colors duration-200",
                errors.price && "border-red-500 focus:border-red-500"
              )}
              placeholder="0.00"
            />
            {errors.price && (
              <span className="text-red-500 text-xs mt-1 block">
                {errors.price.message}
              </span>
            )}
          </div>

          <div>
            <label className="block text-sm font-light text-gray-600 mb-2">
              Stock
            </label>
            <input
              type="number"
              {...register("stock", {
                required: "El stock es requerido",
                min: { value: 0, message: "El stock no puede ser negativo" },
              })}
              className={cn(
                "w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-light focus:outline-none focus:border-gray-400 transition-colors duration-200",
                errors.stock && "border-red-500 focus:border-red-500"
              )}
              placeholder="0"
            />
            {errors.stock && (
              <span className="text-red-500 text-xs mt-1 block">
                {errors.stock.message}
              </span>
            )}
          </div>
        </div>

        {/* Slug y Género */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-light text-gray-600 mb-2">
              Slug
            </label>
            <input
              type="text"
              {...register("slug", {
                required: "El slug es requerido",
                validate: (value) =>
                  !/\s/.test(value) || "El slug no puede tener espacios",
              })}
              className={cn(
                "w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-light focus:outline-none focus:border-gray-400 transition-colors duration-200",
                errors.slug && "border-red-500 focus:border-red-500"
              )}
              placeholder="producto-ejemplo"
            />
            {errors.slug && (
              <span className="text-red-500 text-xs mt-1 block">
                {errors.slug.message}
              </span>
            )}
          </div>

          <div>
            <label className="block text-sm font-light text-gray-600 mb-2">
              Género
            </label>
            <select
              {...register("gender", { required: true })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-light focus:outline-none focus:border-gray-400 transition-colors duration-200"
            >
              <option value="men">Hombre</option>
              <option value="women">Mujer</option>
              <option value="unisex">Unisex</option>
              <option value="kid">Niños</option>
            </select>
          </div>
        </div>

        {/* Descripción */}
        <div>
          <label className="block text-sm font-light text-gray-600 mb-2">
            Descripción
          </label>
          <textarea
            {...register("description", {
              required: "La descripción es requerida",
              minLength: {
                value: 50,
                message: "La descripción debe tener al menos 50 caracteres",
              },
              maxLength: {
                value: 1000,
                message: "La descripción no debe exceder 1000 caracteres",
              },
            })}
            rows={5}
            className={cn(
              "w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-light focus:outline-none focus:border-gray-400 transition-colors duration-200 resize-none",
              errors.description && "border-red-500 focus:border-red-500"
            )}
            placeholder="Describe tu producto..."
          />
          {errors.description && (
            <span className="text-red-500 text-xs mt-1 block">
              {errors.description.message}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
