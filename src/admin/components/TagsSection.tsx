import { X, Plus, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { RefObject } from "react";

interface TagsSectionProps {
  selectedTags: string[];
  labelInputRef: RefObject<HTMLInputElement | null>;
  onAddTag: () => void;
  onRemoveTag: (tag: string) => void;
}

export const TagsSection = ({
  selectedTags,
  labelInputRef,
  onAddTag,
  onRemoveTag,
}: TagsSectionProps) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-lg font-light tracking-tight text-gray-900 mb-6">
        Etiquetas
      </h2>

      <div className="space-y-4">
        {/* Tags actuales */}
        {selectedTags.length > 0 && (
          <div>
            <p className="text-xs font-light text-gray-500 mb-3">
              Etiquetas actuales ({selectedTags.length}/8):
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-light group hover:bg-gray-200 transition-colors duration-200"
                >
                  <Tag className="h-3.5 w-3.5" />
                  {tag}
                  <button
                    type="button"
                    onClick={() => onRemoveTag(tag)}
                    className="hover:scale-110 transition-transform duration-200"
                  >
                    <X className="h-3.5 w-3.5 text-gray-500 hover:text-gray-900" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Agregar nueva tag */}
        <div className="pt-4 border-t border-gray-200">
          <p className="text-xs font-light text-gray-500 mb-3">Nueva etiqueta:</p>
          <div className="flex gap-2">
            <input
              ref={labelInputRef}
              type="text"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === ",") {
                  e.preventDefault();
                  onAddTag();
                }
              }}
              placeholder="Escribe y presiona Enter..."
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-light focus:outline-none focus:border-gray-400 transition-colors duration-200"
              maxLength={30}
            />
            <Button
              type="button"
              onClick={onAddTag}
              variant="outline"
              className="border-gray-200 hover:bg-gray-50 font-light rounded-lg px-4"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Presiona Enter o coma (,) para agregar
          </p>
        </div>
      </div>
    </div>
  );
};