import { Button } from "@/components/ui/button";

interface CustomJumbotronProps {
  title: string;
  subtitle?: string;
}

export default function CustomJumbotron({ 
  title, 
  subtitle
}: CustomJumbotronProps) {
  const defaultSubtitle =
    "Descubre nuestra amplia gama de productos de alta calidad y encuentra justo lo que necesitas para cada ocasión.";

  return (
    <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12">
      <div className="container mx-auto text-center max-w-4xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-gray-900 mb-6 sm:mb-8">
          {title}
        </h1>
        
        <p className="text-base sm:text-lg lg:text-xl font-light text-gray-600 mb-10 sm:mb-12 max-w-2xl mx-auto leading-relaxed">
          {subtitle || defaultSubtitle}
        </p>
        
        <Button 
          size="lg" 
          className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8 sm:px-10 h-12 sm:h-14 text-sm sm:text-base font-light tracking-wide transition-all duration-300"
        >
          Explorar Colección
        </Button>
      </div>
    </section>
  );
}