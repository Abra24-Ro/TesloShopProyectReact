interface AdminTitleProps {
  title: string;
  subtitle: string;
}

export const AdminTitle = ({ title, subtitle }: AdminTitleProps) => {
  return (
    <div className="mb-8">
      <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-tight mb-1 animate-in fade-in slide-in-from-bottom-2 duration-300">
        {title}
      </h1>

      {/* Línea decorativa sutil */}
      <div className="w-16 h-0.5 bg-gray-300 rounded-full mb-2 animate-in fade-in slide-in-from-left duration-500" />

      <p className="text-sm md:text-base text-gray-600 leading-relaxed animate-in fade-in slide-in-from-bottom-3 duration-500">
        {subtitle}
      </p>
    </div>
  );
};
