

export const characterStatFields  = [
  { name: "damageResistancePenetration", label: "피해저항관통" },
  { name: "damageResistance", label: "피해저항" },
  { name: "playerDamagePercent", label: "대인피해 (%)" },
  { name: "playerDefensePercent", label: "대인방어 (%)" },
] as const;


export const serverOptions = [
  "연",
  "세류",
  "무휼",
  "해명",
] as const;