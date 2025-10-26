import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TesloLogo } from "@/components/custom/TesloLogo";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { useState, type FormEvent } from "react";

import { toast } from "sonner";
import { useAuthStore } from "@/auth/store/auth.store";

export const LoginPage = () => {
  const navigate = useNavigate();
  const [isPosting, setIsPosting] = useState(false);
  const { login } = useAuthStore();

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsPosting(true);

    const formData = new FormData(event.target as HTMLFormElement);
    const email = formData.get("email")?.toString().trim() || "";
    const password = formData.get("password")?.toString().trim() || "";

    const hasLogin = await login(email, password);

    if (hasLogin) {
      toast.success("Bienvenido de nuevo" );
      navigate("/");
      return;
    }

    toast.error("Correo o/y contraseña no validos");
    setIsPosting(false);
  };

  return (
    <div className="min-h-screen w-full bg-white dark:bg-neutral-950">
      <div className="min-h-screen grid lg:grid-cols-2">
        {/* Panel izquierdo - Imagen */}
        <div className="relative hidden lg:block overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/20 to-transparent z-10"></div>
          <img
            src="/login.png"
            alt="Teslo"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 p-12 z-20 bg-gradient-to-t from-black/80 to-transparent">
            <div className="space-y-4 max-w-lg">
              <h2 className="text-4xl font-light text-white tracking-tight">
                Innovación sin límites
              </h2>
              <p className="text-lg text-neutral-200 font-light">
                Únete a miles de usuarios que ya confían en nuestra plataforma
              </p>
            </div>
          </div>
        </div>

        {/* Panel derecho - Formulario */}
        <form
          onSubmit={handleLogin}
          className="flex items-center justify-center px-6 py-12 lg:px-12"
        >
          <div className="w-full max-w-md space-y-8">
            {/* Header */}
            <div className="space-y-6">
              <div className="flex justify-center lg:justify-start">
                <TesloLogo
                  className="h-14 w-14 text-neutral-900 dark:text-white"
                  logoSize="lg"
                />
              </div>
              <div className="space-y-2">
                <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-neutral-900 dark:text-white">
                  Bienvenido
                </h1>
                <p className="text-base text-neutral-600 dark:text-neutral-400">
                  Ingresa tus credenciales para continuar
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="space-y-6">
              {/* Email Input */}
              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-sm font-medium text-neutral-700 dark:text-neutral-300 pl-1"
                >
                  Correo electrónico
                </Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
                  <Input
                    required
                    id="email"
                    type="email"
                    name="email"
                    placeholder="tu@ejemplo.com"
                    className="h-14 pl-12 text-base bg-neutral-50 dark:bg-neutral-400 border-neutral-200 dark:border-neutral-600 focus-visible:ring-neutral-300 dark:focus-visible:ring-neutral-100 rounded-xl transition-all"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label
                    htmlFor="password"
                    className="text-sm font-medium text-neutral-700 dark:text-neutral-300 pl-1"
                  >
                    Contraseña
                  </Label>
                  <a
                    href="#"
                    className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                  >
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
                  <Input
                    required
                    name="password"
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="h-14 pl-12 text-base bg-neutral-50 dark:bg-neutral-900 border-neutral-200 dark:border-neutral-600 focus-visible:ring-neutral-300 dark:focus-visible:ring-neutral-100 rounded-xl transition-all"
                  />
                </div>
              </div>

              {/* Submit button */}
              <Button
                disabled={isPosting}
                type="submit"
                className="w-full h-14 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 text-base font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group mt-2"
              >
                Iniciar sesión
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Divider */}
            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-200 dark:border-neutral-800"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white dark:bg-neutral-950 px-4 text-sm text-neutral-500">
                  ¿Nuevo en Teslo?
                </span>
              </div>
            </div>

            {/* Sign up link */}
            <Link to="/auth/register">
              <Button
                variant="outline"
                className="w-full h-14 border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 text-neutral-900 dark:text-white text-base font-medium rounded-xl transition-all"
              >
                Crear una cuenta
              </Button>
            </Link>

            {/* Footer */}
            <div className="pt-6">
              <p className="text-xs text-center text-neutral-500 dark:text-neutral-500 leading-relaxed">
                Al continuar, aceptas nuestros{" "}
                <a
                  href="#"
                  className="underline underline-offset-2 hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors"
                >
                  Términos
                </a>{" "}
                y{" "}
                <a
                  href="#"
                  className="underline underline-offset-2 hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors"
                >
                  Política de privacidad
                </a>
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
