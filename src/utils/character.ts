

export const getResistanceTotal = (
    damageResistancePenetration: number,
    damageResistance: number,
): number => {
    return damageResistancePenetration + damageResistance;
}