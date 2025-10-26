import { Outlet } from "react-router";
import { CustomHeader } from "../components/CustomHeader";
import { CustonFooter } from "../components/CustonFooter";
import { WelcomeModal } from "@/components/custom/WelcomeModal";

export const ShopLayout = () => {
  return (
    <div className="min-h-screen bg-background">

<WelcomeModal />
      <CustomHeader />

      {/* Spacer para compensar el header fixed */}
      <main className="pt-16 sm:pt-20">
        <Outlet />
      </main>

      <CustonFooter />
    </div>
  );
};
