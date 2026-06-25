import {
  CheckCircle2,
  Clock3,
  XCircle,
  Briefcase,
} from "lucide-react";

type Props = {
  status:
    | "Applied"
    | "Interview"
    | "Rejected"
    | "Offer";
};

const StatusBadge = ({
  status,
}: Props) => {
  const config = {
    Applied: {
      color: "#3B82F6",
      icon: Briefcase,
    },

    Interview: {
      color: "#F59E0B",
      icon: Clock3,
    },

    Rejected: {
      color: "#EF4444",
      icon: XCircle,
    },

    Offer: {
      color: "#10B981",
      icon: CheckCircle2,
    },
  };

  const {
    color,
    icon: Icon,
  } = config[status];

  return (
    <span
      className="
        inline-flex
        items-center
        gap-1.5
        px-3
        py-1.5
        rounded-full
        text-xs
        font-medium
      "
      style={{
        backgroundColor:
          `${color}20`,
        color,
      }}
    >
      <Icon size={12} />

      {status}
    </span>
  );
};

export default StatusBadge;