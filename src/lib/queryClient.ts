
import {
    QueryClient,
    QueryCache,
    MutationCache,
} from "@tanstack/react-query";

import { getErrorMessage, showGlobalError } from "./errorHandler";

export const queryClient = new QueryClient({
    queryCache: new QueryCache({
        onError: (error) => {
            console.error("Query Error:", error);
            showGlobalError(getErrorMessage(error));
        },
    }),

    mutationCache: new MutationCache({
        onError: (error, _variables, _context, mutation) => {
            console.error("Mutation Error:", error);

            if (mutation.meta?.globalError === false) {
                return;
            }

            showGlobalError(getErrorMessage(error));
        },
    }),

    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5,
            retry: 1,
            refetchOnWindowFocus: false,
        },
    },
});
