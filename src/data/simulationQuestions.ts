import type { ListeningQuestion, StructureQuestion, ReadingPassage, ReadingQuestion } from './types';

// ============================================================================
// SIMULATION LISTENING QUESTIONS
// Reserved Conversations: 7, 8, 9 (Excluded from Main Exam)
// ============================================================================

export const SIMULATION_LISTENING_QUESTIONS: ListeningQuestion[] = [
    // ========================================================================
    // PART A: 7 SHORT CONVERSATIONS
    // Files: ai_short_1.mp3 to ai_short_7.mp3
    // ========================================================================
    {
        id: 'SIM_L1',
        audioStartTime: 0,
        audioDuration: 10,
        audioFile: './assets/audio/ai_short_1.mp3',
        text: 'What does the woman suggest the man do?',
        options: [
            'Drink the coffee black',
            'Add more sugar to his coffee',
            'Get a new cup of coffee',
            'Stop drinking coffee'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'SIM_L2',
        audioStartTime: 0,
        audioDuration: 10,
        audioFile: './assets/audio/ai_short_2.mp3',
        text: 'Where does the man say the cafeteria is?',
        options: [
            'Near the elevator',
            'On the second floor',
            'Straight down the hall and to the left',
            'Next to the science building'
        ],
        correctAnswer: 'C',
    },
    {
        id: 'SIM_L3',
        audioStartTime: 0,
        audioDuration: 10,
        audioFile: './assets/audio/ai_short_3.mp3',
        text: 'What does the woman imply?',
        options: [
            'The bus is always late',
            'The man should leave earlier',
            'She will drive him next time',
            'He should buy a watch'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'SIM_L4',
        audioStartTime: 0,
        audioDuration: 10,
        audioFile: './assets/audio/ai_short_4.mp3',
        text: 'What is the man\'s problem?',
        options: [
            'He lost his bag',
            'He doesn\'t have an extra pen',
            'He doesn\'t want to lend his pen',
            'His pen is broken'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'SIM_L5',
        audioStartTime: 0,
        audioDuration: 10,
        audioFile: './assets/audio/ai_short_5.mp3',
        text: 'What can be inferred about the weather?',
        options: [
            'It is already raining',
            'It is sunny',
            'It is likely to rain',
            'It is snowing'
        ],
        correctAnswer: 'C',
    },
    {
        id: 'SIM_L6',
        audioStartTime: 0,
        audioDuration: 10,
        audioFile: './assets/audio/ai_short_6.mp3',
        text: 'When will they meet for lunch?',
        options: [
            'At noon',
            'At 12:30',
            'At 1:00',
            'Tomorrow'
        ],
        correctAnswer: 'C',
    },
    {
        id: 'SIM_L7',
        audioStartTime: 0,
        audioDuration: 10,
        audioFile: './assets/audio/ai_short_7.mp3',
        text: 'What happened to the woman during the exam?',
        options: [
            'She failed it',
            'She found it easy',
            'She ran out of time',
            'She forgot her pen'
        ],
        correctAnswer: 'C',
    },

    // ========================================================================
    // PART B: LONG CONVERSATION (3 Questions)
    // File: listening_conversation_1.mp3 (Library)
    // ========================================================================
    {
        id: 'SIM_L8',
        audioStartTime: 0,
        audioDuration: 30,
        audioFile: './assets/audio/listening_conversation_1.mp3',
        text: 'Where does this conversation take place?',
        options: [
            'At a bookstore',
            'In a library',
            'In a classroom',
            'At a cafeteria'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'SIM_L9',
        audioStartTime: 0,
        audioDuration: 30,
        audioFile: './assets/audio/listening_conversation_1.mp3',
        text: 'What topic is the student looking for?',
        options: [
            'History',
            'Biology',
            'Environmental Science',
            'Chemistry'
        ],
        correctAnswer: 'C',
    },
    {
        id: 'SIM_L10',
        audioStartTime: 0,
        audioDuration: 30,
        audioFile: './assets/audio/listening_conversation_1.mp3',
        text: 'How long can the books be borrowed?',
        options: [
            'One week',
            'Two weeks',
            'Three weeks',
            'One month'
        ],
        correctAnswer: 'B',
    }
];

// ============================================================================
// SIMULATION STRUCTURE QUESTIONS (Unique Set)
// ============================================================================

export const SIMULATION_STRUCTURE_QUESTIONS: StructureQuestion[] = [
    {
        id: 'SIM_S1',
        type: 'completion',
        text: 'Not only ______ the promotion, but he also received a significant raise.',
        options: ['did he get', 'he got', 'got he', 'he did get'],
        correctAnswer: 'A'
    },
    {
        id: 'SIM_S2',
        type: 'completion',
        text: 'The professor suggested that the student ______ the research paper before Friday.',
        options: ['finishes', 'finish', 'finished', 'will finish'],
        correctAnswer: 'B'
    },
    {
        id: 'SIM_S3',
        type: 'completion',
        text: '_______ interesting, the book was also quite informative about the region\'s history.',
        options: ['Beside', 'Besides being', 'Beside being', 'Besides'],
        correctAnswer: 'B'
    },
    {
        id: 'SIM_S4',
        type: 'completion',
        text: 'The more she practiced, _______ she became at playing the piano.',
        options: ['better', 'the better', 'the most good', 'good'],
        correctAnswer: 'B'
    },
    {
        id: 'SIM_S5',
        type: 'completion',
        text: 'By the time the guests arrive, we ______ preparing the dinner.',
        options: ['will finish', 'have finished', 'will have finished', 'finished'],
        correctAnswer: 'C'
    },
    {
        id: 'SIM_S6',
        type: 'error_recognition',
        text: 'The [results] of the study [was] inconclusive, [so] further research [is] needed.',
        options: ['results', 'was', 'so', 'is'],
        correctAnswer: 'B' // was -> were (results is plural)
    },
    {
        id: 'SIM_S7',
        type: 'error_recognition',
        text: '[Unless] you [don\'t] study regularly, you [will not] be able to [pass] the exam.',
        options: ['Unless', 'don\'t', 'will not', 'pass'],
        correctAnswer: 'B' // double negative (Unless you study...)
    },
    {
        id: 'SIM_S8',
        type: 'error_recognition',
        text: 'The [view] from the top of the mountain was [much] more [beautiful] than [I].',
        options: ['view', 'much', 'beautiful', 'I'],
        correctAnswer: 'D' // I -> mine / I had expected
    },
    {
        id: 'SIM_S9',
        type: 'error_recognition',
        text: 'Each of the [students] [are] required to [submit] their thesis [by] the end of the semester.',
        options: ['students', 'are', 'submit', 'by'],
        correctAnswer: 'B' // are -> is (Each is singular)
    },
    {
        id: 'SIM_S10',
        type: 'error_recognition',
        text: 'The manager [refused] [revealing] the [details] of the [contract].',
        options: ['refused', 'revealing', 'details', 'contract'],
        correctAnswer: 'B' // revealing -> to reveal (refuse + infinitive)
    }
];

// ============================================================================
// SIMULATION READING QUESTIONS (Unique Passage & Questions)
// ============================================================================

export const SIMULATION_READING_PASSAGE: ReadingPassage = {
    id: 'SIM_P1',
    title: 'The Honeybee Colony',
    content: [
        'Honeybees are social insects that live in highly organized colonies. A single hive may contain up to 60,000 bees, all working together for the survival of the group. The colony consists of three types of bees: the queen, the workers, and the drones. Each type has a specific role that is vital to the colony\'s function.',
        'The queen is the most important member of the hive. She is the only fertile female and is responsible for laying eggs. A queen can lay up to 2,000 eggs per day during the spring and summer. She communicates with the other bees through chemical signals called pheromones, which regulate the behavior of the workers. Surprisingly, if a queen dies or becomes unproductive, the workers can raise a new queen by feeding a chosen larva a special diet of royal jelly.',
        'Worker bees are sterile females and make up the vast majority of the colony. Their duties change as they age. Young workers clean the hive and feed the larvae. As they mature, they produce wax to build the honeycomb, guard the entrance, and eventually leave the hive to forage for nectar and pollen. This division of labor ensures that all necessary tasks are completed efficiently.',
        'The drones are the male bees. Their sole purpose is to mate with a new queen from another colony. They do not have stingers and do not gather food. In fact, they are entirely dependent on the workers for food. Once the mating season is over and winter approaches, the drones are often expelled from the hive by the workers to conserve resources, as they contribute nothing to the hive\'s winter survival.'
    ]
};

export const SIMULATION_READING_QUESTIONS: ReadingQuestion[] = [
    {
        id: 'SIM_R1',
        passageId: 'SIM_P1',
        text: 'What is the main topic of the passage?',
        options: [
            'The life cycle of the queen bee',
            'The production of honey',
            'The social structure of a honeybee colony',
            'The mating habits of drones'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'SIM_R2',
        passageId: 'SIM_P1',
        text: 'According to paragraph 1, how many bees can live in a single hive?',
        options: [
            'Up to 2,000',
            'Up to 60,000',
            'Exactly three types',
            'Millions'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'SIM_R3',
        passageId: 'SIM_P1',
        text: 'The word "vital" in paragraph 1 is closest in meaning to:',
        options: [
            'dangerous',
            'optional',
            'essential',
            'unknown'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'SIM_R4',
        passageId: 'SIM_P1',
        text: 'What is the primary role of the queen bee?',
        options: [
            'To gather nectar',
            'To build the honeycomb',
            'To defend the hive',
            'To lay eggs'
        ],
        correctAnswer: 'D'
    },
    {
        id: 'SIM_R5',
        passageId: 'SIM_P1',
        text: 'How do workers raise a new queen?',
        options: [
            'By choosing the largest worker',
            'By feeding a larva royal jelly',
            'By finding a queen from another hive',
            'By waiting for eggs to hatch'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'SIM_R6',
        passageId: 'SIM_P1',
        text: 'The word "forage" in paragraph 3 is closest in meaning to:',
        options: [
            'search for food',
            'build homes',
            'sleep',
            'fight'
        ],
        correctAnswer: 'A'
    },
    {
        id: 'SIM_R7',
        passageId: 'SIM_P1',
        text: 'Which of the following is NOT a duty of a worker bee?',
        options: [
            'Cleaning the hive',
            'Producing wax',
            'Mating with the queen',
            'Guarding the entrance'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'SIM_R8',
        passageId: 'SIM_P1',
        text: 'What happens to drones when winter approaches?',
        options: [
            'They become the new leaders',
            'They hibernate inside the hive',
            'They gather extra food',
            'They are forced out of the hive'
        ],
        correctAnswer: 'D'
    },
    {
        id: 'SIM_R9',
        passageId: 'SIM_P1',
        text: 'Why are drones expelled from the hive?',
        options: [
            'To save food for the winter',
            'Because they are dangerous',
            'To make room for more workers',
            'Because they sting the queen'
        ],
        correctAnswer: 'A'
    },
    {
        id: 'SIM_R10',
        passageId: 'SIM_P1',
        text: 'The phrase "sole purpose" in paragraph 4 refers to the drone\'s:',
        options: [
            'only responsibility',
            'favorite activity',
            'daily routine',
            'hidden talent'
        ],
        correctAnswer: 'A'
    }
];
