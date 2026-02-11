import type { CalculationResponse } from "@/api/endpoints/loans.endpoint";
import InfoCard from "@/components/molecules/InfoCard";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/utils/global.utils";
import { useMemo, type FC } from "react";

type Props = {
  calculationResponse?: CalculationResponse;
  isLoading: boolean;
};

const CalculationInfoCard: FC<Props> = ({ calculationResponse, isLoading }) => {
  const { data } = calculationResponse ?? {};
  const { approval, loanDetails } = data ?? {};
  const { status } = approval ?? {};

  const {
    descriptions,
    badge,
  }: {
    badge?: string;
    descriptions: { key: string; value?: string }[];
  } = useMemo(() => {
    switch (status) {
      case "approved":
        return {
          badge: "Approved",
          descriptions: [
            ...(loanDetails?.annualInterestRate
              ? [
                  {
                    key: "Interest rate",
                    value: `${loanDetails?.annualInterestRate} %`,
                  },
                ]
              : []),
            ...(loanDetails?.totalInterest
              ? [
                  {
                    key: "Total interest cost",
                    value: `${formatCurrency(loanDetails?.totalInterest)} kr`,
                  },
                ]
              : []),
            ...(loanDetails?.totalPayment
              ? [
                  {
                    key: "Total repayment amount",
                    value: `${formatCurrency(loanDetails?.totalPayment)} kr`,
                  },
                ]
              : []),
          ],
        };
      case "not_approved":
        return {
          badge: "Rejected",
          descriptions: [
            ...(approval?.maxLoanAmount
              ? [
                  {
                    key: "Max loan amount",
                    value: `${formatCurrency(approval?.maxLoanAmount)} kr`,
                  },
                ]
              : []),
          ],
        };
      default:
        return {
          descriptions: [{ key: "Calculate your personalized loan terms" }],
        };
    }
  }, [
    status,
    approval?.maxLoanAmount,
    loanDetails?.annualInterestRate,
    loanDetails?.totalPayment,
    loanDetails?.totalInterest,
  ]);

  return (
    <InfoCard
      isLoading={isLoading}
      descriptions={descriptions}
      badgeLabel={badge}
      className={cn("bg-gray-300", {
        "bg-red-300": status === "not_approved",
        "bg-green-300": status === "approved",
      })}
    />
  );
};

export default CalculationInfoCard;
