import {
  Building2,
  MapPin,
  Briefcase,
} from "lucide-react";

import {
  applications,
} from "../../data/jobsData";

const getStatusColor = (
  status: string
) => {
  switch (status) {
    case "Applied":
      return "#3B82F6";

    case "Interview":
      return "#F59E0B";

    case "Offer":
      return "#10B981";

    case "Rejected":
      return "#EF4444";

    default:
      return "#64748B";
  }
};

const RecentApplications = () => {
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
          Recent Applications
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
          {applications.length}
        </span>
      </div>

      <div className="space-y-4">

        {applications.map(
          (job) => (
            <div
              key={job.id}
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
                <div>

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
                      {job.company}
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
                    {job.role}
                  </p>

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
                      `${getStatusColor(
                        job.status
                      )}20`,
                    color:
                      getStatusColor(
                        job.status
                      ),
                  }}
                >
                  {job.status}
                </span>
              </div>

              {/* Details */}
              <div
                className="
                  mt-4
                  space-y-2
                "
              >
                <div
                  className="
                    flex
                    items-center
                    gap-2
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
                    {job.location}
                  </span>
                </div>

                <div
                  className="
                    flex
                    items-center
                    gap-2
                  "
                >
                  <Briefcase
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
                    {job.workMode}
                  </span>
                </div>
              </div>

              {/* Footer */}
              <div
                className="
                  flex
                  justify-between
                  items-center
                  mt-4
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
                  {job.appliedDate}
                </span>

                <span
                  className="
                    text-sm
                    font-semibold
                  "
                  style={{
                    color:
                      "var(--primary)",
                  }}
                >
                  {job.salary}
                </span>
              </div>
            </div>
          )
        )}

      </div>
    </div>
  );
};

export default RecentApplications;