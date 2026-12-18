

export interface Character {
    characterId: string;
    characterName: string;
    serverName: string;
    totalCombatPower: number;
    damageResistancePenetration: number;
    damageResistance: number;
    playerDamagePercent: number;
    playerDefensePercent: number;
}

export interface GetCharactersData {
    hasCharacters: boolean;
    characters: Character[];
}


export interface CreateCharacterRequest {
    characterName: string;
    serverName: string;
    totalCombatPower: number;
    damageResistancePenetration: number;
    damageResistance: number;
    playerDamagePercent: number;
    playerDefensePercent: number;
}

export interface CreateCharacterData {
    characterId: string
}


export interface UpdateCharacterRequest {
    characterId: string;
    character: CreateCharacterRequest;
}


export interface RankingCharacter extends Character {
    rank: number;
}

export interface GetRankingData {
    characters: RankingCharacter[];
}