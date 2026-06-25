import {
  Calendar,
  MapPin,
  Building2,
} from "lucide-react";

import {
  interviews,
} from "../../data/jobsData";

const UpcomingInterviews = () => {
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
      <div
        className="
          flex
          justify-between
          items-center
          mb-5
        "
      >
        <h2
          className="
            text-base
            lg:text-lg
            font-semibold
          "
          style={{
            color:
              "var(--text)",
          }}
        >
          Upcoming Interviews
        </h2>

        <span
          className="
            text-xs
            px-3
            py-1
            rounded-full
          "
          style={{
            backgroundColor:
              "rgba(59,130,246,0.12)",
            color:
              "var(--primary)",
          }}
        >
          {interviews.length}
        </span>
      </div>

      <div className="space-y-4">

        {interviews.map(
          (item) => (
            <div
              key={item.id}
              className="
                rounded-2xl
                p-4
              "
              style={{
                backgroundColor:
                  "rgba(255,255,255,0.04)",
              }}
            >
              {/* Company */}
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

              {/* Role */}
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
                {item.role}
              </p>

              {/* Round */}
              <div
                className="
                  mt-2
                  inline-block
                  px-2
                  py-1
                  rounded-xl
                  text-xs
                "
                style={{
                  backgroundColor:
                    "rgba(16,185,129,0.12)",
                  color:
                    "#10B981",
                }}
              >
                {item.round}
              </div>

              {/* Location */}
              <div
                className="
                  flex
                  items-center
                  gap-2
                  mt-3
                "
              >
                <MapPin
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
                  {item.location}
                </span>
              </div>

              {/* Schedule */}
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
                  color="var(--primary)"
                />

                <span
                  className="
                    text-xs
                    font-medium
                  "
                  style={{
                    color:
                      "var(--primary)",
                  }}
                >
                  {item.schedule}
                </span>
              </div>
            </div>
          )
        )}

      </div>
    </div>
  );
};

export default UpcomingInterviews;