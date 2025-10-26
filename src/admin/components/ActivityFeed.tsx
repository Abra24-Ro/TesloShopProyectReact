import React from "react";
import { User, ShoppingCart, FileText, Bell } from "lucide-react";

const ActivityFeed: React.FC = () => {
  const activities = [
    {
      icon: User,
      title: "Nuevo usuario registrado",
      description: "Sarah Johnson se unió a la plataforma",
      time: "Hace 2 minutos",
      color: "bg-blue-500/90",
    },
    {
      icon: ShoppingCart,
      title: "Nuevo pedido recibido",
      description: "Pedido #12847 con valor de $299.99",
      time: "Hace 5 minutos",
      color: "bg-green-500/90",
    },
    {
      icon: FileText,
      title: "Reporte generado",
      description: "El reporte mensual de ventas está listo",
      time: "Hace 15 minutos",
      color: "bg-purple-500/90",
    },
    {
      icon: Bell,
      title: "Notificación del sistema",
      description: "Mantenimiento del servidor programado",
      time: "Hace 1 hora",
      color: "bg-orange-500/90",
    },
  ];

  return (
    <div className="backdrop-blur-2xl bg-neutral-950/80 border border-white/10 shadow-xl rounded-2xl p-5 transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-sm font-semibold text-white tracking-wide uppercase">
          Actividad reciente
        </h3>
        <span className="text-xs text-neutral-400">Últimas acciones</span>
      </div>

      {/* Activity List */}
      <div className="space-y-3">
        {activities.map((activity, i) => {
          const Icon = activity.icon;
          return (
            <div
              key={i}
              className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-all duration-300 border border-transparent hover:border-white/10"
            >
              <div
                className={`p-2.5 rounded-xl ${activity.color} shadow-sm flex items-center justify-center`}
              >
                <Icon size={16} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white/90 truncate">
                  {activity.title}
                </p>
                <p className="text-sm text-neutral-400 truncate">
                  {activity.description}
                </p>
                <p className="text-xs text-neutral-500 mt-1">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <button className="w-full mt-5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors duration-200">
        Ver toda la actividad
      </button>
    </div>
  );
};

export default ActivityFeed;
