import {
  Briefcase,
  Clock3,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const ApplicationFilter = () => {
  const filters = [
    {
      name: "All",
      count: 120,
      icon: Briefcase,
      color: "var(--primary)",
    },
    {
      name: "Applied",
      count: 75,
      icon: Briefcase,
      color: "#3B82F6",
    },
    {
      name: "Interview",
      count: 15,
      icon: Clock3,
      color: "#F59E0B",
    },
    {
      name: "Offer",
      count: 3,
      icon: CheckCircle2,
      color: "#10B981",
    },
    {
      name: "Rejected",
      count: 27,
      icon: XCircle,
      color: "#EF4444",
    },
  ];

  const activeFilter = "All";

  return (
    <div
      className="
        flex
        gap-3
        overflow-x-auto
        pb-2
        scrollbar-hide
      "
    >
      {filters.map((filter) => {
        const Icon =
          filter.icon;

        const active =
          activeFilter ===
          filter.name;

        return (
          <button
            key={filter.name}
            className="
              flex
              items-center
              gap-2
              px-4
              py-3
              rounded-2xl
              whitespace-nowrap
              transition-all
            "
            style={{
              backgroundColor:
                active
                  ? `${filter.color}20`
                  : "var(--card)",

              color:
                active
                  ? filter.color
                  : "var(--text)",

              border: active
                ? `1px solid ${filter.color}`
                : "1px solid var(--border)",
            }}
          >
            <Icon size={15} />

            <span
              className="
                text-sm
                font-medium
              "
            >
              {filter.name}
            </span>

            <span
              className="
                text-xs
                px-2
                py-0.5
                rounded-full
              "
              style={{
                backgroundColor:
                  active
                    ? filter.color
                    : "rgba(255,255,255,0.08)",

                color:
                  active
                    ? "#fff"
                    : "var(--muted)",
              }}
            >
              {filter.count}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default ApplicationFilter;