import useCreateLoanCalculation from "@/api/hooks/useCreateLoanCalculation";
import useIndustries from "@/api/hooks/useIndustries";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatCurrency, parseCurrency } from "@/utils/global.utils";
import { LoaderIcon } from "lucide-react";
import { type FC } from "react";
import useLoanCalculationForm, {
  type FormType,
} from "../hooks/useCalculationForm";
import CalculationInfoCard from "./CalculationInfoCard/CalculationInfoCard";

type Props = Record<string, never>;

const CalculationForm: FC<Props> = () => {
  const { data: industries } = useIndustries();
  const {
    mutateAsync: createLoanCalculation,
    isPending,
    data: calculationResponse,
  } = useCreateLoanCalculation();
  const { handleSubmit, register, formState, setValue, watch } =
    useLoanCalculationForm();
  const watchedIndustryId = watch("industryId");
  const monthlyRevenue = watch("monthlyRevenue");
  const loanAmount = watch("loanAmount");

  const onSubmit = (values: FormType) => {
    createLoanCalculation(values);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <CalculationInfoCard
        isLoading={isPending}
        calculationResponse={calculationResponse}
      />
      <div className="h-4" />
      <h4 className="font-bold">Company information</h4>

      <FieldGroup>
        <Field>
          <FieldLabel className="w-full" htmlFor="industryId">
            Industry
          </FieldLabel>
          <Select
            onValueChange={(val) => setValue("industryId", val as "hotel")}
            value={watchedIndustryId}
          >
            <SelectTrigger className="w-45">
              <SelectValue placeholder={"Select industry"} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {industries?.data.map(({ id, name }) => {
                  return (
                    <SelectItem key={id} value={id}>
                      {name}
                    </SelectItem>
                  );
                })}
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldDescription>
            {formState.errors.industryId?.message}
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="monthlyRevenue">Monthly Revenue</FieldLabel>
          <InputGroup>
            <InputGroupInput
              id="monthlyRevenue"
              value={
                monthlyRevenue ? formatCurrency(monthlyRevenue) : undefined
              }
              placeholder="123 456"
              onChange={(e) =>
                setValue("monthlyRevenue", parseCurrency(e.target.value), {
                  shouldValidate: true,
                })
              }
            />
            <InputGroupAddon align="inline-end">kr</InputGroupAddon>
          </InputGroup>

          <FieldDescription>
            {formState.errors.monthlyRevenue?.message}
          </FieldDescription>
        </Field>
      </FieldGroup>
      <h4 className="font-bold">Loan Request</h4>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="loanAmount">Loan Amount</FieldLabel>
          <InputGroup>
            <InputGroupInput
              placeholder="123 456"
              id="loanAmount"
              value={loanAmount ? formatCurrency(loanAmount) : undefined}
              onChange={(e) =>
                setValue("loanAmount", parseCurrency(e.target.value), {
                  shouldValidate: true,
                })
              }
            />
            <InputGroupAddon align="inline-end">kr</InputGroupAddon>
          </InputGroup>

          <FieldDescription>
            {formState.errors.loanAmount?.message}
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="loanTermMonths">Repayment duration</FieldLabel>
          <InputGroup>
            <InputGroupInput
              placeholder="6"
              id="loanTermMonths"
              {...register("loanTermMonths", { valueAsNumber: true })}
            />
            <InputGroupAddon align="inline-end">months</InputGroupAddon>
          </InputGroup>

          <FieldDescription>
            {formState.errors.loanTermMonths?.message}
          </FieldDescription>
        </Field>
      </FieldGroup>
      <div className="flex justify-end pt-4">
        <Button
          className={"w-full cursor-pointer bg-purple-700 hover:bg-purple-500"}
          disabled={isPending}
          size="lg"
          type="submit"
        >
          {isPending && <LoaderIcon className="animate-spin" />}
          Calculate Loan
        </Button>
      </div>
    </form>
  );
};

export default CalculationForm;
