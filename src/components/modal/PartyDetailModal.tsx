
import type { Party } from "../../types/party";
import { getResistanceTotal } from "../../utils/character";
import "./PartyDetailModal.css";

interface PartyDetailModalProps {
    party: Party;
    onClose: () => void;
}

const PartyDetailModal = ({ party, onClose }: PartyDetailModalProps) => {
    return (
        <div className="party-modal-backdrop" onClick={onClose}>
            <div
                className="party-detail-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="party-detail-title"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="party-modal-header">
                    <div>
                        <h2 id="party-detail-title">{party.partyName}</h2>
                        <p>파티원 상세 스펙</p>
                    </div>

                    <button
                        type="button"
                        className="party-modal-close"
                        onClick={onClose}
                        aria-label="닫기"
                    >
                        ×
                    </button>
                </div>

                <div className="party-total-power">
                    <span>파티총합</span>
                    <strong className="highlight-stat">
                        {party.totalCombatPower.toLocaleString()}
                    </strong>
                </div>

                <div className="party-member-list">
                    {[
                        ...party.members.filter(
                            (member) => member.characterId === party.leaderCharacterId
                        ),
                        ...party.members.filter(
                            (member) => member.characterId !== party.leaderCharacterId
                        ),
                    ].map((member) => {
                        const isLeader =
                            member.characterId === party.leaderCharacterId;

                        const tachae = getResistanceTotal(
                            member.damageResistancePenetration,
                            member.damageResistance
                        );

                        return (
                            <section
                                className="party-member-card"
                                key={member.characterId}
                            >
                                <div className="party-member-header">
                                    <div>
                                        <strong>{member.characterName}</strong>
                                        <span>{member.serverName}</span>
                                    </div>

                                    <span className={isLeader ? "member-role leader" : "member-role"}>
                                        {isLeader ? "파티장" : "파티원"}
                                    </span>
                                </div>

                                <div className="party-member-stats">
                                    <div className="party-stat">
                                        <span>피저관</span>
                                        <strong>
                                            {member.damageResistancePenetration.toLocaleString()}
                                        </strong>
                                    </div>

                                    <div className="party-stat">
                                        <span>피저</span>
                                        <strong>
                                            {member.damageResistance.toLocaleString()}
                                        </strong>
                                    </div>

                                    <div className="party-stat">
                                        <span>타채</span>
                                        <strong className="highlight-stat">
                                            {tachae.toLocaleString()}
                                        </strong>
                                    </div>

                                    <div className="party-stat">
                                        <span>대피퍼</span>
                                        <strong>{member.playerDamagePercent}%</strong>
                                    </div>

                                    <div className="party-stat">
                                        <span>대방퍼</span>
                                        <strong>{member.playerDefensePercent}%</strong>
                                    </div>

                                    <div className="party-stat">
                                        <span>환산타채</span>
                                        <strong className="highlight-stat">
                                            {member.totalCombatPower.toLocaleString()}
                                        </strong>
                                    </div>
                                </div>
                            </section>
                        );
                    })}
                </div>

                <div className="party-modal-footer">
                    <button type="button" onClick={onClose}>
                        닫기
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PartyDetailModal;
