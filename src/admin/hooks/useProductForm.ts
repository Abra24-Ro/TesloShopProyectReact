import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { Product, Size } from "@/interface/product.interface";

export interface FormInputs extends Product {
  files: File[];
}

interface UseProductFormProps {
  product: Product;
}

export const useProductForm = ({ product }: UseProductFormProps) => {
  const labelInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    setValue,
    watch,
  } = useForm<FormInputs>({
    defaultValues: product,
  });

  useEffect(() => {
    setFiles([]);
  }, [product]);

  // Watches
  const selectedSizes = watch("sizes");
  const selectedTags = watch("tags");
  const currentStock = watch("stock");

  // Tag functions
  const addTag = () => {
    const newTag = labelInputRef.current!.value.trim();
    if (newTag === "") return;

    const currentTags = getValues("tags") || [];
    const newTagSet = new Set(currentTags);

    if (newTagSet.size >= 8) {
      toast.error("No puedes agregar más de 8 etiquetas");
      return;
    }

    newTagSet.add(newTag);
    setValue("tags", Array.from(newTagSet));
    labelInputRef.current!.value = "";
  };

  const removeTag = (tag: string) => {
    const tagSet = new Set(getValues("tags"));
    tagSet.delete(tag);
    setValue("tags", Array.from(tagSet));
  };

  // Size functions
  const addSize = (size: Size) => {
    const sizeSet = new Set(getValues("sizes"));
    sizeSet.add(size);
    setValue("sizes", Array.from(sizeSet));
  };

  const removeSize = (size: Size) => {
    const sizeSet = new Set(getValues("sizes"));
    sizeSet.delete(size);
    setValue("sizes", Array.from(sizeSet));
  };

  // Drag & Drop functions
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const droppedFiles = e.dataTransfer.files;

    if (!droppedFiles) return;

    setFiles((prev) => [...prev, ...Array.from(droppedFiles)]);
    const currentFiles = getValues("files") || [];
    setValue("files", [...currentFiles, ...Array.from(droppedFiles)]);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;

    if (!selectedFiles) return;

    setFiles((prev) => [...prev, ...Array.from(selectedFiles)]);
    const currentFiles = getValues("files") || [];
    setValue("files", [...currentFiles, ...Array.from(selectedFiles)]);
  };

  return {
    // Form
    register,
    handleSubmit,
    errors,
    getValues,
    setValue,

    // Watches
    selectedSizes,
    selectedTags,
    currentStock,

    // Tags
    labelInputRef,
    addTag,
    removeTag,

    // Sizes
    addSize,
    removeSize,

    // Images
    dragActive,
    files,
    handleDrag,
    handleDrop,
    handleFileChange,
  };
};