import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type FormState<T = Record<string, any>> = {
  step: number;
  data: T;
};

export type WizardSlice = {
  [formId: string]: FormState;
};

const initialState: WizardSlice = {};

const wizardSlice = createSlice({
  name: "wizard",
  initialState,
  reducers: {
initForm: (
  state,
  action: PayloadAction<{
    formId: string;
    initialData?: Record<string, any>;
  }>
) => {
  const { formId, initialData = {} } = action.payload;
  state[formId] = {
    step: 1,
    data: initialData,
  };
},

    setField: (
      state,
      action: PayloadAction<{ formId: string; field: string; value: any }>,
    ) => {
      const { formId, field, value } = action.payload;
      state[formId].data[field] = value;
    },

    setFields: (
      state,
      action: PayloadAction<{ formId: string; values: Record<string, any> }>,
    ) => {
      const { formId, values } = action.payload;
      state[formId].data = { ...state[formId].data, ...values };
    },

    nextStep: (state, action: PayloadAction<{ formId: string }>) => {
      state[action.payload.formId].step += 1;
    },

    prevStep: (state, action: PayloadAction<{ formId: string }>) => {
      state[action.payload.formId].step -= 1;
    },

    resetForm: (state, action: PayloadAction<{ formId: string }>) => {
      state[action.payload.formId] = {
        step: 1,
        data: {},
      };
    },

    gotoStep: (state, action: PayloadAction<{ formId: string; step: number }>) => {
      state[action.payload.formId].step = action.payload.step;
    },
  },
});

export const { initForm, setField, setFields, nextStep, prevStep, resetForm, gotoStep } = wizardSlice.actions;

export default wizardSlice.reducer;
