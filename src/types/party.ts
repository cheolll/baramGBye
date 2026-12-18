
export interface PartyMember {
  characterId: string;
  characterName: string;
  serverName: string;
  totalCombatPower: number;
  damageResistancePenetration: number;
  damageResistance: number;
  playerDamagePercent: number;
  playerDefensePercent: number;
}

export interface Party {
  partyId: string;
  partyName: string;
  leaderCharacterId: string;
  leaderCharacterName: string;
  memberCount: number;
  totalCombatPower: number;
  members: PartyMember[];
}

export interface GetPartiesData {
  parties: Party[];
}

export interface CreatePartyRequest {
  partyName: string;
  leaderCharacterId: string;
}

export interface CreatePartyData {
  partyId: string;
}

export interface JoinPartyRequest {
  characterId: string;
  partyId: string;
}

export interface JoinPartyData {
  partyId: string;
}


export interface RankingParty extends Party {
  rank: number;
}