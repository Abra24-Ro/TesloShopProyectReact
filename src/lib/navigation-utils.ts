export const defaultNavItems = [
  { label: "Todos", href: "/" },
  { label: "Hombres", href: "/gender/men" },
  { label: "Mujeres", href: "/gender/women" },
  { label: "Niños", href: "/gender/kid" },
];

export const isActiveLink = (href: string, gender?: string): boolean => {
  return (
    (gender === undefined && href === "/") ||
    (gender === "men" && href === "/gender/men") ||
    (gender === "women" && href === "/gender/women") ||
    (gender === "kid" && href === "/gender/kid")
  );
};