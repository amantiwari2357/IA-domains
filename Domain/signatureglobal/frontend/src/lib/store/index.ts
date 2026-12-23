import { configureStore } from "@reduxjs/toolkit";
import wizardReducer from "./WizardSlice";

export const store = configureStore({
    reducer: {
        wizard: wizardReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [
                    "wizard/initForm",
                    "wizard/setField",
                    "wizard/setFields",
                ],
                ignoredActionPaths: [
                    "payload.value",
                    "payload.values",
                    "payload.initialData",
                ],
                ignoredPaths: ["wizard"],
            },
        }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;