import type { ExamPackage } from './types';
import { SIMULATION_LISTENING_QUESTIONS, SIMULATION_STRUCTURE_QUESTIONS, SIMULATION_READING_PASSAGE, SIMULATION_READING_QUESTIONS } from './simulationQuestions';

/**
 * SIMULATION EXAM - Practice Mode
 * 10 questions per section for quick practice
 * Uses UNIQUE questions separate from the main exam pool.
 */
export const SIMULATION_EXAM: ExamPackage = {
    id: 'toefl-simulation-practice',
    title: 'TOEFL Practice Mode',
    sections: {
        listening: {
            id: 'listening',
            title: 'Section 1: Listening Comprehension',
            durationMinutes: 10,
            instruction: 'In this section, you will hear short conversations. After each, you will be asked questions. Choose the best answer.',
            audioFile: './assets/audio/conversation7.mp3', // Example file, though questions use individual files
            questions: SIMULATION_LISTENING_QUESTIONS
        },
        structure: {
            id: 'structure',
            title: 'Section 2: Structure & Written Expression',
            durationMinutes: 8,
            instruction: 'This section is designed to measure your ability to recognize language that is appropriate for standard written English.',
            questions: SIMULATION_STRUCTURE_QUESTIONS
        },
        reading: {
            id: 'reading',
            title: 'Section 3: Reading Comprehension',
            durationMinutes: 15,
            instruction: 'Answer all questions about the information in the reading passage.',
            passages: [SIMULATION_READING_PASSAGE],
            questions: SIMULATION_READING_QUESTIONS
        }
    }
};
