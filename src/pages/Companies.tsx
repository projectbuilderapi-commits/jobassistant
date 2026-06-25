import {
  Building2,
  MapPin,
  Award,
} from "lucide-react";

import CompanyCard
  from "../components/companies/CompanyCard";

import CompanyStats
  from "../components/companies/CompanyStats";

const Companies = () => {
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
          Companies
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
          Track companies you've
          applied to and monitor
          opportunities.
        </p>
      </div>

      {/* Overview Stats */}
      <CompanyStats />

      {/* Quick Summary */}
      <div
        className="
          grid
          grid-cols-2
          lg:grid-cols-3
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
          <Building2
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
            Companies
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
          <MapPin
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
            6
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
            Cities
          </p>
        </div>

        <div
          className="
            rounded-3xl
            p-4
            col-span-2
            lg:col-span-1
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
      </div>

      {/* Company List */}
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
          Applied Companies
        </h2>

        <div className="space-y-4">

          <CompanyCard
            company="Google"
            location="Bangalore"
          />

          <CompanyCard
            company="Amazon"
            location="Hyderabad"
          />

          <CompanyCard
            company="Microsoft"
            location="Noida"
          />

          <CompanyCard
            company="Zoho"
            location="Chennai"
          />

          <CompanyCard
            company="Infosys"
            location="Chennai"
          />

        </div>
      </div>

    </div>
  );
};

export default Companies;