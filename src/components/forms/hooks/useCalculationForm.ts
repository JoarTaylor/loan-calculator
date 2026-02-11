import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type UseFormProps } from "react-hook-form";
import z from "zod";

export type FormType = z.infer<typeof formSchema>;

const formSchema = z.object({
  industryId: z.string("Industry is required"),
  loanAmount: z
    .number("Only numbers allowed")
    .positive({ error: "Minimum 1 kr" }),
  loanTermMonths: z
    .number("Only numbers allowed")
    .positive({ error: "Minimum 1 month" })
    .refine((num) => Number.isInteger(num), {
      error: "Decimals are not allowed",
    }),
  monthlyRevenue: z
    .number("Only numbers allowed")
    .positive({ error: "Minimum 1 kr" })
    .refine((num) => Number.isInteger(num), {
      error: "Decimals are not allowed",
    }),
});

const useLoanCalculationForm = ({
  onError,
  onSuccess,
  ...formOptions
}: Options | undefined = {}) => {
  const form = useForm<FormType>({
    reValidateMode: "onSubmit",
    ...formOptions,

    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (values: FormType) => {
    try {
      onSuccess?.(values);
    } catch (error) {
      form.setError("root", { message: (error as Error).message });
      onError?.(error as Error);
    }
  };

  return { ...form, onSubmit: form.handleSubmit(onSubmit) };
};

type Options = {
  onError?(error: Error): void;
  onSubmit?(inputs: FormType): void;
  onSuccess?(values: FormType): void;
} & Omit<UseFormProps<FormType>, "resolver" | "defaultValues">;

export default useLoanCalculationForm;
