import { TesloLogo } from "@/components/custom/TesloLogo";

export const CustonFooter = () => {
  return (
    <footer className="border-t border-gray-100 bg-gray-50/50 mt-24 sm:mt-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        {/* Main Footer Content */}
        <div className="py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-16">
            {/* Brand Section */}
            <TesloLogo logoSize="lg" />

            {/* Products */}
            <div>
              <h4 className="text-xs sm:text-sm font-medium tracking-wider uppercase text-gray-900 mb-4 sm:mb-6">
                Productos
              </h4>
              <ul className="space-y-3 sm:space-y-4">
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base font-light text-gray-600 hover:text-gray-900 transition-colors duration-300 inline-block relative group"
                  >
                    Camisetas
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base font-light text-gray-600 hover:text-gray-900 transition-colors duration-300 inline-block relative group"
                  >
                    Sudaderas
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base font-light text-gray-600 hover:text-gray-900 transition-colors duration-300 inline-block relative group"
                  >
                    Chaquetas
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base font-light text-gray-600 hover:text-gray-900 transition-colors duration-300 inline-block relative group"
                  >
                    Accesorios
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Help */}
            <div>
              <h4 className="text-xs sm:text-sm font-medium tracking-wider uppercase text-gray-900 mb-4 sm:mb-6">
                Ayuda
              </h4>
              <ul className="space-y-3 sm:space-y-4">
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base font-light text-gray-600 hover:text-gray-900 transition-colors duration-300 inline-block relative group"
                  >
                    Contacto
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base font-light text-gray-600 hover:text-gray-900 transition-colors duration-300 inline-block relative group"
                  >
                    Envíos
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base font-light text-gray-600 hover:text-gray-900 transition-colors duration-300 inline-block relative group"
                  >
                    Devoluciones
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base font-light text-gray-600 hover:text-gray-900 transition-colors duration-300 inline-block relative group"
                  >
                    Guía de Tallas
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-xs sm:text-sm font-medium tracking-wider uppercase text-gray-900 mb-4 sm:mb-6">
                Empresa
              </h4>
              <ul className="space-y-3 sm:space-y-4">
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base font-light text-gray-600 hover:text-gray-900 transition-colors duration-300 inline-block relative group"
                  >
                    Sobre Nosotros
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base font-light text-gray-600 hover:text-gray-900 transition-colors duration-300 inline-block relative group"
                  >
                    Sustentabilidad
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base font-light text-gray-600 hover:text-gray-900 transition-colors duration-300 inline-block relative group"
                  >
                    Carreras
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base font-light text-gray-600 hover:text-gray-900 transition-colors duration-300 inline-block relative group"
                  >
                    Prensa
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs sm:text-sm font-light text-gray-500 tracking-wide">
              © {new Date().getFullYear()} Teslo Style. Todos los derechos
              reservados.
            </p>

            <div className="flex items-center gap-6 sm:gap-8">
              <a
                href="#"
                className="text-xs sm:text-sm font-light text-gray-500 hover:text-gray-900 transition-colors duration-300"
              >
                Privacidad
              </a>
              <a
                href="#"
                className="text-xs sm:text-sm font-light text-gray-500 hover:text-gray-900 transition-colors duration-300"
              >
                Términos
              </a>
              <a
                href="#"
                className="text-xs sm:text-sm font-light text-gray-500 hover:text-gray-900 transition-colors duration-300"
              >
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
