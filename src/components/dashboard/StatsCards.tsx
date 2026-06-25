import {
  Briefcase,
  Calendar,
  Award,
  XCircle,
} from "lucide-react";

const StatsCards = () => {
  const stats = [
    {
      title: "Applied",
      value: 120,
      change: "+12%",
      icon: Briefcase,
      color: "#3B82F6",
    },
    {
      title: "Interview",
      value: 15,
      change: "+5%",
      icon: Calendar,
      color: "#F59E0B",
    },
    {
      title: "Offer",
      value: 3,
      change: "+2",
      icon: Award,
      color: "#10B981",
    },
    {
      title: "Rejected",
      value: 45,
      change: "-3%",
      icon: XCircle,
      color: "#EF4444",
    },
  ];

  return (
    <div
      className="
        grid
        grid-cols-2
        lg:grid-cols-4
        gap-4
      "
    >
      {stats.map((item) => {
        const Icon =
          item.icon;

        return (
          <div
            key={item.title}
            className="
              rounded-3xl
              p-4
              lg:p-5
            "
            style={{
              backgroundColor:
                "var(--card)",
            }}
          >
            <div
              className="
                flex
                justify-between
                items-center
              "
            >
              <div
                className="
                  w-10
                  h-10
                  rounded-2xl
                  flex
                  items-center
                  justify-center
                "
                style={{
                  backgroundColor:
                    `${item.color}20`,
                }}
              >
                <Icon
                  size={18}
                  color={
                    item.color
                  }
                />
              </div>

              <span
                className="
                  text-xs
                  font-medium
                "
                style={{
                  color:
                    item.color,
                }}
              >
                {item.change}
              </span>
            </div>

            <p
              className="
                text-xs
                mt-4
              "
              style={{
                color:
                  "var(--muted)",
              }}
            >
              {item.title}
            </p>

            <h2
              className="
                text-2xl
                lg:text-3xl
                font-bold
                mt-1
              "
              style={{
                color:
                  "var(--text)",
              }}
            >
              {item.value}
            </h2>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;