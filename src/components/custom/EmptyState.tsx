import { Button } from "@/components/ui/button";
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router";

interface EmptyStateProps {
  message: string;
  description?: string;
  actionLabel?: string;
  actionLink?: string;
  icon?: LucideIcon;
  fullScreen?: boolean;
}

export const EmptyState = ({
  message,
  description,
  actionLabel,
  actionLink,
  icon: Icon,
  fullScreen = false,
}: EmptyStateProps) => {
  const containerClass = fullScreen
    ? "min-h-screen bg-gray-50 flex items-center justify-center p-6"
    : "flex items-center justify-center p-6";

  return (
    <div className={containerClass}>
      <div className="bg-white rounded-xl border border-gray-200 p-12 text-center shadow-sm max-w-md w-full">
        {Icon && (
          <div className="flex justify-center mb-6">
            <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center">
              <Icon className="h-8 w-8 text-gray-400" />
            </div>
          </div>
        )}
        <h3 className="text-gray-900 text-lg font-semibold mb-2">{message}</h3>
        {description && (
          <p className="text-gray-500 text-sm mb-6">{description}</p>
        )}
        {actionLabel && actionLink && (
          <Link to={actionLink} className="inline-block">
            <Button className="bg-gray-900 hover:bg-gray-800 text-white px-6 h-11 rounded-lg font-medium shadow-sm hover:shadow-md transition-all duration-300">
              {actionLabel}
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
};