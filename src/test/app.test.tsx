import type { IndustriesResponse } from "@/api/endpoints/industries.endpoint";
import type {
  CalculationResponse,
  CalulateBody,
  ErrorResponse,
} from "@/api/endpoints/loans.endpoint";
import useCreateLoanCalculation from "@/api/hooks/useCreateLoanCalculation";
import useIndustries from "@/api/hooks/useIndustries";
import CalculationForm from "@/components/forms/CalculationForm";
import type { UseMutationResult } from "@tanstack/react-query";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/api/hooks/useCreateLoanCalculation", () => ({ default: vi.fn() }));
vi.mock("@/api/hooks/useIndustries", () => ({ default: vi.fn() }));

const mockedUseIndustries = vi.mocked(useIndustries);
const mockedUseCreateLoanCalculation = vi.mocked(useCreateLoanCalculation);

type MutateAsyncFn = (variables: CalulateBody) => Promise<CalculationResponse>;

afterEach(() => {
  cleanup();
});

beforeEach(() => {
  vi.clearAllMocks();
});

Object.defineProperty(HTMLElement.prototype, "hasPointerCapture", {
  value: () => false,
});

Object.defineProperty(HTMLElement.prototype, "setPointerCapture", {
  value: () => {},
});

Object.defineProperty(HTMLElement.prototype, "releasePointerCapture", {
  value: () => {},
});

Object.defineProperty(window.HTMLElement.prototype, "scrollIntoView", {
  configurable: true,
  value: () => {},
});

const industriesResponse: IndustriesResponse = {
  success: true,
  data: [
    { id: "1", name: "Industry 1" },
    { id: "2", name: "Industry 2" },
  ],
};

const setup = (opts?: { isPending?: boolean }) => {
  const mutateAsync = vi.fn<MutateAsyncFn>();

  type UseIndustriesReturn = ReturnType<typeof useIndustries>;

  mockedUseIndustries.mockReturnValue({
    data: industriesResponse,
  } as UseIndustriesReturn);

  const mockCreateLoanCalculation: UseMutationResult<
    CalculationResponse,
    ErrorResponse,
    CalulateBody,
    unknown
  > = {
    mutate: vi.fn<(variables: CalulateBody) => void>(),
    mutateAsync,
    reset: vi.fn<() => void>(),
    status: "idle",
    data: undefined,
    error: null,
    isPending: !!opts?.isPending as false,
    submittedAt: Date.now(),
    isIdle: true,
    isError: false,
    isSuccess: false,
    variables: undefined,
    context: undefined,
    failureCount: 0,
    failureReason: { error: "", messages: [], message: "", success: false },
    isPaused: false,
  };
  mockedUseCreateLoanCalculation.mockReturnValue(mockCreateLoanCalculation);

  render(<CalculationForm />);

  return {
    industryField: screen.getByTestId("industryId"),
    monthlyRevenueField: screen.getByTestId("monthlyRevenue"),
    loanAmountField: screen.getByLabelText(/Loan Amount/i),
    loanTermField: screen.getByLabelText(/Repayment duration/i),
    submitButton: screen.getByRole("button", { name: /Calculate Loan/i }),
    mutateAsync,
  };
};

describe("CalculationForm", () => {
  it("renders the form fields correctly", () => {
    const {
      industryField,
      monthlyRevenueField,
      loanAmountField,
      loanTermField,
      submitButton,
    } = setup();

    expect(industryField).toBeTruthy();
    expect(monthlyRevenueField).toBeTruthy();
    expect(loanAmountField).toBeTruthy();
    expect(loanTermField).toBeTruthy();
    expect(submitButton).toBeTruthy();
  });

  it("validates required fields", async () => {
    const { submitButton } = setup();

    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Industry is required/i)).toBeTruthy();
      expect(
        screen.getAllByText(/Only numbers allowed/i).length
      ).toBeGreaterThan(0);
    });
  });

  it("submits the form with valid data", async () => {
    const {
      industryField,
      monthlyRevenueField,
      loanAmountField,
      loanTermField,
      submitButton,
      mutateAsync,
    } = setup();

    await userEvent.click(industryField);

    const option = await screen.findByRole("option", {
      name: "Industry 1",
    });

    await userEvent.click(option);

    fireEvent.change(monthlyRevenueField, { target: { value: "100000" } });
    fireEvent.change(loanAmountField, { target: { value: "50000" } });
    fireEvent.change(loanTermField, { target: { value: "12" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mutateAsync).toHaveBeenCalledWith({
        industryId: "1",
        monthlyRevenue: 100000,
        loanAmount: 50000,
        loanTermMonths: 12,
      });
    });
  });

  it("displays loading state when submitting", () => {
    const { submitButton } = setup({ isPending: true });

    expect(submitButton).toHaveProperty("disabled", true);
  });
});
