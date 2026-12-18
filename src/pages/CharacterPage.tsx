
import { useNavigate } from "react-router-dom";

import { useGetCharacters } from "../hooks/queries/character.queries";
import { getResistanceTotal } from "../utils/character";
import Table from "../components/common/Table";

import "./CharacterPage.css";

const CharacterPage = () => {
    const navigate = useNavigate();

    const { data, isLoading, isError } = useGetCharacters();

    const characters = data?.data?.characters ?? [];

    const header = [
        "캐릭터명",
        "서버",
        "피저관",
        "피저",
        "타채",
        "대피퍼",
        "대방퍼",
        "환산타채",
        "관리",
    ];

    const content = characters.map((character) => [
        <span
            key={`name-${character.characterId}`}
            className="character-name"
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
        <button
            key={`edit-${character.characterId}`}
            className="edit-button"
            onClick={() =>
                navigate(`/characters/${character.characterId}/edit`)
            }
        >
            수정
        </button>,
    ]);

    if (isLoading || isError || !data) {
        return null;
    }

    return (
        <div className="character-page">
            <div className="character-page-header">
                <div>
                    <h1>내 캐릭터</h1>
                    <p>등록한 캐릭터와 전투 스펙을 확인할 수 있습니다.</p>
                </div>

                <button
                    className="character-create-button"
                    onClick={() => navigate("/characters/new")}
                >
                    + 캐릭터 등록
                </button>
            </div>

            <div className="character-summary">
                <div className="summary-card">
                    <span>등록 캐릭터</span>
                    <strong>{characters.length}개</strong>
                </div>
            </div>

            {characters.length === 0 ? (
                <div className="character-empty">
                    <h2>등록된 캐릭터가 없습니다.</h2>
                    <p>캐릭터를 등록하고 스펙을 관리해 보세요.</p>

                    <button
                        className="character-create-button"
                        onClick={() => navigate("/characters/new")}
                    >
                        첫 캐릭터 등록하기
                    </button>
                </div>
            ) : (
                <Table
                    header={header}
                    content={content}
                />
            )}
        </div>
    );
};

export default CharacterPage;
