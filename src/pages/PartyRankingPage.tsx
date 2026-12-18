
import { useGetParties } from "../hooks/queries/party.queries";
import type { Party } from "../types/party";
import Table from "../components/common/Table";
import "./PartyRankingPage.css";
import { useState } from "react";
import PartyDetailModal from "../components/modal/PartyDetailModal";

const PartyRankingPage = () => {
    const [selectedParty, setSelectedParty] = useState<Party | null>(null);

    const { data, isLoading, isError } = useGetParties();

    const parties = data?.parties ?? [];

    const header = [
        "순위",
        "파티명",
        "파티장",
        "환산타채",
        "파티원 1",
        "환산타채",
        "파티원 2",
        "환산타채",
        "파티원 3",
        "환산타채",
        "파티총합",
        "상세보기",
    ];

    const content = parties.map((party: Party, index) => {
        const leader = party.members.find(
            (member) => member.characterId === party.leaderCharacterId
        );

        const otherMembers = party.members
            .filter(
                (member) => member.characterId !== party.leaderCharacterId
            )
            .sort(
                (a, b) => b.totalCombatPower - a.totalCombatPower
            );

        const memberCells = [0, 1, 2].flatMap((memberIndex) => {
            const member = otherMembers[memberIndex];

            return [
                member?.characterName ?? "-",
                member ? (
                    <span
                        key={`member-power-${party.partyId}-${memberIndex}`}
                        className="highlight-stat"
                    >
                        {member.totalCombatPower.toLocaleString()}
                    </span>
                ) : "-",
            ];
        });

        return [
            index + 1,
            party.partyName,
            leader?.characterName ?? "-",
            leader ? (
                <span
                    key={`leader-power-${party.partyId}`}
                    className="highlight-stat"
                >
                    {leader.totalCombatPower.toLocaleString()}
                </span>
            ) : "-",
            ...memberCells,
            <span
                key={`total-power-${party.partyId}`}
                className="highlight-stat"
            >
                {party.totalCombatPower.toLocaleString()}
            </span>,
            <button
                key={party.partyId}
                type="button"
                className="party-detail-button"
                onClick={() => setSelectedParty(party)}
            >
                상세보기
            </button>,
        ];
    });

    if (isLoading || isError || !data) {
        return null;
    }

    return (
        <div className="party-ranking-page">
            <div className="party-ranking-header">
                <h1>파티 랭킹</h1>
                <p>파티원 전투력 합산 기준 랭킹입니다.</p>
            </div>

            <Table header={header} content={content} />
            
            {selectedParty && (
                <PartyDetailModal
                    party={selectedParty}
                    onClose={() => setSelectedParty(null)}
                />
            )}
        </div>


    );
};

export default PartyRankingPage;
