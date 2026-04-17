import { create } from 'zustand';
import type { ExamPackage, SectionType } from '../data/types';
import { MOCK_EXAM } from '../data/mockExam';
import { SIMULATION_EXAM } from '../data/simulationExam';

interface ExamState {
    userName: string;
    userNPM: string;
    examMode: 'exam' | 'simulation'; // Track current mode
    currentSection: SectionType | 'dashboard' | 'result';
    exam: ExamPackage;
    answers: Record<string, string>; // questionId -> answer
    timeRemaining: number; // in seconds
    isExamActive: boolean;
    isTimerPaused: boolean; // Pause timer when camera disconnects
    resultSubmitted: boolean; // Track if result has been submitted to sheets
    completedSections: SectionType[]; // Track which sections are completed
    showTimeUpModal: boolean; // Global state for time up modal

    // Actions
    setUserName: (name: string) => void;
    setUserNPM: (npm: string) => void;
    startExam: () => void;
    startSimulation: () => void;
    startSection: (section: SectionType) => void;
    submitAnswer: (questionId: string, answer: string) => void;
    tickInfo: () => void; // Decrement timer
    pauseTimer: () => void; // Pause timer (camera disconnect)
    resumeTimer: () => void; // Resume timer (camera reconnect)
    forceFinishSection: () => void;
    markSectionComplete: (section: SectionType) => void;
    resetExam: () => void;
    setResultSubmitted: (submitted: boolean) => void;
    dismissTimeUpModal: () => void;
}

export const useExamStore = create<ExamState>()((set, get) => ({
    userName: '',
    userNPM: '',
    examMode: 'exam',
    currentSection: 'dashboard',
    exam: MOCK_EXAM,
    answers: {},
    timeRemaining: 0,
    isExamActive: false,
    isTimerPaused: false,
    resultSubmitted: false,
    completedSections: [],

    setUserName: (name) => {
        set({ userName: name });
    },

    setUserNPM: (npm) => {
        set({ userNPM: npm });
    },

    startExam: () => {
        set({
            examMode: 'exam',
            exam: MOCK_EXAM,
            currentSection: 'listening',
            timeRemaining: MOCK_EXAM.sections.listening.durationMinutes * 60,
            answers: {},
            isExamActive: true,
            completedSections: []
        });
    },

    startSimulation: () => {
        set({
            examMode: 'simulation',
            exam: SIMULATION_EXAM,
            currentSection: 'dashboard',
            timeRemaining: 0,
            answers: {},
            isExamActive: false,
            completedSections: []
        });
    },

    startSection: (section) => {
        // Validation: Can only start if authorized (implied by UI flow)
        const { exam } = get();
        const duration = exam.sections[section].durationMinutes * 60;
        set({
            currentSection: section,
            timeRemaining: duration,
            isExamActive: true
        });
    },

    submitAnswer: (questionId, answer) => {
        set((state) => ({
            answers: { ...state.answers, [questionId]: answer }
        }));
    },

    showTimeUpModal: false,
    dismissTimeUpModal: () => set({ showTimeUpModal: false }),

    tickInfo: () => {
        const { timeRemaining, currentSection, isExamActive, isTimerPaused, forceFinishSection } = get();
        if (!isExamActive || isTimerPaused || currentSection === 'dashboard' || currentSection === 'result') return;

        if (timeRemaining <= 0) {
            set({ showTimeUpModal: true }); // Trigger modal
            forceFinishSection();
        } else {
            set({ timeRemaining: timeRemaining - 1 });
        }
    },

    pauseTimer: () => {
        set({ isTimerPaused: true });
    },

    resumeTimer: () => {
        set({ isTimerPaused: false });
    },

    forceFinishSection: () => {
        const { currentSection, examMode, completedSections } = get();
        if (currentSection === 'dashboard' || currentSection === 'result') return;

        // Mark current section as completed
        let updatedCompletedSections = [...completedSections];
        if (['listening', 'structure', 'reading'].includes(currentSection) && !completedSections.includes(currentSection as any)) {
            updatedCompletedSections.push(currentSection as any);
            get().markSectionComplete(currentSection as any);
        }

        // Logic depending on mode
        if (examMode === 'simulation') {
            // In simulation, we only show result if ALL sections are finished
            const allFinished = ['listening', 'structure', 'reading'].every(s => updatedCompletedSections.includes(s as any));

            if (allFinished) {
                set({
                    currentSection: 'result',
                    isExamActive: false,
                    timeRemaining: 0
                });
            } else {
                set({
                    currentSection: 'dashboard',
                    isExamActive: false,
                    timeRemaining: 0
                });
            }
        } else {
            // Standard Exam Logic
            // For Listening and Structure: return to dashboard for break
            if (currentSection === 'listening' || currentSection === 'structure') {
                set({
                    currentSection: 'dashboard',
                    isExamActive: false,
                    timeRemaining: 0
                });
            } else if (currentSection === 'reading') {
                // Reading is final section: go to results
                set({
                    currentSection: 'result',
                    isExamActive: false,
                    timeRemaining: 0
                });
            }
        }
    },

    markSectionComplete: (section) => {
        set((state) => {
            // Only add if not already in the list
            if (!state.completedSections.includes(section)) {
                return {
                    completedSections: [...state.completedSections, section]
                };
            }
            return state;
        });
    },

    resetExam: () => {
        set({
            examMode: 'exam',
            exam: MOCK_EXAM,
            currentSection: 'dashboard',
            answers: {},
            timeRemaining: 0,
            isExamActive: false,
            resultSubmitted: false, // Reset submission flag
            completedSections: [], // Reset completed sections
            userName: '',
            userNPM: '',
            showTimeUpModal: false, // Reset modal
        });
    },

    setResultSubmitted: (submitted) => {
        set({ resultSubmitted: submitted });
    },
}));
