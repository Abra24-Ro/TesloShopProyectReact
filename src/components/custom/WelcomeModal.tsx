import { useState, useEffect } from "react";
import { X, Github, Linkedin, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";

export const WelcomeModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Se muestra cada vez que se carga la página
    setIsOpen(true);
  }, []);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] animate-in fade-in duration-300" />

      {/* Modal */}
      <div className="fixed inset-0 z-[101] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-in zoom-in-95 duration-300">
          {/* Header con botón cerrar */}
          <div className="relative border-b border-gray-100 p-6 pb-4">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>

            <div className="text-center">
              <h2 className="text-3xl font-light tracking-[0.2em] text-gray-900 mb-2">
                TESLO
              </h2>
              <p className="text-sm font-light text-gray-500">Shop</p>
            </div>
          </div>

          {/* Contenido */}
          <div className="p-6 space-y-6">
            {/* Mensaje principal */}
            <div className="text-center space-y-2">
              <p className="text-base font-light text-gray-700 leading-relaxed">
                Proyecto desarrollado con fines educativos siguiendo el curso de{" "}
                <span className="font-medium text-gray-900">
                  Fernando Herrera
                </span>
              </p>
              <p className="text-sm font-light text-gray-500">
                React: de cero a experto - Edición 2025
              </p>
            </div>

            {/* Separador */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-500 font-light">
                  Desarrollado por
                </span>
              </div>
            </div>

            {/* Info del desarrollador */}
            <div className="text-center">
              <p className="text-lg font-medium text-gray-900 mb-1">RaroDev</p>
              <p className="text-sm font-light text-gray-500 mb-4">
                Estudiante de Ingenieria de software y desarrollo web full stack
              </p>

              {/* Redes sociales */}
              <div className="flex items-center justify-center gap-2">
                <a
                  href="https://github.com/Abra24-Ro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
                >
                  <Github className="h-5 w-5 text-gray-700" />
                </a>
                <a
                  href="https://www.linkedin.com/in/robinson-ojeda-9273a4346/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
                >
                  <Linkedin className="h-5 w-5 text-gray-700" />
                </a>
              </div>
            </div>

            {/* Link al curso */}
            <a
              href="https://cursos.devtalles.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-all duration-200 group"
            >
              <Coffee className="h-4 w-4 text-gray-600 group-hover:text-gray-900 transition-colors" />
              <span className="text-sm font-light text-gray-600 group-hover:text-gray-900 transition-colors">
                Ver curso de Fernando Herrera - DevTalles
              </span>
            </a>

            {/* Botón continuar */}
            <Button
              onClick={() => setIsOpen(false)}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white h-11 rounded-full font-light transition-all duration-300"
            >
              Continuar a la tienda
            </Button>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-100 px-6 py-4">
            <p className="text-xs font-light text-gray-500 text-center">
              © {new Date().getFullYear()} • Proyecto educativo sin fines
              comerciales
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
