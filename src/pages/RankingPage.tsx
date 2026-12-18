
import { useGetRanking } from "../hooks/queries/character.queries";
import { getResistanceTotal } from "../utils/character";
import Table from "../components/common/Table";

import "./RankingPage.css";

const RankingPage = () => {
    const { data, isLoading, isError } = useGetRanking();

    const characters = data?.characters ?? [];

    const header = [
        "순위",
        "캐릭터명",
        "서버",
        "피저관",
        "피저",
        "타채",
        "대피퍼",
        "대방퍼",
        "환산타채",
    ];

    const content = characters.map((character) => [
        <span
            key={`rank-${character.characterId}`}
            className={`ranking-number ${
                character.rank <= 3
                    ? `ranking-top-${character.rank}`
                    : ""
            }`}
        >
            {character.rank}위
        </span>,
        <span
            key={`name-${character.characterId}`}
            className="ranking-character-name"
        >
            {character.characterName}
        </span>,
        character.serverName,
        character.damageResistancePenetration.toLocaleString(),
        character.damageResistance.toLocaleString(),
        <span
            key={`tachae-${character.characterId}`}
            className="highlight-stat"
        >
            {getResistanceTotal(
                character.damageResistancePenetration,
                character.damageResistance
            ).toLocaleString()}
        </span>,
        `${character.playerDamagePercent}%`,
        `${character.playerDefensePercent}%`,
        <span
            key={`power-${character.characterId}`}
            className="highlight-stat"
        >
            {character.totalCombatPower.toLocaleString()}
        </span>,
    ]);

    if (isLoading || isError || !data) {
        return null;
    }

    return (
        <div className="ranking-page">
            <div className="ranking-header">
                <div>
                    <h1>개인 전투력 랭킹</h1>
                    <p>등록된 전체 캐릭터의 전투력 순위입니다.</p>
                </div>
            </div>

            <div className="ranking-summary">
                <div className="ranking-summary-card">
                    <span>전체 캐릭터</span>
                    <strong>{characters.length}개</strong>
                </div>
            </div>

            <Table
                header={header}
                content={content}
            />
        </div>
    );
};

export default RankingPage;
