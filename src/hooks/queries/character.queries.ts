
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
    createCharacter,
    getCharacters,
    getRanking,
    updateCharacter,
} from "../../api/character.api";

import { queryKeys } from "../../constants/queryKeys";
import { useAuth } from "../../contexts/AuthContext";

import type {
    CreateCharacterRequest,
    UpdateCharacterRequest,
} from "../../types/character";

export const useGetCharacters = () => {
    const { userId } = useAuth();

    return useQuery({
        queryKey: queryKeys.characters.list(userId ?? ""),
        queryFn: () => getCharacters(userId!),
        enabled: !!userId,
        meta: {
            globalLoading: true,
        },
    });
};

export const useCreateCharacter = () => {
    const queryClient = useQueryClient();
    const { userId } = useAuth();

    return useMutation({
        mutationFn: async (character: CreateCharacterRequest) => {
            if (!userId) {
                throw new Error("로그인이 필요합니다.");
            }

            return createCharacter(userId, character);
        },

        onSuccess: async () => {
            if (!userId) return;

            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: queryKeys.characters.list(userId),
                }),
                queryClient.invalidateQueries({
                    queryKey: queryKeys.ranking.all,
                }),
                queryClient.invalidateQueries({
                    queryKey: queryKeys.parties.all,
                }),
            ]);
        },
    });
};

export const useUpdateCharacter = () => {
    const queryClient = useQueryClient();
    const { userId } = useAuth();

    return useMutation({
        mutationFn: async (request: UpdateCharacterRequest) => {
            if (!userId) {
                throw new Error("로그인이 필요합니다.");
            }

            return updateCharacter(userId, request);
        },

        onSuccess: async () => {
            if (!userId) return;

            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: queryKeys.characters.list(userId),
                }),
                queryClient.invalidateQueries({
                    queryKey: queryKeys.ranking.all,
                }),
                queryClient.invalidateQueries({
                    queryKey: queryKeys.parties.all,
                }),
            ]);
        },
    });
};

export const useGetRanking = () => {
    return useQuery({
        queryKey: queryKeys.ranking.all,

        queryFn: async () => {
            const result = await getRanking();
            return result.data;
        },

        meta: {
            globalLoading: true,
        },
    });
};
