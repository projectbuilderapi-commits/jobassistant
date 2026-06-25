import {
  Bell,
  Search,
} from "lucide-react";

const Topbar = () => {
  const today =
    new Date().toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );

  return (
    <div
      className="
        flex
        items-center
        justify-between
        gap-4
        mb-6
        lg:mb-8
      "
    >
      {/* Left Section */}
      <div>

        <h2
          className="
            text-lg
            sm:text-xl
            lg:text-2xl
            font-bold
          "
          style={{
            color:
              "var(--text)",
          }}
        >
          Welcome Back 👋
        </h2>

        <p
          className="
            text-xs
            lg:text-sm
            mt-1
          "
          style={{
            color:
              "var(--muted)",
          }}
        >
          {today}
        </p>

      </div>

      {/* Right Section */}
      <div
        className="
          flex
          items-center
          gap-2
          lg:gap-3
        "
      >
        {/* Search */}
        <button
          className="
            p-2.5
            lg:p-3
            rounded-xl
            transition-all
          "
          style={{
            backgroundColor:
              "var(--card)",
          }}
        >
          <Search
            size={18}
            color="var(--text)"
          />
        </button>

        {/* Notification */}
        <button
          className="
            p-2.5
            lg:p-3
            rounded-xl
            transition-all
          "
          style={{
            backgroundColor:
              "var(--card)",
          }}
        >
          <Bell
            size={18}
            color="var(--text)"
          />
        </button>

        {/* Avatar */}
        <div
          className="
            w-10
            h-10
            rounded-full
            flex
            items-center
            justify-center
            font-semibold
            text-sm
          "
          style={{
            backgroundColor:
              "var(--primary)",
            color: "#fff",
          }}
        >
          S
        </div>

      </div>
    </div>
  );
};

export default Topbar;