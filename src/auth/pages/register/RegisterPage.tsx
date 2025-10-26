import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TesloLogo } from "@/components/custom/TesloLogo";
import { ArrowRight, Lock, Mail, User, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { useState, type FormEvent } from "react";
import { useAuthStore } from "@/auth/store/auth.store";
import { toast } from "sonner";

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [isPosting, setIsPosting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { register } = useAuthStore();

  const handleRegister = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsPosting(true);

    const formData = new FormData(event.target as HTMLFormElement);
    const email = formData.get("email")?.toString().trim() || "";
    const password = formData.get("password")?.toString().trim() || "";
    const fullName = formData.get("fullName")?.toString().trim() || "";
    const confirmPassword =
      formData.get("confirmPassword")?.toString().trim() || "";

    if (password !== confirmPassword) {
      toast.error("Las contraseñas no coinciden");
      setIsPosting(false);
      return;
    }
    const hasResgister = await register(email, password, fullName);

    if (hasResgister) {
      toast.success("Bienvenido a TesloShop");
      navigate("/");
      return;
    }

    toast.error("Error al registrar");
    setIsPosting(false);
  };

  return (
    <div className="min-h-screen w-full bg-white dark:bg-black">
      <div className="min-h-screen grid lg:grid-cols-[48%_52%]">
        {/* Panel izquierdo - Formulario */}
        <div className="flex items-center justify-center px-6 py-12 lg:px-10 xl:px-5 bg-white dark:bg-black order-2 lg:order-1">
          <div className="w-full max-w-[500px] space-y-12">
            {/* Header */}
            <div className="space-y-8">
              <div className="flex justify-center lg:justify-start">
                <div className="relative">
                  <div className="absolute inset-0 blur-xl bg-neutral-200 dark:bg-neutral-800 opacity-50 rounded-full"></div>
                  <TesloLogo
                    className="relative h-16 w-16 text-neutral-900 dark:text-white"
                    logoSize="lg"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-neutral-900 dark:text-white leading-tight">
                  Comienza tu viaje
                </h1>
                <p className="text-base text-neutral-500 dark:text-neutral-400">
                  Crea tu cuenta y accede a todas las funcionalidades
                </p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleRegister} className="space-y-6">
              {/* Full Name Input */}
              <div className="space-y-3">
                <Label
                  htmlFor="fullName"
                  className="text-[13px] font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider"
                >
                  Nombre completo
                </Label>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl opacity-0 group-focus-within:opacity-100 blur transition-opacity"></div>
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400 group-focus-within:text-neutral-600 dark:group-focus-within:text-neutral-300 transition-colors z-10" />
                  <Input
                    id="fullName"
                    name="fullName"
                    required
                    type="text"
                    placeholder="Juan Pérez"
                    className="relative h-14 pl-12 text-base bg-neutral-50 dark:bg-neutral-900/50 border-neutral-200 dark:border-neutral-800 focus-visible:border-neutral-400 dark:focus-visible:border-neutral-600 focus-visible:ring-0 rounded-2xl transition-all"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div className="space-y-3">
                <Label
                  htmlFor="email"
                  className="text-[13px] font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider"
                >
                  Email
                </Label>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl opacity-0 group-focus-within:opacity-100 blur transition-opacity"></div>
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400 group-focus-within:text-neutral-600 dark:group-focus-within:text-neutral-300 transition-colors z-10" />
                  <Input
                    id="email"
                    type="email"
                    required
                    name="email"
                    placeholder="nombre@ejemplo.com"
                    className="relative h-14 pl-12 text-base bg-neutral-50 dark:bg-neutral-900/50 border-neutral-200 dark:border-neutral-800 focus-visible:border-neutral-400 dark:focus-visible:border-neutral-600 focus-visible:ring-0 rounded-2xl transition-all"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-3">
                <Label
                  htmlFor="password"
                  className="text-[13px] font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider"
                >
                  Contraseña
                </Label>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl opacity-0 group-focus-within:opacity-100 blur transition-opacity"></div>
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400 group-focus-within:text-neutral-600 dark:group-focus-within:text-neutral-300 transition-colors z-10" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    required
                    placeholder="••••••••"
                    className="relative h-14 pl-12 pr-12 text-base bg-neutral-50 dark:bg-neutral-900/50 border-neutral-200 dark:border-neutral-800 focus-visible:border-neutral-400 dark:focus-visible:border-neutral-600 focus-visible:ring-0 rounded-2xl transition-all"
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors z-10"
                  >
                    {showPassword ? (
                      <Eye
                        className="h-5 w-5 cursor-pointer"
                        onClick={() => setShowPassword(false)}
                      />
                    ) : (
                      <EyeOff
                        className="h-5 w-5 cursor-pointer"
                        onClick={() => setShowPassword(true)}
                      />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password Input */}
              <div className="space-y-3">
                <Label
                  htmlFor="confirmPassword"
                  className="text-[13px] font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider"
                >
                  Confirmar contraseña
                </Label>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl opacity-0 group-focus-within:opacity-100 blur transition-opacity"></div>
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400 group-focus-within:text-neutral-600 dark:group-focus-within:text-neutral-300 transition-colors z-10" />
                  <Input
                    id="confirmPassword"
                    required
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="••••••••"
                    className="relative h-14 pl-12 pr-12 text-base bg-neutral-50 dark:bg-neutral-900/50 border-neutral-200 dark:border-neutral-800 focus-visible:border-neutral-400 dark:focus-visible:border-neutral-600 focus-visible:ring-0 rounded-2xl transition-all"
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors z-10"
                  >
                    {showConfirmPassword ? (
                      <Eye
                        className="h-5 w-5 cursor-pointer"
                        onClick={() => setShowConfirmPassword(false)}
                      />
                    ) : (
                      <EyeOff
                        className="h-5 w-5 cursor-pointer"
                        onClick={() => setShowConfirmPassword(true)}
                      />
                    )}
                  </button>
                </div>
              </div>

              {/* Terms checkbox */}
              <div className="flex items-start gap-3 pt-2">
                <input
                  type="checkbox"
                  id="terms"
                  className="mt-0.5 w-[18px] h-[18px] rounded-md border-2 border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-neutral-100 focus:ring-2 focus:ring-neutral-900 dark:focus:ring-neutral-100 focus:ring-offset-0 transition-all cursor-pointer shrink-0"
                />
                <label
                  htmlFor="terms"
                  className="text-sm text-neutral-600 dark:text-neutral-400 cursor-pointer select-none leading-relaxed"
                >
                  Acepto los{" "}
                  <a
                    href="#"
                    className="font-medium text-neutral-900 dark:text-neutral-100 hover:underline"
                  >
                    términos y condiciones
                  </a>{" "}
                  y la{" "}
                  <a
                    href="#"
                    className="font-medium text-neutral-900 dark:text-neutral-100 hover:underline"
                  >
                    política de privacidad
                  </a>
                </label>
              </div>

              {/* Submit button */}
              <Button
                disabled={isPosting}
                type="submit"
                className="w-full h-14 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 text-[15px] font-semibold rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group mt-4"
              >
                Crear cuenta
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>

            {/* Divider */}
            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-200 dark:border-neutral-800"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white dark:bg-black px-4 text-sm text-neutral-400">
                  ¿Ya tienes una cuenta?
                </span>
              </div>
            </div>

            {/* Login link */}
            <Link to="/auth/login">
              <Button
                variant="outline"
                className="w-full h-14 border-2 border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-900/50 text-neutral-900 dark:text-white text-[15px] font-semibold rounded-2xl transition-all"
              >
                Iniciar sesión
              </Button>
            </Link>
          </div>
        </div>

        {/* Panel derecho - Hero visual */}
        <div className="relative hidden lg:block overflow-hidden bg-neutral-950 order-1 lg:order-2">
          {/* Imagen con overlays */}
          <div className="absolute inset-0">
            <img
              src="/register.jpg"
              alt="Teslo Register"
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
          </div>

          {/* Pattern overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:40px_40px]"></div>
          </div>

          {/* Gradient orb decorativo */}
          <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px]"></div>

          {/* Contenido sobre la imagen */}
          <div className="relative z-10 h-full flex flex-col justify-between p-12 xl:p-16">
            {/* Top badge */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-white">
                  Registro seguro
                </span>
              </div>
            </div>

            {/* Main content */}
            <div className="space-y-12 max-w-xl">
              <div className="space-y-6">
                <h2 className="text-5xl xl:text-6xl font-light text-white tracking-tight leading-[1.1]">
                  Únete a la revolución
                </h2>
                <p className="text-xl text-neutral-300 leading-relaxed font-light">
                  Miles de usuarios ya disfrutan de una experiencia única y
                  personalizada
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20">
                <div className="space-y-2">
                  <div className="text-3xl font-light text-white">250K+</div>
                  <div className="text-sm text-neutral-400">
                    Usuarios activos
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-light text-white">99.9%</div>
                  <div className="text-sm text-neutral-400">Disponibilidad</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-light text-white">4.9★</div>
                  <div className="text-sm text-neutral-400">Valoración</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
