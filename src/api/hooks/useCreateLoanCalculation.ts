import { useMutation } from "@tanstack/react-query";

import { toast } from "sonner";
import api from "..";
import type {
  CalculationResponse,
  CalulateBody,
  ErrorResponse,
} from "../endpoints/loans.endpoint";

const useCreateLoanCalculation = () => {
  return useMutation<CalculationResponse, ErrorResponse, CalulateBody, unknown>(
    {
      mutationFn: api.loans.calculate,
      onError: (e) => {
        console.log(e);
        toast.error(e.messages.join(", "));
      },
    }
  );
};

export default useCreateLoanCalculation;
