import {
  Palette,
  Monitor,
  Shield,
  Bell,
} from "lucide-react";

import ThemeController
  from "../components/settings/ThemeController";

const Settings = () => {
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
          Settings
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
          Customize your Job Tracker
          experience.
        </p>
      </div>

      {/* Theme Settings */}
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
            items-center
            gap-3
            mb-5
          "
        >
          <Palette
            size={22}
            color="var(--primary)"
          />

          <div>
            <h2
              className="
                text-base
                lg:text-lg
                font-semibold
              "
              style={{
                color: "var(--text)",
              }}
            >
              Theme Settings
            </h2>

            <p
              className="
                text-xs
                lg:text-sm
              "
              style={{
                color: "var(--muted)",
              }}
            >
              Choose your preferred theme.
            </p>
          </div>
        </div>

        <ThemeController />
      </div>

      {/* Appearance */}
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
        <div
          className="
            flex
            items-center
            gap-3
          "
        >
          <Monitor
            size={20}
            color="var(--primary)"
          />

          <div>
            <h3
              className="
                font-semibold
                text-sm
                lg:text-base
              "
              style={{
                color: "var(--text)",
              }}
            >
              Responsive Design
            </h3>

            <p
              className="
                text-xs
                lg:text-sm
              "
              style={{
                color: "var(--muted)",
              }}
            >
              Optimized for mobile,
              tablet and desktop screens.
            </p>
          </div>
        </div>
      </div>

      {/* Notifications */}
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
        <div
          className="
            flex
            items-center
            gap-3
          "
        >
          <Bell
            size={20}
            color="var(--primary)"
          />

          <div>
            <h3
              className="
                font-semibold
                text-sm
                lg:text-base
              "
              style={{
                color: "var(--text)",
              }}
            >
              Notifications
            </h3>

            <p
              className="
                text-xs
                lg:text-sm
              "
              style={{
                color: "var(--muted)",
              }}
            >
              Interview reminders and
              application updates.
            </p>
          </div>
        </div>
      </div>

      {/* Security */}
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
        <div
          className="
            flex
            items-center
            gap-3
          "
        >
          <Shield
            size={20}
            color="var(--primary)"
          />

          <div>
            <h3
              className="
                font-semibold
                text-sm
                lg:text-base
              "
              style={{
                color: "var(--text)",
              }}
            >
              Data Security
            </h3>

            <p
              className="
                text-xs
                lg:text-sm
              "
              style={{
                color: "var(--muted)",
              }}
            >
              Your job applications are
              stored securely.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Settings;