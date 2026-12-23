"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { TOAST_Z_INDEX } from "@/lib/layout-z-index";
import { queryClient } from "@lib/utils/query-client";

import { Provider as ReduxProvider } from "react-redux";
import { store } from "@store/index";

export default function Provider({ children }: { children: React.ReactNode }) {
    return(
    <ReduxProvider store={store}>
        <QueryClientProvider client={queryClient}>
            {children}
            <Toaster
                position="top-right"
                containerClassName="app-toast-host"
                containerStyle={{ zIndex: TOAST_Z_INDEX }}
                toastOptions={{
                    duration: 3500,
                    style: {
                        fontFamily: "var(--font-poppins)",
                        fontSize: "14px",
                        borderRadius: "12px",
                        padding: "10px 14px",
                    },
                    success: {
                        iconTheme: { primary: "#16A34A", secondary: "#F0FDF4" },
                    },
                    error: {
                        iconTheme: { primary: "#DC2626", secondary: "#FEF2F2" },
                    },
                }}
            />
        </QueryClientProvider>
    </ReduxProvider>
    )
}