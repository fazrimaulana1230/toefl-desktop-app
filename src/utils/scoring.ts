/**
 * Standard TOEFL ITP/PBT Score Conversion
 */

const conversionTables = {
    listening: [
        24, 25, 26, 27, 28, 29, 30, 31, 32, 32, // 0-9
        33, 35, 37, 38, 39, 41, 41, 42, 43, 44, // 10-19
        45, 45, 46, 47, 47, 48, 48, 49, 49, 50, // 20-29
        51, 51, 52, 52, 53, 54, 54, 55, 56, 57, // 30-39
        57, 58, 59, 60, 61, 62, 63, 65, 66, 67, // 40-49
        68 // 50
    ],
    structure: [
        20, 20, 21, 22, 23, 25, 26, 27, 29, 31, // 0-9
        33, 35, 36, 37, 38, 40, 41, 42, 43, 43, // 10-19
        44, 45, 46, 47, 48, 49, 50, 51, 52, 53, // 20-29
        54, 55, 56, 57, 58, 60, 61, 63, 65, 67, // 30-39
        68 // 40
    ],
    reading: [
        21, 22, 23, 23, 24, 25, 26, 27, 28, 28, // 0-9
        29, 30, 31, 32, 34, 35, 36, 37, 38, 39, // 10-19
        40, 41, 42, 43, 43, 44, 45, 46, 46, 47, // 20-29
        48, 48, 49, 50, 51, 52, 52, 53, 54, 54, // 30-39
        55, 56, 57, 58, 59, 60, 61, 63, 65, 66, // 40-49
        67 // 50
    ]
};

export const calculateSectionScore = (
    rawScore: number,
    section: 'listening' | 'structure' | 'reading'
): number => {
    const table = conversionTables[section];
    // Ensure rawScore is within bounds
    const maxScore = table.length - 1;
    const score = Math.max(0, Math.min(rawScore, maxScore));

    return table[score];
};

export const calculateTotalScore = (l: number, s: number, r: number): number => {
    // Standard TOEFL ITP calculation: (L + S + R) * 10 / 3
    return Math.round(((l + s + r) * 10) / 3);
};
