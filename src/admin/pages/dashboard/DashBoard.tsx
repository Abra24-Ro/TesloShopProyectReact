import ActivityFeed from "@/admin/components/ActivityFeed";
import { AdminTitle } from "@/admin/components/AdminTittle";
import Chart from "@/admin/components/Chart";
import QuickActions from "@/admin/components/QuickActions";
import StatCard from "@/admin/components/StatCard";
import { Users, DollarSign, ShoppingCart, TrendingUp } from "lucide-react";

const stats = [
  {
    title: "Usuarios Totales",
    value: "24,567",
    change: "+12.5% desde el mes pasado",
    changeType: "positive" as const,
    icon: Users,
    color: "bg-gray-900",
  },
  {
    title: "Ingresos",
    value: "$84,230",
    change: "+8.2% desde el mes pasado",
    changeType: "positive" as const,
    icon: DollarSign,
    color: "bg-gray-900",
  },
  {
    title: "Pedidos",
    value: "1,429",
    change: "-2.4% desde el mes pasado",
    changeType: "negative" as const,
    icon: ShoppingCart,
    color: "bg-gray-900",
  },
  {
    title: "Tasa de Conversión",
    value: "3.24%",
    change: "+0.3% desde el mes pasado",
    changeType: "positive" as const,
    icon: TrendingUp,
    color: "bg-gray-900",
  },
];

const chartData = [
  { label: "Escritorio", value: 65 },
  { label: "Móvil", value: 28 },
  { label: "Tablet", value: 7 },
];

const performanceData = [
  { label: "Vistas de Página", value: 24567 },
  { label: "Sesiones", value: 18234 },
  { label: "Usuarios", value: 12847 },
  { label: "Tasa de Rebote", value: 23 },
];

export const DashBoard = () => {
  return (
    <div className="space-y-8">
      {/* Sección de Bienvenida */}
      <AdminTitle
        title="Dashboard"
        subtitle="Bienvenido a tu panel de administración"
      />

      {/* Grid de Estadísticas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="group hover:-translate-y-1 transition-all duration-300"
          >
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      {/* Sección de Gráficos y Actividades */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-shadow duration-300">
            <Chart title="Fuentes de Tráfico" data={chartData} />
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-shadow duration-300">
            <Chart title="Métricas de Rendimiento" data={performanceData} />
          </div>
        </div>

        <div className="space-y-4 sm:space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-shadow duration-300">
            <ActivityFeed />
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-shadow duration-300">
            <QuickActions />
          </div>
        </div>
      </div>

      {/* Sección Adicional */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Top Pages */}
        <div className="bg-white p-4 sm:p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow duration-300 overflow-x-auto">
          <div className="mb-4">
            <h3 className="text-lg font-light tracking-tight text-gray-900">
              Páginas Principales
            </h3>
            <div className="w-12 h-0.5 bg-gray-900 rounded-full mt-2"></div>
          </div>
          <div className="space-y-3">
            {[
              { page: "/dashboard", views: 2847, change: "+12%" },
              { page: "/products", views: 1923, change: "+8%" },
              { page: "/analytics", views: 1456, change: "+15%" },
              { page: "/settings", views: 987, change: "-3%" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row sm:items-center justify-between py-2 px-2 sm:px-4 border-b border-gray-100 last:border-0 rounded-lg transition-colors duration-200 hover:bg-gray-50"
              >
                <div>
                  <p className="font-medium text-gray-900 text-sm">
                    {item.page}
                  </p>
                  <p className="text-xs font-light text-gray-500 mt-0.5">
                    {item.views.toLocaleString()} vistas
                  </p>
                </div>
                <span
                  className={`text-sm font-light mt-1 sm:mt-0 ${
                    item.change.startsWith("+")
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {item.change}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* System Status */}
        <div className="bg-white p-4 sm:p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow duration-300 overflow-x-auto">
          <div className="mb-4">
            <h3 className="text-lg font-light tracking-tight text-gray-900">
              Estado del Sistema
            </h3>
            <div className="w-12 h-0.5 bg-gray-900 rounded-full mt-2"></div>
          </div>
          <div className="space-y-3">
            {[
              {
                service: "Servidor API",
                status: "En línea",
                uptime: "99.9%",
                color: "bg-green-500",
              },
              {
                service: "Base de Datos",
                status: "En línea",
                uptime: "99.8%",
                color: "bg-green-500",
              },
              {
                service: "Servidor de Caché",
                status: "Advertencia",
                uptime: "98.2%",
                color: "bg-yellow-500",
              },
              {
                service: "CDN",
                status: "En línea",
                uptime: "99.9%",
                color: "bg-green-500",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row sm:items-center justify-between py-2 px-2 sm:px-4 rounded-lg transition-colors duration-200 hover:bg-gray-50"
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${item.color} shadow-sm`}
                  ></div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">
                      {item.service}
                    </p>
                    <p className="text-xs font-light text-gray-500 mt-0.5">
                      {item.status}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-light text-gray-900 bg-gray-50 px-2 py-1 rounded-full mt-1 sm:mt-0">
                  {item.uptime}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
