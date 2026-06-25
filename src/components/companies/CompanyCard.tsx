import {
  Building2,
  MapPin,
  Briefcase,
  Calendar,
  Award,
} from "lucide-react";

type Props = {
  company: string;
  location: string;
};

const CompanyCard = ({
  company,
  location,
}: Props) => {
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

          <div
            className="
              flex
              items-center
              gap-2
              mt-2
            "
          >
            <MapPin
              size={14}
              color="var(--muted)"
            />

            <span
              className="
                text-sm
              "
              style={{
                color:
                  "var(--muted)",
              }}
            >
              {location}
            </span>
          </div>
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
              "rgba(59,130,246,0.15)",
            color:
              "var(--primary)",
          }}
        >
          Active
        </span>
      </div>

      {/* Stats */}
      <div
        className="
          grid
          grid-cols-3
          gap-3
          mt-5
        "
      >
        <div
          className="
            rounded-2xl
            p-3
            text-center
          "
          style={{
            backgroundColor:
              "rgba(255,255,255,0.04)",
          }}
        >
          <Briefcase
            size={16}
            color="#3B82F6"
          />

          <h4
            className="
              text-lg
              font-bold
              mt-2
            "
            style={{
              color:
                "var(--text)",
            }}
          >
            12
          </h4>

          <p
            className="
              text-[11px]
            "
            style={{
              color:
                "var(--muted)",
            }}
          >
            Applied
          </p>
        </div>

        <div
          className="
            rounded-2xl
            p-3
            text-center
          "
          style={{
            backgroundColor:
              "rgba(255,255,255,0.04)",
          }}
        >
          <Calendar
            size={16}
            color="#F59E0B"
          />

          <h4
            className="
              text-lg
              font-bold
              mt-2
            "
            style={{
              color:
                "var(--text)",
            }}
          >
            3
          </h4>

          <p
            className="
              text-[11px]
            "
            style={{
              color:
                "var(--muted)",
            }}
          >
            Interviews
          </p>
        </div>

        <div
          className="
            rounded-2xl
            p-3
            text-center
          "
          style={{
            backgroundColor:
              "rgba(255,255,255,0.04)",
          }}
        >
          <Award
            size={16}
            color="#10B981"
          />

          <h4
            className="
              text-lg
              font-bold
              mt-2
            "
            style={{
              color:
                "var(--text)",
            }}
          >
            1
          </h4>

          <p
            className="
              text-[11px]
            "
            style={{
              color:
                "var(--muted)",
            }}
          >
            Offers
          </p>
        </div>
      </div>

      {/* Footer */}
      <div
        className="
          flex
          justify-between
          items-center
          mt-5
        "
      >
        <span
          className="
            text-xs
          "
          style={{
            color:
              "var(--muted)",
          }}
        >
          Last activity 2 days ago
        </span>

        <button
          className="
            text-sm
            font-medium
          "
          style={{
            color:
              "var(--primary)",
          }}
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default CompanyCard;