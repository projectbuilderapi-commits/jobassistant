import {
  LayoutDashboard,
  Receipt,
  Building2,
  Calendar,
  User,
  Settings,
  Briefcase,
} from "lucide-react";

import {
  Link,
  useLocation,
} from "react-router-dom";

const Sidebar = () => {
  const location =
    useLocation();

  const menus = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "Applications",
      path: "/applications",
      icon: Receipt,
    },
    {
      name: "Interviews",
      path: "/interviews",
      icon: Calendar,
    },
    {
      name: "Companies",
      path: "/companies",
      icon: Building2,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: User,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  return (
    <aside
      className="
      hidden
      lg:flex
      flex-col
      fixed
      left-0
      top-0
      w-72
      h-screen
      p-6
      border-r
      z-40
    "
    style={{
      backgroundColor:
        "var(--card)",
      borderColor:
        "rgba(255,255,255,0.08)",
  }}
    >
      {/* Logo */}
      <div
        className="
          flex
          items-center
          gap-3
          mb-10
        "
      >
        <div
          className="
            w-12
            h-12
            rounded-2xl
            flex
            items-center
            justify-center
          "
          style={{
            backgroundColor:
              "var(--primary)",
          }}
        >
          <Briefcase
            size={22}
            color="#fff"
          />
        </div>

        <div>
          <h2
            className="
              text-lg
              font-bold
            "
            style={{
              color:
                "var(--text)",
            }}
          >
            JobFlow
          </h2>

          <p
            className="
              text-xs
            "
            style={{
              color:
                "var(--muted)",
            }}
          >
            Application Tracker
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="space-y-2">

        {menus.map((menu) => {
          const Icon =
            menu.icon;

          const active =
            location.pathname ===
            menu.path;

          return (
            <Link
              key={menu.name}
              to={menu.path}
              className="
                flex
                items-center
                gap-3
                px-4
                py-3
                rounded-2xl
                transition-all
              "
              style={{
                backgroundColor:
                  active
                    ? "var(--primary)"
                    : "transparent",

                color: active
                  ? "#fff"
                  : "var(--text)",
              }}
            >
              <Icon size={18} />

              <span
                className="
                  text-sm
                  font-medium
                "
              >
                {menu.name}
              </span>
            </Link>
          );
        })}

      </div>

      {/* Bottom Profile */}
      <div className="mt-auto">

        <div
          className="
            rounded-3xl
            p-4
            flex
            items-center
            gap-3
          "
          style={{
            backgroundColor:
              "rgba(255,255,255,0.04)",
          }}
        >
          <div
            className="
              w-12
              h-12
              rounded-full
              flex
              items-center
              justify-center
              font-bold
            "
            style={{
              backgroundColor:
                "var(--primary)",
              color: "#fff",
            }}
          >
            S
          </div>

          <div>
            <h3
              className="
                text-sm
                font-semibold
              "
              style={{
                color:
                  "var(--text)",
              }}
            >
              User
            </h3>

            <p
              className="
                text-xs
              "
              style={{
                color:
                  "var(--muted)",
              }}
            >
              Frontend Developer
            </p>
          </div>
        </div>

      </div>
    </aside>
  );
};

export default Sidebar;