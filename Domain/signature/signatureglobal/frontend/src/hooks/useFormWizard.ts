import { AppDispatch, RootState } from "@/lib/store";
import {
  gotoStep,
  initForm,
  nextStep,
  prevStep,
  resetForm,
  setField,
  setFields,
} from "@/lib/store/WizardSlice";
import { useDispatch, useSelector } from "react-redux";
import { ZodError, ZodSchema } from "zod";

type WizardSchemas = {
  [step: number]: ZodSchema<any>;
};

const EMPTY_FORM = { step: 1, data: {} } as const;
const normalizeZodMessage = (message?: string) => {
  if (!message) return "Invalid value";
  if (
    message.includes("Invalid input: expected string, received undefined") ||
    message.includes("expected string, received undefined")
  ) {
    return "This field is required";
  }
  return message;
};

const zodErrorToFieldErrors = (error: ZodError): Record<string, string> => {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.map(String).join(".");
    if (!key || out[key]) continue;
    out[key] = normalizeZodMessage(issue.message);
  }
  return out;
};

export const useWizard = (formId: string, schemas?: WizardSchemas) => {
  const dispatch = useDispatch<AppDispatch>();

  const form = useSelector(
    (state: RootState) => state.wizard[formId] ?? EMPTY_FORM,
  );

  const initialize = (initialData: Record<string, any> = {}) =>
    dispatch(initForm({ formId, initialData }));

  const next = () => dispatch(nextStep({ formId }));

  const validatedNext = () => {
    if (!schemas) {
      next();
      return { success: true };
    }

    const schema = schemas[form.step];
    if (!schema) {
      next();
      return { success: true };
    }

    const result = schema.safeParse(form.data);

    if (!result.success) {
      return {
        success: false,
        errors: zodErrorToFieldErrors(result.error),
      };
    }

    next();
    return { success: true };
  };

  return {
    step: form.step,
    data: form.data,

    init: initialize,

    setField: (field: string, value: any) =>
      dispatch(setField({ formId, field, value })),

    setFields: (values: Record<string, any>) =>
      dispatch(setFields({ formId, values })),

    next,
    validatedNext, 
    goto: (step: number) => dispatch(gotoStep({ formId, step })),
    back: () => dispatch(prevStep({ formId })),
    reset: () => dispatch(resetForm({ formId })),
  };
};