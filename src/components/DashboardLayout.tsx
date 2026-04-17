
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";


const DashboardLayout = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="flex ">
        <Sidebar />
        <main className="flex-1 bg-gray-100 p-6 min-h-[calc(100vh-56px)]">
          <Outlet />
        </main>
      </div>
      <Footer/>
    </div>
  );
};

export default DashboardLayout;
