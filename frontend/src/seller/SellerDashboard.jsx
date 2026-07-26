import SellerSidebar from "./component/SellerSidebar";
import { Outlet } from "react-router-dom";

export default function SellerDashboard() {
  return (
    <div className="flex min-h-screen bg-[#FAFAF8]">
      <SellerSidebar />
      <main className="flex-1 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
}