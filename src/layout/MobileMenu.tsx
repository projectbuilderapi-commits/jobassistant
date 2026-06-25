import {
  Home,
  Briefcase,
  Calendar,
  User,
} from "lucide-react";

import {
  Link,
  useLocation,
} from "react-router-dom";

const MobileMenu = () => {
  const location =
    useLocation();

  const menus = [
    {
      name: "Home",
      path: "/",
      icon: Home,
    },
    {
      name: "Jobs",
      path: "/applications",
      icon: Briefcase,
    },
    {
      name: "Interviews",
      path: "/interviews",
      icon: Calendar,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: User,
    },
  ];

  return (
    <div
      className="
        fixed
        bottom-0
        left-0
        right-0
        lg:hidden
        z-50
        px-3
        py-3
      "
      style={{
        backgroundColor:
          "var(--card)",
        borderTop:
          "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div
        className="
          flex
          justify-around
          items-center
        "
      >
        {menus.map((menu) => {
          const Icon =
            menu.icon;

          const active =
            location.pathname ===
            menu.path;

          return (
            <Link
              key={menu.path}
              to={menu.path}
              className="
                flex
                flex-col
                items-center
                justify-center
                gap-1
                px-3
                py-2
                rounded-2xl
                transition-all
              "
              style={{
                backgroundColor:
                  active
                    ? "rgba(59,130,246,0.12)"
                    : "transparent",
              }}
            >
              <Icon
                size={20}
                color={
                  active
                    ? "var(--primary)"
                    : "var(--muted)"
                }
              />

              <span
                className="
                  text-[11px]
                  font-medium
                "
                style={{
                  color: active
                    ? "var(--primary)"
                    : "var(--muted)",
                }}
              >
                {menu.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MobileMenu;