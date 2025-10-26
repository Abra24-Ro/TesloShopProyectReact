import React, { useState, useRef, useEffect, type KeyboardEvent } from "react";
import { Search, Bell, User, LogOut, ChevronDown } from "lucide-react";
import { useAuthStore } from "@/auth/store/auth.store";
import { useNavigate } from "react-router";
import { ConfirmDialog } from "@/lib/showConfirmToast";
import { toast } from "sonner";

export const AdminHeader: React.FC = () => {
  const { user, logout } = useAuthStore();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleSearch = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter") return;
    const query = inputRef.current?.value?.trim();
    navigate(query ? `/admin/products?query=${query}` : "/admin/products");
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen)
      document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isDropdownOpen]);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 border-b border-neutral-200/60 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between px-4 sm:px-6 lg:px-8 h-auto md:h-20 py-3 md:py-0 gap-3">
        <div className="flex-1 w-full md:max-w-2xl order-2 md:order-1">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 h-4 w-4" />
            <input
              type="text"
              ref={inputRef}
              onKeyDown={handleSearch}
              placeholder="Buscar productos, órdenes, usuarios..."
              className="w-full pl-11 pr-4 py-2.5 md:py-3 bg-neutral-100/60 border border-transparent rounded-2xl text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-800/10 focus:bg-white transition-all duration-300"
            />
          </div>
        </div>

        <div className="flex items-center justify-between md:justify-end w-full md:w-auto order-1 md:order-2 gap-2">
          <button className="relative p-2.5 rounded-xl text-neutral-600 hover:bg-neutral-100/70 transition-all duration-200 hidden sm:block">
            <Bell className="h-5 w-5" strokeWidth={1.7} />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white" />
          </button>

          <div className="hidden md:block h-7 w-px bg-neutral-300/60" />

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2.5 hover:bg-neutral-100/70 rounded-full pl-2 pr-3 py-2 transition-all duration-300 group"
            >
              <div className="w-9 h-9 bg-neutral-900 text-white rounded-full flex items-center justify-center font-medium text-xs tracking-wide group-hover:scale-[1.05] transition-transform">
                {user?.fullName.substring(0, 2).toUpperCase()}
              </div>
              <div className="hidden md:flex flex-col items-start leading-tight">
                <span className="text-sm font-medium text-neutral-900">
                  {user?.fullName}
                </span>
                <span className="text-xs text-neutral-500">Admin</span>
              </div>
              <ChevronDown
                className={`hidden md:block h-4 w-4 text-neutral-500 transition-transform duration-300 ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute left-0 md:left-auto md:right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-neutral-200 py-2 animate-in fade-in slide-in-from-top-2 duration-200 overflow-hidden">
                {/* User Info */}
                <div className="px-4 py-3 border-b border-neutral-100 bg-neutral-50/70">
                  <p className="text-sm font-medium text-neutral-900">
                    {user?.fullName}
                  </p>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    {user?.email}
                  </p>
                </div>

                {/* Menu Items */}
                <div className="py-2">
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors">
                    <User className="h-4 w-4" strokeWidth={1.7} />
                    Mi Perfil
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors">
                    <Bell className="h-4 w-4" strokeWidth={1.7} />
                    Notificaciones
                  </button>
                </div>

                <div className="border-t border-neutral-100 my-2" />

                <button
                  onClick={() => {
                    setIsDropdownOpen(false);
                    setShowConfirm(true);
                  }}
                  className="w-full cursor-pointer flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="h-4 w-4" strokeWidth={1.7} />
                  Cerrar sesión
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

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
    </header>
  );
};
