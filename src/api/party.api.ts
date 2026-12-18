
import type { ApiResponse } from "../types/api";
import type {
    CreatePartyData,
    CreatePartyRequest,
    GetPartiesData,
    JoinPartyData,
    JoinPartyRequest,
} from "../types/party";

import { gasRequest } from "./client";

export const getParties = async (): Promise<ApiResponse<GetPartiesData>> => {
    return gasRequest<GetPartiesData>("getParties", {});
};

export const createParty = async (
    userId: string,
    request: CreatePartyRequest
): Promise<ApiResponse<CreatePartyData>> => {
    return gasRequest<CreatePartyData>("createParty", {
        userId,
        partyName: request.partyName,
        leaderCharacterId: request.leaderCharacterId,
    });
};

export const joinParty = async (
    userId: string,
    request: JoinPartyRequest
): Promise<ApiResponse<JoinPartyData>> => {
    return gasRequest<JoinPartyData>("joinParty", {
        userId,
        characterId: request.characterId,
        partyId: request.partyId,
    });
};
