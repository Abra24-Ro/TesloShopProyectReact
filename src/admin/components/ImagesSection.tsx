import { Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImagesSectionProps {
  currentImages: string[];
  newFiles: File[];
  dragActive: boolean;
  onDrag: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveImage?: (imageUrl: string) => void;
}

export const ImagesSection = ({
  currentImages,
  newFiles,
  dragActive,
  onDrag,
  onDrop,
  onFileChange,
  onRemoveImage,
}: ImagesSectionProps) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-lg font-light tracking-tight text-gray-900 mb-6">
        Imágenes
      </h2>

      {/* Drag & Drop Zone */}
      <div
        className={cn(
          "relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200",
          dragActive
            ? "border-gray-400 bg-gray-50"
            : "border-gray-300 hover:border-gray-400"
        )}
        onDragEnter={onDrag}
        onDragLeave={onDrag}
        onDragOver={onDrag}
        onDrop={onDrop}
      >
        <input
          type="file"
          multiple
          accept="image/*"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={onFileChange}
        />
        <div className="space-y-3">
          <Upload className="mx-auto h-10 w-10 text-gray-400" />
          <div>
            <p className="text-sm font-light text-gray-900">
              Arrastra imágenes aquí
            </p>
            <p className="text-xs font-light text-gray-500 mt-1">
              o haz clic para seleccionar
            </p>
          </div>
          <p className="text-xs text-gray-400">PNG, JPG hasta 10MB</p>
        </div>
      </div>

      {/* Imágenes actuales */}
      {currentImages.length > 0 && (
        <div className="mt-6 space-y-3">
          <h3 className="text-sm font-light text-gray-600">
            Imágenes actuales ({currentImages.length})
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {currentImages.map((image, index) => (
              <div key={index} className="relative group">
                <img
                  src={image}
                  alt={`Producto ${index + 1}`}
                  className="w-full aspect-square object-cover rounded-lg border border-gray-200"
                />
                {onRemoveImage && (
                  <button
                    type="button"
                    onClick={() => onRemoveImage(image)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Imágenes por cargar */}
      {newFiles.length > 0 && (
        <div className="mt-6 space-y-3">
          <h3 className="text-sm font-light text-gray-600">
            Por cargar ({newFiles.length})
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {newFiles.map((file, index) => (
              <div key={`${file.name}-${index}`} className="relative">
                <img
                  src={URL.createObjectURL(file)}
                  alt={`Nueva ${index + 1}`}
                  className="w-full aspect-square object-cover rounded-lg border border-gray-200"
                />
                <div className="absolute inset-0 bg-black/10 rounded-lg flex items-center justify-center">
                  <span className="text-xs text-white bg-gray-900/80 px-2 py-1 rounded">
                    Nueva
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};