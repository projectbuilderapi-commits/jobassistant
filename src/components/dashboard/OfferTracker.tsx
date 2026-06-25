import {
  Building2,
  Award,
  Calendar,
} from "lucide-react";

const offers = [
  {
    company: "Google",
    salary: "₹18 LPA",
    date: "20 Jun 2026",
    status: "Accepted",
  },
  {
    company: "Microsoft",
    salary: "₹15 LPA",
    date: "18 Jun 2026",
    status: "Pending",
  },
];

const OfferTracker = () => {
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
          Offer Tracker
        </h2>

        <Award
          size={20}
          color="#10B981"
        />
      </div>

      <div className="space-y-4">

        {offers.map((offer) => (
          <div
            key={offer.company}
            className="
              rounded-2xl
              p-4
            "
            style={{
              backgroundColor:
                "rgba(255,255,255,0.04)",
            }}
          >
            {/* Top */}
            <div
              className="
                flex
                justify-between
                items-start
              "
            >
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
                  {offer.company}
                </h3>
              </div>

              <span
                className="
                  px-3
                  py-1
                  rounded-full
                  text-xs
                  font-medium
                "
                style={{
                  backgroundColor:
                    offer.status ===
                    "Accepted"
                      ? "rgba(16,185,129,0.15)"
                      : "rgba(245,158,11,0.15)",

                  color:
                    offer.status ===
                    "Accepted"
                      ? "#10B981"
                      : "#F59E0B",
                }}
              >
                {offer.status}
              </span>
            </div>

            {/* Salary */}
            <h2
              className="
                text-xl
                font-bold
                mt-3
              "
              style={{
                color:
                  "#10B981",
              }}
            >
              {offer.salary}
            </h2>

            {/* Date */}
            <div
              className="
                flex
                items-center
                gap-2
                mt-3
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
                {offer.date}
              </span>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default OfferTracker;