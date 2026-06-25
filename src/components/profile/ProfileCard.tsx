import {
  Mail,
  Briefcase,
  Award,
  MapPin,
} from "lucide-react";

const ProfileCard = () => {
  return (
    <div
      className="
        rounded-3xl
        overflow-hidden
      "
      style={{
        backgroundColor:
          "var(--card)",
      }}
    >
      {/* Header */}
      <div
        className="
          h-28
          lg:h-36
        "
        style={{
          background:
            "linear-gradient(135deg,var(--primary),#8b5cf6)",
        }}
      />

      {/* Profile Section */}
      <div className="px-6 pb-6">

        <div
          className="
            w-24
            h-24
            rounded-full
            flex
            items-center
            justify-center
            text-3xl
            font-bold
            -mt-12
            border-4
            mx-auto
          "
          style={{
            backgroundColor:
              "var(--card)",
            borderColor:
              "var(--bg)",
            color:
              "var(--primary)",
          }}
        >
          S
        </div>

        <div className="text-center mt-4">

          <h2
            className="
              text-xl
              lg:text-2xl
              font-bold
            "
            style={{
              color:
                "var(--text)",
            }}
          >
            User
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
            Frontend Developer
          </p>

        </div>

        {/* Info */}
        <div
          className="
            mt-8
            space-y-4
          "
        >
          <div
            className="
              flex
              items-center
              gap-3
            "
            style={{
              color:
                "var(--text)",
            }}
          >
            <Mail
              size={18}
              color="var(--primary)"
            />
            <span className="text-sm">
              user@example.com
            </span>
          </div>

          <div
            className="
              flex
              items-center
              gap-3
            "
            style={{
              color:
                "var(--text)",
            }}
          >
            <MapPin
              size={18}
              color="var(--primary)"
            />
            <span className="text-sm">
              Chennai, India
            </span>
          </div>
        </div>

        {/* Statistics */}
        <div
          className="
            grid
            grid-cols-2
            gap-4
            mt-8
          "
        >
          <div
            className="
              rounded-2xl
              p-4
              text-center
            "
            style={{
              backgroundColor:
                "rgba(255,255,255,0.04)",
            }}
          >
            <Briefcase
              size={18}
              color="var(--primary)"
            />

            <h3
              className="
                text-2xl
                font-bold
                mt-2
              "
              style={{
                color:
                  "var(--text)",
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
                color:
                  "var(--muted)",
              }}
            >
              Applications
            </p>
          </div>

          <div
            className="
              rounded-2xl
              p-4
              text-center
            "
            style={{
              backgroundColor:
                "rgba(255,255,255,0.04)",
            }}
          >
            <Award
              size={18}
              color="#10B981"
            />

            <h3
              className="
                text-2xl
                font-bold
                mt-2
              "
              style={{
                color:
                  "var(--text)",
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
                color:
                  "var(--muted)",
              }}
            >
              Offers
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProfileCard;