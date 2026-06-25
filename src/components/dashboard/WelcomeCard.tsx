import {
  Briefcase,
  Calendar,
  Award,
} from "lucide-react";

const WelcomeCard = () => {
  return (
    <div
      className="
        rounded-3xl
        p-5
        lg:p-7
        overflow-hidden
      "
      style={{
        background:
          "linear-gradient(135deg,#2563eb,#7c3aed)",
        color: "#fff",
      }}
    >
      {/* Header */}
      <div
        className="
          flex
          justify-between
          items-start
          gap-4
        "
      >
        <div>
          <h2
            className="
              text-base
              lg:text-lg
              font-medium
            "
          >
            Welcome Back 👋
          </h2>

          <h1
            className="
              text-2xl
              lg:text-4xl
              font-bold
              mt-2
            "
          >
            User
          </h1>

          <p
            className="
              text-xs
              lg:text-sm
              mt-3
              opacity-90
              max-w-md
            "
          >
            Keep track of your applications,
            interviews and offers from one
            dashboard.
          </p>
        </div>

        {/* Desktop Only */}
        <div
          className="
            hidden
            lg:flex
            items-center
            justify-center
            w-20
            h-20
            rounded-3xl
          "
          style={{
            background:
              "rgba(255,255,255,0.12)",
          }}
        >
          💼
        </div>
      </div>

      {/* Stats */}
      <div
        className="
          grid
          grid-cols-3
          gap-3
          mt-6
        "
      >
        <div
          className="
            rounded-2xl
            p-3
          "
          style={{
            background:
              "rgba(255,255,255,0.12)",
          }}
        >
          <Briefcase size={16} />

          <h3
            className="
              text-lg
              font-bold
              mt-2
            "
          >
            120
          </h3>

          <p className="text-[11px]">
            Applications
          </p>
        </div>

        <div
          className="
            rounded-2xl
            p-3
          "
          style={{
            background:
              "rgba(255,255,255,0.12)",
          }}
        >
          <Calendar size={16} />

          <h3
            className="
              text-lg
              font-bold
              mt-2
            "
          >
            15
          </h3>

          <p className="text-[11px]">
            Interviews
          </p>
        </div>

        <div
          className="
            rounded-2xl
            p-3
          "
          style={{
            background:
              "rgba(255,255,255,0.12)",
          }}
        >
          <Award size={16} />

          <h3
            className="
              text-lg
              font-bold
              mt-2
            "
          >
            3
          </h3>

          <p className="text-[11px]">
            Offers
          </p>
        </div>
      </div>
    </div>
  );
};

export default WelcomeCard;