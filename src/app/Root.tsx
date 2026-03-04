import { Outlet } from "react-router";
import Navigation from "./components/Navigation";
import { Toaster } from "./components/ui/sonner";

export default function Root() {
  return (
    <div className="min-h-screen bg-[#FAF8F6]">
      <div className="max-w-2xl mx-auto pb-24">
        <Outlet />
      </div>
      <Navigation />
      <Toaster />
    </div>
  );
}