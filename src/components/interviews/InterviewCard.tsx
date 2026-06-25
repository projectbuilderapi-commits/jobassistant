import {
  Calendar,
  Building2,
  ArrowRight,
} from "lucide-react";

type Props = {
  company: string;
  role: string;
  schedule: string;
};

const InterviewCard = ({
  company,
  role,
  schedule,
}: Props) => {
  return (
    <div
      className="
        rounded-3xl
        p-5
        transition-all
        hover:scale-[1.01]
      "
      style={{
        backgroundColor:
          "var(--card)",
        border:
          "1px solid var(--border)",
      }}
    >
      {/* Header */}
      <div
        className="
          flex
          justify-between
          items-start
        "
      >
        <div>
          <div
            className="
              flex
              items-center
              gap-2
            "
          >
            <Building2
              size={18}
              color="var(--primary)"
            />

            <h3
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
              {company}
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
            {role}
          </p>
        </div>

        <span
          className="
            text-xs
            px-3
            py-1
            rounded-full
          "
          style={{
            backgroundColor:
              "rgba(59,130,246,0.15)",
            color:
              "var(--primary)",
          }}
        >
          Upcoming
        </span>
      </div>

      {/* Schedule */}
      <div
        className="
          flex
          items-center
          gap-2
          mt-4
        "
      >
        <Calendar
          size={16}
          color="var(--primary)"
        />

        <span
          className="
            text-sm
            font-medium
          "
          style={{
            color:
              "var(--primary)",
          }}
        >
          {schedule}
        </span>
      </div>

      {/* Footer */}
      <div
        className="
          flex
          justify-end
          mt-4
        "
      >
        <button
          className="
            flex
            items-center
            gap-1
            text-sm
            font-medium
          "
          style={{
            color:
              "var(--primary)",
          }}
        >
          View Details

          <ArrowRight
            size={15}
          />
        </button>
      </div>
    </div>
  );
};

export default InterviewCard;