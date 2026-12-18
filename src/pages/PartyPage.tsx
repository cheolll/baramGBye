
import { useState } from "react";

import { useGetCharacters } from "../hooks/queries/character.queries";
import {
    useCreateParty,
    useGetParties,
    useJoinParty,
} from "../hooks/queries/party.queries";

import "./PartyPage.css";

const PartyPage = () => {
    const { data, isLoading, isError } = useGetCharacters();
    const {
        data: partyData,
        isLoading: isPartyLoading,
        isError: isPartyError,
    } = useGetParties();

    const {
        mutate: createParty,
        isPending: isCreatingParty,
        error: createPartyError,
    } = useCreateParty();

    const {
        mutate: joinParty,
        isPending: isJoiningParty,
        error: joinPartyError,
    } = useJoinParty();

    const [partyName, setPartyName] = useState("");
    const [leaderCharacterId, setLeaderCharacterId] = useState("");
    const [expandedPartyId, setExpandedPartyId] = useState<string | null>(null);

    const [selectedCharacterId, setSelectedCharacterId] = useState("");
    const [selectedPartyId, setSelectedPartyId] = useState("");

    const [createValidationError, setCreateValidationError] = useState("");
    const [joinValidationError, setJoinValidationError] = useState("");

    const characters = data?.data?.characters ?? [];
    const parties = partyData?.parties ?? [];

    const handleCreateParty = () => {
        setCreateValidationError("");

        if (!partyName.trim()) {
            setCreateValidationError("파티 이름을 입력해주세요.");
            return;
        }

        if (!leaderCharacterId) {
            setCreateValidationError("파티장 캐릭터를 선택해주세요.");
            return;
        }

        createParty(
            {
                partyName: partyName.trim(),
                leaderCharacterId,
            },
            {
                onSuccess: () => {
                    setPartyName("");
                    setLeaderCharacterId("");
                },
            }
        );
    };

    const handleJoinParty = () => {
        setJoinValidationError("");

        if (!selectedCharacterId) {
            setJoinValidationError("파티에 가입할 캐릭터를 선택해주세요.");
            return;
        }

        if (!selectedPartyId) {
            setJoinValidationError("이동할 파티를 선택해주세요.");
            return;
        }

        const targetParty = parties.find(
            (party) => party.partyId === selectedPartyId
        );

        if (!targetParty) {
            setJoinValidationError("선택한 파티를 찾을 수 없습니다.");
            return;
        }

        if (targetParty.memberCount >= 4) {
            setJoinValidationError("해당 파티는 인원이 가득 찼습니다.");
            return;
        }

        joinParty({
            characterId: selectedCharacterId,
            partyId: selectedPartyId,
        }, {
            onSuccess: () => {
                setSelectedPartyId("");
            }
        });
    };

    if (isLoading || isError || !data ||
        isPartyLoading || isPartyError || !partyData) {
        return null;
    }

    return (
        <div className="party-page">
            <div className="party-page-header">
                <div>
                    <h1>파티 관리</h1>
                    <p>파티를 생성하고 다른 문파원들과 함께 파티를 구성해 보세요.</p>
                </div>
            </div>

            <div className="party-management-grid">
                <section className="party-create-form">
                    <h2>파티 생성</h2>

                    <div className="party-form-field">
                        <label htmlFor="partyName">파티 이름</label>
                        <input
                            id="partyName"
                            type="text"
                            placeholder="예: 바람팟"
                            value={partyName}
                            onChange={(e) => setPartyName(e.target.value)}
                            maxLength={30}
                        />
                    </div>

                    <div className="party-form-field">
                        <label htmlFor="leaderCharacter">파티장 캐릭터</label>

                        <select
                            id="leaderCharacter"
                            value={leaderCharacterId}
                            onChange={(e) => setLeaderCharacterId(e.target.value)}
                        >
                            <option value="">캐릭터를 선택해주세요.</option>

                            {characters.map((character) => (
                                <option
                                    key={character.characterId}
                                    value={character.characterId}
                                >
                                    {character.characterName} (
                                    {character.totalCombatPower.toLocaleString()})
                                </option>
                            ))}
                        </select>
                    </div>

                    {(createValidationError || createPartyError) && (
                        <p className="party-error">
                            {createValidationError || createPartyError?.message}
                        </p>
                    )}

                    <button
                        className="party-create-button"
                        onClick={handleCreateParty}
                        disabled={isCreatingParty || characters.length === 0}
                    >
                        {isCreatingParty ? "생성 중..." : "파티 생성"}
                    </button>
                </section>

                <section className="party-join-form">
                    <h2>파티 가입 및 이동</h2>

                    <div className="party-form-field">
                        <label htmlFor="joinCharacter">가입할 캐릭터</label>

                        <select
                            id="joinCharacter"
                            value={selectedCharacterId}
                            onChange={(e) => setSelectedCharacterId(e.target.value)}
                        >
                            <option value="">캐릭터를 선택해주세요.</option>

                            {characters.map((character) => (
                                <option
                                    key={character.characterId}
                                    value={character.characterId}
                                >
                                    {character.characterName}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="party-form-field">
                        <label htmlFor="targetParty">이동할 파티</label>

                        <select
                            id="targetParty"
                            value={selectedPartyId}
                            onChange={(e) => setSelectedPartyId(e.target.value)}
                        >
                            <option value="">파티를 선택해주세요.</option>

                            {parties.map((party) => (
                                <option
                                    key={party.partyId}
                                    value={party.partyId}
                                    disabled={party.memberCount >= 4}
                                >
                                    {party.partyName} ({party.memberCount}/4명)
                                    {party.memberCount >= 4 ? " - 인원 초과" : ""}
                                </option>
                            ))}
                        </select>
                    </div>

                    {(joinValidationError || joinPartyError) && (
                        <p className="party-error">
                            {joinValidationError || joinPartyError?.message}
                        </p>
                    )}

                    <button
                        className="party-join-button"
                        onClick={handleJoinParty}
                        disabled={
                            isJoiningParty ||
                            characters.length === 0 ||
                            parties.length === 0
                        }
                    >
                        {isJoiningParty ? "이동 중..." : "가입 / 파티 이동"}
                    </button>
                </section>
            </div>

            <section className="party-list-section">
                <h2>전체 파티 목록</h2>

                {parties.length === 0 ? (
                    <p className="party-empty">아직 생성된 파티가 없습니다.</p>
                ) : (
                    <div className="party-list">
                        {parties.map((party) => {
                            const isExpanded = expandedPartyId === party.partyId;

                            return (
                                <div className="party-list-item" key={party.partyId}>
                                    <div className="party-list-main">
                                        <div className="party-list-name">
                                            <strong>{party.partyName}</strong>
                                            <span>파티장: {party.leaderCharacterName}</span>
                                        </div>

                                        <div className="party-list-info">
                                            <span>{party.memberCount}/4명</span>
                                            <strong>
                                                {party.totalCombatPower.toLocaleString()}
                                            </strong>
                                        </div>

                                        <button
                                            className="party-expand-button"
                                            onClick={() =>
                                                setExpandedPartyId(
                                                    isExpanded ? null : party.partyId
                                                )
                                            }
                                        >
                                            {isExpanded ? "접기 ▲" : "파티원 보기 ▼"}
                                        </button>
                                    </div>

                                    {isExpanded && (
                                        <div className="party-members">
                                            <h3>소속 캐릭터</h3>

                                            {party.members.length === 0 ? (
                                                <p className="party-empty">
                                                    소속된 캐릭터가 없습니다.
                                                </p>
                                            ) : (
                                                <div className="party-member-list">
                                                    {party.members.map((member) => (
                                                        <div
                                                            className="party-member-item"
                                                            key={member.characterId}
                                                        >
                                                            <div>
                                                                <strong>{member.characterName}</strong>
                                                                <span>{member.serverName}</span>

                                                                {member.characterId === party.leaderCharacterId && (
                                                                    <span className="party-leader-label">
                                                                        파티장
                                                                    </span>
                                                                )}
                                                            </div>

                                                            <strong>
                                                                {member.totalCombatPower.toLocaleString()}
                                                            </strong>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
};

export default PartyPage;
