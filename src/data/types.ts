export type SectionType = 'listening' | 'structure' | 'reading';

export interface QuestionBase {
    id: string;
    options: string[]; // [A, B, C, D]
    correctAnswer: string; // "A", "B", "C", or "D"
}

export interface ListeningQuestion extends QuestionBase {
    audioStartTime?: number; // Seconds from start of section audio
    audioDuration?: number; // Duration of this specific question's audio clip if segmented
    text?: string; // Optional question text to display (e.g. for Part B/C)
    audioFile?: string; // Audio file path for this question (added for randomization support)
    originalId?: string; // Original question ID before randomization (for metadata lookup)
}

export interface StructureQuestion extends QuestionBase {
    text: string; // The sentence with a blank or underlined part
    type: 'completion' | 'error_recognition';
}

export interface ReadingQuestion extends QuestionBase {
    text: string; // The question text
    passageId: string; // Links to a specific passage
    lineNumber?: number; // Optional reference to line number
}

export interface ReadingPassage {
    id: string;
    title: string;
    content: string[]; // Array of paragraphs
}

export interface ExamSection {
    id: SectionType;
    title: string;
    durationMinutes: number;
    instruction: string;
}

export interface ListeningSection extends ExamSection {
    audioFile: string;
    questions: ListeningQuestion[];
}

export interface StructureSection extends ExamSection {
    questions: StructureQuestion[];
}

export interface ReadingSection extends ExamSection {
    passages: ReadingPassage[];
    questions: ReadingQuestion[];
}

export interface ExamPackage {
    id: string;
    title: string;
    sections: {
        listening: ListeningSection;
        structure: StructureSection;
        reading: ReadingSection;
    };
}
