import {
  Briefcase,
  Calendar,
  CheckCircle,
  XCircle,
} from "lucide-react";

import SearchBar
  from "../components/applications/SearchBar";

import ApplicationFilter
  from "../components/applications/ApplicationFilter";

import ApplicationCard
  from "../components/applications/ApplicationCard";

import {
  applications,
} from "../data/jobsData";

const Applications = () => {
  const applied =
    applications.filter(
      (item) =>
        item.status === "Applied"
    ).length;

  const interview =
    applications.filter(
      (item) =>
        item.status === "Interview"
    ).length;

  const offers =
    applications.filter(
      (item) =>
        item.status === "Offer"
    ).length;

  const rejected =
    applications.filter(
      (item) =>
        item.status === "Rejected"
    ).length;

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
          Applications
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
          Track and manage all your
          job applications in one place.
        </p>
      </div>

      {/* Status Overview */}
      <div
        className="
          grid
          grid-cols-2
          lg:grid-cols-4
          gap-4
        "
      >
        <div
          className="
            rounded-3xl
            p-4
          "
          style={{
            backgroundColor:
              "var(--card)",
          }}
        >
          <Briefcase
            size={20}
            color="var(--primary)"
          />

          <h3
            className="
              text-2xl
              font-bold
              mt-3
            "
            style={{
              color: "var(--text)",
            }}
          >
            {applied}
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
            Applied
          </p>
        </div>

        <div
          className="
            rounded-3xl
            p-4
          "
          style={{
            backgroundColor:
              "var(--card)",
          }}
        >
          <Calendar
            size={20}
            color="#F59E0B"
          />

          <h3
            className="
              text-2xl
              font-bold
              mt-3
            "
            style={{
              color: "var(--text)",
            }}
          >
            {interview}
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
            Interview
          </p>
        </div>

        <div
          className="
            rounded-3xl
            p-4
          "
          style={{
            backgroundColor:
              "var(--card)",
          }}
        >
          <CheckCircle
            size={20}
            color="#10B981"
          />

          <h3
            className="
              text-2xl
              font-bold
              mt-3
            "
            style={{
              color: "var(--text)",
            }}
          >
            {offers}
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
            Offers
          </p>
        </div>

        <div
          className="
            rounded-3xl
            p-4
          "
          style={{
            backgroundColor:
              "var(--card)",
          }}
        >
          <XCircle
            size={20}
            color="#EF4444"
          />

          <h3
            className="
              text-2xl
              font-bold
              mt-3
            "
            style={{
              color: "var(--text)",
            }}
          >
            {rejected}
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
            Rejected
          </p>
        </div>
      </div>

      {/* Search */}
      <SearchBar />

      {/* Filter */}
      <ApplicationFilter />

      {/* Applications List */}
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
          Recent Applications
        </h2>

        <div className="space-y-4">

          {applications.map(
            (job) => (
              <ApplicationCard
                key={job.id}
                job={job}
              />
            )
          )}

        </div>
      </div>

    </div>
  );
};

export default Applications;