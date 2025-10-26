import React from "react";
import {
  Home,
  Users,
  BarChart3,
  Settings,
  FileText,
  ShoppingCart,
  Bell,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { TesloLogo } from "@/components/custom/TesloLogo";
import { Link, useLocation } from "react-router";
import { useAuthStore } from "@/auth/store/auth.store";

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export const AdminSidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  onToggle,
}) => {
  const { pathname } = useLocation();
  const { user } = useAuthStore();

  const menuItems = [
    { icon: Home, label: "Panel principal", to: "/admin" },
    { icon: BarChart3, label: "Productos", to: "/admin/products" },
    { icon: Users, label: "Usuarios", to: "/admin" },
    { icon: ShoppingCart, label: "Órdenes", to: "/admin" },
    { icon: FileText, label: "Reportes", to: "/admin" },
    { icon: Bell, label: "Notificaciones", to: "/admin" },
    { icon: Settings, label: "Configuración", to: "/admin" },
    { icon: HelpCircle, label: "Ayuda", to: "/admin" },
  ];

  const isActiveRoute = (to: string) => {
    if (pathname.includes("/admin/products/") && to === "/admin/products") {
      return true;
    }

    return pathname === to;
  };

  return (
    <aside
      className={`fixed left-0 top-0 z-50 h-screen flex flex-col border-r border-white/10 
      bg-neutral-950/90 backdrop-blur-xl shadow-xl transition-all duration-500 ease-in-out 
      ${isCollapsed ? "w-20" : "w-64"}`}
    >
      {/* Header */}
      <header className="h-20 border-b border-white/10 flex items-center justify-between px-5">
        {!isCollapsed ? (
          <TesloLogo logoSize="md" theme="dark" />
        ) : (
          <span className="text-xl font-semibold text-neutral-200 mx-auto tracking-widest">
            T
          </span>
        )}
        <button
          onClick={onToggle}
          className="p-2 rounded-lg hover:bg-white/10 transition-colors duration-300"
        >
          {isCollapsed ? (
            <ChevronRight size={20} className="text-neutral-400" />
          ) : (
            <ChevronLeft size={20} className="text-neutral-400" />
          )}
        </button>
      </header>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto custom-scrollbar">
        <ul className="space-y-1">
          {menuItems.map(({ icon: Icon, label, to }, i) => {
            const active = isActiveRoute(to);
            return (
              <li key={i}>
                <Link
                  to={to}
                  title={isCollapsed ? label : undefined}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 group
                  ${
                    active
                      ? "bg-white/10 text-white"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon
                    size={20}
                    className={`flex-shrink-0 ${
                      active ? "text-white" : "group-hover:text-white"
                    }`}
                  />
                  {!isCollapsed && (
                    <span
                      className={`font-medium tracking-wide ${
                        active
                          ? "text-white"
                          : "text-neutral-300 group-hover:text-white"
                      }`}
                    >
                      {label}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile */}
      {!isCollapsed && (
        <footer className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-all duration-300 cursor-pointer">
            <div className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center font-semibold shadow-sm">
              {user?.fullName.substring(0, 2).toUpperCase()}
            </div>
            <div className="flex flex-col min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {user?.fullName}
              </p>
              <p className="text-xs text-neutral-400 truncate">{user?.email}</p>
            </div>
          </div>
        </footer>
      )}
    </aside>
  );
};
