


import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useGetCharacters, useUpdateCharacter } from "../hooks/queries/character.queries";
import StatInput from "../components/common/StatInput";

import type { CreateCharacterRequest } from "../types/character";

import "./CharacterEditPage.css";
import { characterStatFields, serverOptions } from "../constants/fields";

const initialForm: CreateCharacterRequest = {
    characterName: "",
    serverName: "",
    totalCombatPower: 0,
    damageResistancePenetration: 0,
    damageResistance: 0,
    playerDamagePercent: 0,
    playerDefensePercent: 0,
};

const CharacterEditPage = () => {
    const { characterId } = useParams<{ characterId: string }>();
    const navigate = useNavigate();

    const { data, isLoading, isError } = useGetCharacters();
    const { mutateAsync, isPending } = useUpdateCharacter();

    const [form, setForm] = useState<CreateCharacterRequest>(initialForm);
    const [errorMessage, setErrorMessage] = useState("");

    const character = data?.data?.characters.find(
        (item) => item.characterId === characterId
    );

    // 캐릭터 정보를 불러오면 입력 폼에 반영
    useEffect(() => {
        if (!character) return;

        setForm({
            characterName: character.characterName,
            serverName: character.serverName,
            totalCombatPower: character.totalCombatPower,
            damageResistancePenetration: character.damageResistancePenetration,
            damageResistance: character.damageResistance,
            playerDamagePercent: character.playerDamagePercent,
            playerDefensePercent: character.playerDefensePercent,
        });
    }, [character]);

    const totalCombatPower =
        form.damageResistancePenetration +
        form.damageResistance +
        form.playerDamagePercent * 10 +
        form.playerDefensePercent * 10;

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrorMessage("");

        if (!characterId) {
            setErrorMessage("잘못된 캐릭터 정보입니다.");
            return;
        }

        try {
            const result = await mutateAsync({
                characterId,
                character: {
                    ...form,
                    totalCombatPower,
                },
            });

            if (!result.success) {
                setErrorMessage(result.message || "캐릭터 수정에 실패했습니다.");
                return;
            }

            navigate("/characters");
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "캐릭터 수정 중 오류가 발생했습니다."
            );
        }
    };

    if (isError || !character) {
        return (
            <div className="character-edit-page">
                <h1>캐릭터를 찾을 수 없습니다.</h1>
                <button onClick={() => navigate("/characters")}>
                    캐릭터 목록으로
                </button>
            </div>
        );
    }

    return (
        <div className="character-edit-page">
            <div className="edit-page-header">
                <h1>캐릭터 수정</h1>
                <p>등록된 캐릭터의 정보를 수정할 수 있습니다.</p>
            </div>

            <form className="character-edit-form" onSubmit={handleSubmit}>
                <div className="form-section">
                    <h2>기본 정보</h2>

                    <div className="form-grid">
                        <div className="form-field">
                            <label htmlFor="characterName">캐릭터명</label>
                            <input
                                id="characterName"
                                type="text"
                                value={form.characterName}
                                onChange={(e) =>
                                    setForm({ ...form, characterName: e.target.value })
                                }
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label htmlFor="serverName">서버명</label>
                            <select
                                id="serverName"
                                value={form.serverName}
                                onChange={(e) =>
                                    setForm({ ...form, serverName: e.target.value })
                                }
                                required
                            >
                                <option value="">서버를 선택하세요.</option>
                                {serverOptions.map((server) => (
                                    <option key={server} value={server}>
                                        {server}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                <div className="form-section">
                    <h2>전투 스펙</h2>

                    <div className="form-grid">
                        {characterStatFields.map((field) => (
                            <StatInput
                                key={field.name}
                                id={field.name}
                                label={field.label}
                                value={form[field.name]}
                                onChange={(value) =>
                                    setForm({
                                        ...form,
                                        [field.name]: value,
                                    })
                                }
                            />
                        ))}
                    </div>

                    <div className="total-combat-power">
                        <span>타채합산</span>
                        <strong>{totalCombatPower.toLocaleString()}</strong>
                    </div>
                </div>

                {errorMessage && (
                    <p className="form-error">{errorMessage}</p>
                )}

                <div className="form-actions">
                    <button
                        type="button"
                        className="cancel-button"
                        onClick={() => navigate("/characters")}
                        disabled={isPending}
                    >
                        취소
                    </button>

                    <button
                        type="submit"
                        className="submit-button"
                        disabled={isPending}
                    >
                        {isPending ? "저장 중..." : "수정 완료"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CharacterEditPage;
