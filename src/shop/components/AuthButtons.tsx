import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { User, LogOut, Settings } from "lucide-react";
import { useAuthStore } from "@/auth/store/auth.store";
import { ConfirmDialog } from "@/lib/showConfirmToast"; // o donde lo tengas
import { toast } from "sonner";

interface AuthButtonsProps {
  className?: string;
}

export const AuthButtons = ({ className = "" }: AuthButtonsProps) => {
  const { status, isAdmin, logout } = useAuthStore();
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Botón Iniciar/Cerrar Sesión */}
      {status === "not-authenticated" ? (
        <Link to="/auth/login" className="group relative">
          {/* Desktop */}
          <Button
            variant="outline"
            size="sm"
            className="border-gray-200 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300 font-light h-10 rounded-full hidden sm:flex items-center gap-2"
          >
            <User className="h-4 w-4" />
            <span className="hidden md:inline">Iniciar Sesión</span>
          </Button>

          {/* Mobile */}
          <Button
            variant="outline"
            size="icon"
            className="sm:hidden border-gray-200 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300 h-9 w-9 rounded-full"
          >
            <User className="h-4 w-4" />
          </Button>

          {/* Tooltip móvil */}
          <div className="sm:hidden absolute -bottom-12 left-1/2 -translate-x-1/2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 pointer-events-none">
            Iniciar Sesión
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
          </div>
        </Link>
      ) : (
        <button onClick={() => setShowConfirm(true)} className="group relative">
          {/* Desktop */}
          <Button
            variant="outline"
            size="sm"
            className="border-gray-200 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300 font-light h-10 rounded-full hidden sm:flex items-center gap-2"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden md:inline">Cerrar Sesión</span>
          </Button>

          {/* Mobile */}
          <Button
            variant="outline"
            size="icon"
            className="sm:hidden border-gray-200 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300 h-9 w-9 rounded-full"
          >
            <LogOut className="h-4 w-4" />
          </Button>

          {/* Tooltip móvil */}
          <div className="sm:hidden absolute -bottom-12 left-1/2 -translate-x-1/2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 pointer-events-none">
            Cerrar Sesión
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
          </div>
        </button>
      )}

      {/* Botón Admin */}
      {isAdmin() && (
        <Link to="/admin" className="group relative">
          {/* Desktop */}
          <Button
            size="sm"
            className="bg-gray-900 hover:bg-gray-800 text-white transition-all duration-300 font-light h-10 rounded-full hidden sm:flex items-center gap-2 shadow-sm"
          >
            <Settings className="h-4 w-4" />
            <span className="hidden md:inline">Admin</span>
          </Button>

          {/* Mobile */}
          <Button
            size="icon"
            className="sm:hidden bg-gray-900 hover:bg-gray-800 text-white transition-all duration-300 h-9 w-9 rounded-full shadow-sm"
          >
            <Settings className="h-4 w-4" />
          </Button>

          {/* Tooltip móvil */}
          <div className="sm:hidden absolute -bottom-12 left-1/2 -translate-x-1/2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 pointer-events-none">
            Panel Admin
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
          </div>
        </Link>
      )}

      {/* 🔹 ConfirmDialog para Logout */}
      {showConfirm && (
        <ConfirmDialog
          title="Cerrar sesión"
          open={showConfirm}
          onOpenChange={setShowConfirm}
          description="¿Estás seguro de que deseas cerrar sesión?"
          confirmText="Sí, cerrar sesión"
          cancelText="Cancelar"
          onConfirm={() => {
            logout();
            setShowConfirm(false);
            toast.success("Sesión cerrada exitosamente", {
              position: "top-center",
            });
            navigate("/auth/login");
          }}
        />
      )}
    </div>
  );
};
