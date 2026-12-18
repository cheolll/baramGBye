
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import { useCreateCharacter } from "../hooks/queries/character.queries";
import StatInput from "../components/common/StatInput";

import type { CreateCharacterRequest } from "../types/character";

import "./CharacterCreatePage.css";
import { characterStatFields, serverOptions } from "../constants/fields";
import FormInput from "../components/common/FormInput";

const CharacterCreatePage = () => {
    const navigate = useNavigate();
    const { mutateAsync, isPending } = useCreateCharacter();

    const [form, setForm] = useState<CreateCharacterRequest>({
        characterName: "",
        serverName: "",
        totalCombatPower: 0,
        damageResistancePenetration: 0,
        damageResistance: 0,
        playerDamagePercent: 0,
        playerDefensePercent: 0,
    });

    const totalCombatPower = form.damageResistancePenetration + form.damageResistance + form.playerDamagePercent * 10 + form.playerDefensePercent * 10;



    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrorMessage("");

        // 캐릭터명 공백 검사
        if (!form.characterName.trim()) {
            setErrorMessage("캐릭터명을 입력해 주세요.");
            return;
        }

        // 서버 선택 검사
        if (!form.serverName) {
            setErrorMessage("서버를 선택해 주세요.");
            return;
        }

        // 음수 입력 검사
        const statValues = [
            form.damageResistancePenetration,
            form.damageResistance,
            form.playerDamagePercent,
            form.playerDefensePercent,
        ];

        if (statValues.some((value) =>
            !Number.isSafeInteger(value) || value < 1
        )) {
            setErrorMessage("정확한 값을 입력해 주세요");
            return;
        }

        try {
            await mutateAsync({
                ...form,
                characterName: form.characterName.trim(),
                totalCombatPower,
            });

            navigate("/characters");
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "캐릭터 등록 중 오류가 발생했습니다."
            );
        }
    };

    return (
        <div className="character-create-page">
            <div className="create-page-header">
                <h1>캐릭터 등록</h1>
                <p>문파 랭킹에 등록할 캐릭터 정보를 입력해 주세요.</p>
            </div>

            <form className="character-create-form" onSubmit={handleSubmit} noValidate>
                <div className="form-section">
                    <h2>기본 정보</h2>

                    <div className="form-grid">
                        <FormInput
                            id="characterName"
                            label="캐릭터명"
                            value={form.characterName}
                            placeholder="캐릭터명을 입력하세요."
                            maxLength={20}
                            required
                            onChange={(value) => {
                                setForm({ ...form, characterName: value })
                                setErrorMessage("");
                            }}
                        />

                        <div className="form-field">
                            <label htmlFor="serverName">서버명</label>

                            <select
                                id="serverName"
                                value={form.serverName}
                                onChange={(e) => {
                                    setForm({ ...form, serverName: e.target.value });
                                    setErrorMessage("");
                                }}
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
                                onChange={(value) => {
                                    setForm({
                                        ...form,
                                        [field.name]: value,
                                    });
                                    setErrorMessage("");
                                }}
                            />
                        ))}
                    </div>
                </div>

                <div className="total-combat-power">
                    <span>타채합산</span>
                    <strong>{totalCombatPower.toLocaleString()}</strong>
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
                        {isPending ? "등록 중..." : "캐릭터 등록"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CharacterCreatePage;
