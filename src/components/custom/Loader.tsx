interface LoaderProps {
    size?: "sm" | "md" | "lg" | "xl";
    text?: string;
    fullScreen?: boolean;
    variant?: "default" | "dots" | "pulse";
  }
  
  export const Loader = ({ 
    size = "md", 
    text, 
    fullScreen = false,
    variant = "default" 
  }: LoaderProps) => {
    const sizes = {
      sm: "h-6 w-6",
      md: "h-10 w-10",
      lg: "h-16 w-16",
      xl: "h-24 w-24"
    };
  
    const textSizes = {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-base",
      xl: "text-lg"
    };
  
    const containerClasses = fullScreen
      ? "fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm"
      : "flex items-center justify-center min-h-[60vh]";
  
    // Spinner circular (default)
    const SpinnerVariant = () => (
      <div className={`${sizes[size]} animate-spin`}>
        <div className="h-full w-full border-4 border-gray-200 border-t-gray-900 rounded-full"></div>
      </div>
    );
  
    // Tres puntos
    const DotsVariant = () => (
      <div className="flex items-center gap-2">
        <div className="h-3 w-3 bg-gray-900 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
        <div className="h-3 w-3 bg-gray-900 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
        <div className="h-3 w-3 bg-gray-900 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
      </div>
    );
  
    // Pulso (Logo Teslo)
    const PulseVariant = () => (
      <div className={`${sizes[size]} flex items-center justify-center`}>
        <div className="relative">
          <div className="text-4xl font-light tracking-[0.3em] text-gray-900 animate-pulse">
            T
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-full w-full border-2 border-gray-300 rounded-full animate-ping opacity-20"></div>
          </div>
        </div>
      </div>
    );
  
    return (
      <div className={containerClasses}>
        <div className="flex flex-col items-center gap-4">
          {/* Variantes de loader */}
          {variant === "default" && <SpinnerVariant />}
          {variant === "dots" && <DotsVariant />}
          {variant === "pulse" && <PulseVariant />}
  
          {/* Texto opcional */}
          {text && (
            <p className={`${textSizes[size]} font-light text-gray-600 animate-pulse`}>
              {text}
            </p>
          )}
        </div>
      </div>
    );
  };
  
  // ==================== Ejemplos de uso ====================
  // export const LoaderExamples = () => {
  //   return (
  //     <div className="min-h-screen bg-gray-50 p-8 space-y-12">
  //       {/* Título */}
  //       <div>
  //         <h1 className="text-3xl font-light tracking-tight text-gray-900 mb-2">
  //           Loader Components
  //         </h1>
  //         <p className="text-sm font-light text-gray-500">
  //           Componentes de carga minimalistas estilo Teslo
  //         </p>
  //       </div>
  
  //       {/* Spinner Default */}
  //       <div className="space-y-4">
  //         <h2 className="text-lg font-light text-gray-900">Spinner (Default)</h2>
  //         <div className="grid grid-cols-1 sm:grid-cols-4 gap-8">
  //           <div className="bg-white p-8 rounded-xl border border-gray-200 flex flex-col items-center gap-3">
  //             <Loader size="sm" />
  //             <span className="text-xs text-gray-500">Small</span>
  //           </div>
  //           <div className="bg-white p-8 rounded-xl border border-gray-200 flex flex-col items-center gap-3">
  //             <Loader size="md" />
  //             <span className="text-xs text-gray-500">Medium</span>
  //           </div>
  //           <div className="bg-white p-8 rounded-xl border border-gray-200 flex flex-col items-center gap-3">
  //             <Loader size="lg" />
  //             <span className="text-xs text-gray-500">Large</span>
  //           </div>
  //           <div className="bg-white p-8 rounded-xl border border-gray-200 flex flex-col items-center gap-3">
  //             <Loader size="xl" />
  //             <span className="text-xs text-gray-500">Extra Large</span>
  //           </div>
  //         </div>
  //       </div>
  
  //       {/* Con texto */}
  //       <div className="space-y-4">
  //         <h2 className="text-lg font-light text-gray-900">Con texto</h2>
  //         <div className="bg-white p-12 rounded-xl border border-gray-200">
  //           <Loader size="lg" text="Cargando productos..." />
  //         </div>
  //       </div>
  
  //       {/* Variante Dots */}
  //       <div className="space-y-4">
  //         <h2 className="text-lg font-light text-gray-900">Dots Variant</h2>
  //         <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
  //           <div className="bg-white p-12 rounded-xl border border-gray-200">
  //             <Loader variant="dots" />
  //           </div>
  //           <div className="bg-white p-12 rounded-xl border border-gray-200">
  //             <Loader variant="dots" text="Procesando..." />
  //           </div>
  //         </div>
  //       </div>
  
  //       {/* Variante Pulse */}
  //       <div className="space-y-4">
  //         <h2 className="text-lg font-light text-gray-900">Pulse Variant (Logo Teslo)</h2>
  //         <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
  //           <div className="bg-white p-12 rounded-xl border border-gray-200">
  //             <Loader variant="pulse" size="xl" />
  //           </div>
  //           <div className="bg-white p-12 rounded-xl border border-gray-200">
  //             <Loader variant="pulse" size="xl" text="Iniciando..." />
  //           </div>
  //         </div>
  //       </div>
  
  //       {/* Full Screen Example */}
  //       <div className="space-y-4">
  //         <h2 className="text-lg font-light text-gray-900">Full Screen</h2>
  //         <div className="bg-white p-8 rounded-xl border border-gray-200">
  //           <p className="text-sm font-light text-gray-600 mb-4">
  //             Usa <code className="px-2 py-1 bg-gray-100 rounded text-xs">fullScreen={true}</code> para cubrir toda la pantalla
  //           </p>
  //           <code className="text-xs bg-gray-900 text-white p-3 rounded block">
  //             {`<Loader fullScreen size="lg" text="Cargando..." />`}
  //           </code>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // };