import {
  Calendar,
  Clock,
  Building2,
} from "lucide-react";

import InterviewTimeline
  from "../components/interviews/InterviewTimeline";

import InterviewCard
  from "../components/interviews/InterviewCard";

import {
  interviews,
} from "../data/jobsData";

const Interviews = () => {
  const totalInterviews =
    interviews.length;

  const totalCompanies =
    new Set(
      interviews.map(
        (item) => item.company
      )
    ).size;

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1
          className="
            text-2xl
            lg:text-3xl
            font-bold
          "
          style={{
            color: "var(--text)",
          }}
        >
          Interviews
        </h1>

        <p
          className="
            text-sm
            mt-1
          "
          style={{
            color: "var(--muted)",
          }}
        >
          Track upcoming interviews
          and preparation progress.
        </p>
      </div>

      {/* Stats */}
      <div
        className="
          grid
          grid-cols-2
          lg:grid-cols-3
          gap-4
        "
      >
        {/* Total Interviews */}
        <div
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
          <Calendar
            size={20}
            color="var(--primary)"
          />

          <h3
            className="
              text-2xl
              lg:text-3xl
              font-bold
              mt-3
            "
            style={{
              color: "var(--text)",
            }}
          >
            {totalInterviews}
          </h3>

          <p
            className="
              text-xs
              mt-1
            "
            style={{
              color: "var(--muted)",
            }}
          >
            Scheduled
          </p>
        </div>

        {/* This Week */}
        <div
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
          <Clock
            size={20}
            color="#F59E0B"
          />

          <h3
            className="
              text-2xl
              lg:text-3xl
              font-bold
              mt-3
            "
            style={{
              color: "var(--text)",
            }}
          >
            3
          </h3>

          <p
            className="
              text-xs
              mt-1
            "
            style={{
              color: "var(--muted)",
            }}
          >
            This Week
          </p>
        </div>

        {/* Companies */}
        <div
          className="
            rounded-3xl
            p-4
            lg:p-5
            col-span-2
            lg:col-span-1
          "
          style={{
            backgroundColor:
              "var(--card)",
          }}
        >
          <Building2
            size={20}
            color="#10B981"
          />

          <h3
            className="
              text-2xl
              lg:text-3xl
              font-bold
              mt-3
            "
            style={{
              color: "var(--text)",
            }}
          >
            {totalCompanies}
          </h3>

          <p
            className="
              text-xs
              mt-1
            "
            style={{
              color: "var(--muted)",
            }}
          >
            Companies
          </p>
        </div>
      </div>

      {/* Timeline */}
      <InterviewTimeline />

      {/* Upcoming Interviews */}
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
            mb-5
          "
          style={{
            color: "var(--text)",
          }}
        >
          Upcoming Interviews
        </h2>

        <div className="space-y-4">

          {interviews.map(
            (item) => (
              <InterviewCard
                key={item.id}
                company={
                  item.company
                }
                role={
                  item.role
                }
                schedule={
                  item.schedule
                }
              />
            )
          )}

        </div>
      </div>

    </div>
  );
};

export default Interviews;