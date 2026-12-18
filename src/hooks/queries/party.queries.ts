
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "../../constants/queryKeys";
import {
    createParty,
    getParties,
    joinParty,
} from "../../api/party.api";

import { useAuth } from "../../contexts/AuthContext";

import type {
    CreatePartyRequest,
    JoinPartyRequest,
} from "../../types/party";

export const useGetParties = () => {
    return useQuery({
        queryKey: queryKeys.parties.all,
        queryFn: async () => {
            const result = await getParties();
            return result.data;
        },
        meta: {
            globalLoading: true,
        },
    });
};

export const useCreateParty = () => {
    const queryClient = useQueryClient();
    const { userId } = useAuth();

    return useMutation({
        mutationFn: async (request: CreatePartyRequest) => {
            if (!userId) {
                throw new Error("로그인이 필요합니다.");
            }

            const result = await createParty(userId, request);
            return result.data;
        },

        onSuccess: async () => {
            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: queryKeys.parties.all,
                }),

                ...(userId
                    ? [
                        queryClient.invalidateQueries({
                            queryKey: queryKeys.characters.list(userId),
                        }),
                    ]
                    : []),
            ]);
        },
    });
};

export const useJoinParty = () => {
    const { userId } = useAuth();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (request: JoinPartyRequest) => {
            if (!userId) {
                throw new Error("로그인이 필요합니다.");
            }

            const result = await joinParty(userId, request);
            return result.data;
        },

        onSuccess: async () => {
            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: queryKeys.parties.all,
                }),

                ...(userId
                    ? [
                        queryClient.invalidateQueries({
                            queryKey: queryKeys.characters.list(userId),
                        }),
                    ]
                    : []),
            ]);
        },
    });
};
