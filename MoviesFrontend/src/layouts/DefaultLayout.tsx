import { Outlet } from "react-router";

import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

function DefaultLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      
      <Navigation />

      <div className="flex flex-1 flex-col">
        <Outlet />
      </div>

      <Footer />

    </div>
  )
}

export default DefaultLayout;
