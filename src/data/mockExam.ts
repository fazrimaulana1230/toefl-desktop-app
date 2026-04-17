import type { ExamPackage } from './types';
import { getRandomStructureQuestions } from './structureQuestionBank';
import { getRandomReadingContent } from './readingQuestionBank';
import { getRandomListeningQuestions } from './listeningQuestionBank';

export const MOCK_EXAM: ExamPackage = {
    id: 'toefl-sim-001',
    title: 'TOEFL Simulation Test 1',
    sections: {
        listening: {
            id: 'listening',
            title: 'Section 1: Listening Comprehension',
            durationMinutes: 40,
            instruction: 'In this section, you will hear short conversations and longer talks. After each, you will be asked questions. Choose the best answer.',
            audioFile: './assets/audio/listening_conversation_1.mp3', // First audio file
            questions: getRandomListeningQuestions() // Random selection: 30 Part A + 20 Part B (5 conversations)
        },
        structure: {
            id: 'structure',
            title: 'Section 2: Structure & Written Expression',
            durationMinutes: 25,
            instruction: 'This section is designed to measure your ability to recognize language that is appropriate for standard written English.',
            questions: getRandomStructureQuestions() // Random selection from 80 question pool
        },
        reading: (() => {
            const { passages, questions } = getRandomReadingContent();
            return {
                id: 'reading',
                title: 'Section 3: Reading Comprehension',
                durationMinutes: 55,
                instruction: 'Answer all questions about the information in the reading passages.',
                passages,
                questions
            };
        })()
    }
};
