import type { AxiosInstance } from "axios";
import { Endpoint } from "../constructors";

export default class LoansEndpoint extends Endpoint {
  static readonly endpoint = "/loans";

  constructor(axiosInstance: AxiosInstance) {
    super(LoansEndpoint.endpoint, axiosInstance);
  }

  calculate = (params: CalulateBody) => {
    return this.post<CalculationResponse>("/calculate", params);
  };
}

export type CalulateBody = {
  industryId: string;
  loanAmount: number;
  loanTermMonths: number;
  monthlyRevenue: number;
};

export type CalculationResponse = {
  success: boolean;
  data: {
    industry: {
      id: string;
      name: string;
      additionalInterestRate: number;
      interestRate: number;
    };
    approval: {
      status: "not_approved" | "approved";
      requestedAmount: number;
      approvedAmount: number;
      maxLoanAmount: number;
      monthlyRevenue: number;
      revenueFactor: number;
      revenueCategory: string;
    };
    loanDetails: {
      loanAmount: number;
      loanTermMonths: number;
      annualInterestRate: number;
      monthlyPayment: number;
      totalPayment: number;
      totalInterest: number;
    };
  };
};

export type ErrorResponse = {
  success: false;
  error: string;
  message: string;
  messages: string[];
};
