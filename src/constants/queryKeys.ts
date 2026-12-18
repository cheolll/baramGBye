export const queryKeys = {
    characters: {
        all: ["characters"] as const,
        list: (userId: string) => ["characters", userId] as const
    },
    ranking: {
        all: ["ranking"] as const,
    },
    parties: {
        all: ["parties"] as const,
    }
}