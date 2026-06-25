import ProfileCard
  from "../components/profile/ProfileCard";

import {
  Briefcase,
  Calendar,
  Award,
  TrendingUp,
} from "lucide-react";

const Profile = () => {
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
          Profile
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
          Manage your job search profile.
        </p>
      </div>

      {/* Main Profile */}
      <ProfileCard />

      {/* Stats */}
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
            120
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
            Applications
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
            15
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
            Interviews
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
          <Award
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
          <TrendingUp
            size={20}
            color="#8B5CF6"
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
            12%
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
            Success Rate
          </p>
        </div>
      </div>

      {/* Career Summary */}
      <div
        className="
          rounded-3xl
          p-5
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
            mb-3
          "
          style={{
            color: "var(--text)",
          }}
        >
          Career Summary
        </h2>

        <p
          className="
            text-sm
            leading-6
          "
          style={{
            color: "var(--muted)",
          }}
        >
          Actively applying for Frontend,
          React and Full Stack Developer
          roles. Focused on product-based
          companies and remote
          opportunities.
        </p>
      </div>

    </div>
  );
};

export default Profile;