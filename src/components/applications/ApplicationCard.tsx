import StatusBadge
  from "./StatusBadge";

import {
  MapPin,
  Briefcase,
  Calendar,
  Building2,
  ChevronRight,
} from "lucide-react";

import type {
  Job,
} from "../../types/job";

type Props = {
  job: Job;
};

const ApplicationCard = ({
  job,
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
          gap-3
        "
      >
        <div
          className="
            flex
            gap-3
          "
        >
          <div
            className="
              w-12
              h-12
              rounded-2xl
              flex
              items-center
              justify-center
            "
            style={{
              backgroundColor:
                "rgba(59,130,246,0.12)",
            }}
          >
            <Building2
              size={20}
              color="var(--primary)"
            />
          </div>

          <div>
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
              {job.company}
            </h2>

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
              {job.role}
            </p>
          </div>
        </div>

        <StatusBadge
          status={job.status}
        />
      </div>

      {/* Details */}
      <div
        className="
          mt-5
          grid
          grid-cols-1
          sm:grid-cols-2
          gap-3
        "
      >
        <div
          className="
            flex
            items-center
            gap-2
            text-sm
          "
          style={{
            color:
              "var(--muted)",
          }}
        >
          <MapPin size={14} />

          {job.location}
        </div>

        <div
          className="
            flex
            items-center
            gap-2
            text-sm
          "
          style={{
            color:
              "var(--muted)",
          }}
        >
          <Briefcase
            size={14}
          />

          {job.workMode}
        </div>

        <div
          className="
            flex
            items-center
            gap-2
            text-sm
          "
          style={{
            color:
              "var(--muted)",
          }}
        >
          <Calendar
            size={14}
          />

          {job.appliedDate}
        </div>

        <div
          className="
            text-sm
            font-semibold
          "
          style={{
            color:
              "#10B981",
          }}
        >
          {job.salary}
        </div>
      </div>

      {/* Footer */}
      <div
        className="
          flex
          justify-between
          items-center
          mt-5
          pt-4
        "
        style={{
          borderTop:
            "1px solid var(--border)",
        }}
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
          Applied via Job Tracker
        </span>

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
          View

          <ChevronRight
            size={16}
          />
        </button>
      </div>
    </div>
  );
};

export default ApplicationCard;