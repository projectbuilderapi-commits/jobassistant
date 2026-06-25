import {
  Calendar,
  Building2,
} from "lucide-react";

const InterviewTimeline = () => {
  const timeline = [
    {
      company: "Google",
      round: "HR Round",
      date: "Tomorrow • 10:00 AM",
    },
    {
      company: "Amazon",
      round: "Technical Round",
      date: "Friday • 2:00 PM",
    },
    {
      company: "Microsoft",
      round: "System Design",
      date: "28 Jun • 11:30 AM",
    },
  ];

  return (
    <div
      className="
        rounded-3xl
        p-5
        lg:p-6
      "
      style={{
        backgroundColor:
          "var(--card)",
      }}
    >
      <h2
        className="
          text-base
          lg:text-lg
          font-semibold
          mb-6
        "
        style={{
          color:
            "var(--text)",
        }}
      >
        Interview Timeline
      </h2>

      <div className="space-y-5">

        {timeline.map(
          (item, index) => (
            <div
              key={index}
              className="
                flex
                gap-4
              "
            >
              {/* Timeline Line */}
              <div
                className="
                  flex
                  flex-col
                  items-center
                "
              >
                <div
                  className="
                    w-3
                    h-3
                    rounded-full
                  "
                  style={{
                    backgroundColor:
                      "var(--primary)",
                  }}
                />

                {index !==
                  timeline.length -
                    1 && (
                  <div
                    className="
                      w-[2px]
                      flex-1
                      mt-1
                    "
                    style={{
                      backgroundColor:
                        "var(--border)",
                    }}
                  />
                )}
              </div>

              {/* Content */}
              <div className="pb-4">

                <div
                  className="
                    flex
                    items-center
                    gap-2
                  "
                >
                  <Building2
                    size={16}
                    color="var(--primary)"
                  />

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
                    {item.company}
                  </h3>
                </div>

                <p
                  className="
                    text-sm
                    mt-1
                  "
                  style={{
                    color:
                      "var(--muted)",
                  }}
                >
                  {item.round}
                </p>

                <div
                  className="
                    flex
                    items-center
                    gap-2
                    mt-2
                  "
                >
                  <Calendar
                    size={14}
                    color="var(--muted)"
                  />

                  <span
                    className="
                      text-xs
                    "
                    style={{
                      color:
                        "var(--muted)",
                    }}
                  >
                    {item.date}
                  </span>
                </div>

              </div>
            </div>
          )
        )}

      </div>
    </div>
  );
};

export default InterviewTimeline;