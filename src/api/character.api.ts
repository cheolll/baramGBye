
import type { ApiResponse } from "../types/api";
import type {
    CreateCharacterData,
    CreateCharacterRequest,
    GetCharactersData,
    GetRankingData,
    UpdateCharacterRequest,
} from "../types/character";

import { gasRequest } from "./client";

export const getCharacters = async (
    userId: string
): Promise<ApiResponse<GetCharactersData>> => {
    return gasRequest<GetCharactersData>("getCharacters", { userId });
};

export const createCharacter = async (
    userId: string,
    character: CreateCharacterRequest
): Promise<ApiResponse<CreateCharacterData>> => {
    return gasRequest<CreateCharacterData>("createCharacter", {
        userId,
        character: JSON.stringify(character),
    });
};

export const updateCharacter = async (
    userId: string,
    request: UpdateCharacterRequest
): Promise<ApiResponse<CreateCharacterData>> => {
    return gasRequest<CreateCharacterData>("updateCharacter", {
        userId,
        characterId: request.characterId,
        character: JSON.stringify(request.character),
    });
};

export const getRanking = async (): Promise<ApiResponse<GetRankingData>> => {
    return gasRequest<GetRankingData>("getRanking", {});
};
