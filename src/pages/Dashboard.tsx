import WelcomeCard
  from "../components/dashboard/WelcomeCard";

import StatsCards
  from "../components/dashboard/StatsCards";

import RecentApplications
  from "../components/dashboard/RecentApplications";

import UpcomingInterviews
  from "../components/dashboard/UpcomingInterviews";

import OfferTracker
  from "../components/dashboard/OfferTracker";

const Dashboard = () => {
  return (
    <div className="space-y-6">

      {/* Page Header */}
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
          Dashboard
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
          Track your applications,
          interviews and offers
          in one place.
        </p>
      </div>

      {/* Welcome Banner */}
      <WelcomeCard />

      {/* Statistics */}
      <StatsCards />

      {/* Main Content */}
      <div
        className="
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-6
        "
      >
        <RecentApplications />

        <UpcomingInterviews />
      </div>

      {/* Offer Section */}
      <OfferTracker />

    </div>
  );
};

export default Dashboard;