import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { LoaderIcon } from "lucide-react";
import type { FC } from "react";

type Props = {
  badgeLabel?: string;
  className?: string;
  title?: string;
  descriptions: { key: string; value?: string }[];
  isLoading: boolean;
};

const InfoCard: FC<Props> = ({
  badgeLabel,
  className,
  title = "Loan terms",
  descriptions,
  isLoading,
}) => {
  const containerClass = cn("p-2 rounded min-h-32", className);

  if (isLoading) {
    return (
      <div className={containerClass}>
        <LoaderIcon size={32} className="animate-spin self-center" />
      </div>
    );
  }

  return (
    <div className={containerClass}>
      <div className="flex justify-between">
        <p className="font-bold text-xl">{title}</p>
        {badgeLabel && <Badge variant="secondary">{badgeLabel}</Badge>}
      </div>
      {descriptions.map(({ key, value }) => (
        <p key={key}>
          {key}
          <strong>{`${value ? `: ${value}` : ""}`}</strong>
        </p>
      ))}
    </div>
  );
};

export default InfoCard;
