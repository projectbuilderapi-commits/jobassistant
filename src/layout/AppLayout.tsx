import { Outlet }
  from "react-router-dom";

import Sidebar
  from "./Sidebar";

import Topbar
  from "./Topbar";

import MobileMenu
  from "./MobileMenu";

const AppLayout = () => {
  return (
    <div
      className="
        min-h-screen
        flex
      "
      style={{
        backgroundColor:
          "var(--bg)",
      }}
    >
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main
        className="
          flex-1
          p-4
          lg:p-8
          lg:ml-[288px]
        "
      >
        <div
          className="
            p-4
            lg:p-8
            pb-28
            lg:pb-8
            max-w-7xl
            mx-auto
          "
        >
          <Topbar />

          <Outlet />
        </div>
      </main>

      {/* Mobile Navigation */}
      <MobileMenu />
    </div>
  );
};

export default AppLayout;