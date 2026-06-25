import {
  Building2,
  Briefcase,
  Award,
  Calendar,
} from "lucide-react";

const CompanyStats = () => {
  const stats = [
    {
      title: "Companies",
      value: 15,
      icon: Building2,
      color: "#3B82F6",
    },
    {
      title: "Applications",
      value: 120,
      icon: Briefcase,
      color: "#F59E0B",
    },
    {
      title: "Offers",
      value: 3,
      icon: Award,
      color: "#10B981",
    },
    {
      title: "Interviews",
      value: 15,
      icon: Calendar,
      color: "#8B5CF6",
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

export default CompanyStats;