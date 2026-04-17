import type { ListeningQuestion } from './types';

/**
 * LISTENING QUESTION BANK - TEMPLATE & EXAMPLE
 * 
 * Cara menggunakan file ini:
 * 
 * 1. PERSIAPAN AUDIO:
 *    - Siapkan file audio dalam format MP3
 *    - Letakkan audio di folder: /public./assets/audio/
 *    - Contoh: /public./assets/audio/listening_conversation_1.mp3
 * 
 * 2. STRUKTUR SOAL:
 *    - Setiap soal memiliki ID unik (L1, L2, L3, dst)
 *    - audioStartTime: waktu mulai audio untuk soal ini (dalam detik)
 *    - audioDuration: durasi audio untuk soal ini (opsional)
 *    - options: array dengan 4 pilihan jawaban [A, B, C, D]
 *    - correctAnswer: jawaban yang benar ('A', 'B', 'C', atau 'D')
 * 
 * 3. CARA MENAMBAH SOAL BARU:
 *    - Tambahkan objek baru ke array LISTENING_QUESTIONS
 *    - Sesuaikan audioStartTime dengan timing di audio Anda
 *    - Pastikan ID unik dan berurutan (L1, L2, L3, dst)
 * 
 * 4. TIPS:
 *    - Gunakan audioStartTime untuk membagi audio panjang menjadi beberapa soal
 *    - Jika 1 audio file untuk semua soal, set audioStartTime secara berurutan
 *    - Jika 1 audio per soal, gunakan file audio terpisah dan set audioStartTime = 0
 */

// ============================================================================
// EXAMPLE 1: Short Conversation
// Audio file: /public./assets/audio/listening_conversation_1.mp3
// Durasi: ~30 detik
// ============================================================================

export const LISTENING_QUESTIONS: ListeningQuestion[] = [
    {
        id: 'L1',
        // Audio akan diputar dari detik ke-0
        audioStartTime: 0,
        audioDuration: 30, // 30 detik

        // Pilihan jawaban untuk pertanyaan:
        // "Where does this conversation most likely take place?"
        options: [
            'He knew that cherries were pricier than.',
            'He bought cherries and grapes because of not knowing their prices.',
            'He didn\'t know that cherries were pricier than grapes.',
            'He didn\'t buy either grapes or cherries because both were pricy.'
        ],
        correctAnswer: 'C',

        // CATATAN: Pertanyaan tidak disimpan di sini karena akan ditampilkan
        // bersamaan dengan audio. Pertanyaan bisa di-hardcode di komponen
        // atau disimpan terpisah jika diperlukan.
    },

    // ============================================================================
    // EXAMPLE 2: Academic Lecture
    // Audio file: /public./assets/audio/listening_lecture_1.mp3
    // Durasi: ~60 detik
    // ============================================================================
    {
        id: 'L2',
        audioStartTime: 0,
        audioDuration: 60,

        options: [
            'She felt it wasn\'t fair.',
            'She was in rage.',
            'She felt inferior.',
            'She wasn\'t furious.'
        ],
        correctAnswer: 'A',
    },
    {
        id: 'L3',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'He is unhappy at the thought of retiring.',
            'He hates to leave his job soon.',
            'He is retiring too fast.',
            'He is eager to leave his job.'
        ],
        correctAnswer: 'D',
    },
    {
        id: 'L4',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'The rent was given by her for Tom.',
            'She was asked money for paying the rent.',
            'Tom gave her money for the rent.',
            'The money was lent by Tom early this month.'
        ],
        correctAnswer: 'C',
    },
    {
        id: 'L5',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'She shouldn\'t leave her purse here.',
            'She\'s probably in the apartment.',
            'Her purse must not be in the apartment.',
            'She left the apartment without taking her purse'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L6',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'Chuck looked at him in the hospital.',
            'Chuck didn\'t seem to be doing very well.',
            'This visit was better than the last.',
            'Chuck had improved.'
        ],
        correctAnswer: 'D',
    },
    {
        id: 'L7',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'She didn’t think that he’d do the dishes.',
            'The plates did not need to be washed.',
            'She asked him to be ready to go.',
            'The dishes would not be done.'
        ],
        correctAnswer: 'A',
    },
    {
        id: 'L8',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'Professor described the lesson for his class.',
            'There was a long line to register for the required class.',
            'Professor’s requirement for the course is high.',
            'Professor required the class to outline his course.'
        ],
        correctAnswer: 'A',
    },
    {
        id: 'L9',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'She\'s shopping for a carpet.',
            'She needs to help him find something.',
            'She\'s found a new ring.',
            'She\'s thankful she has a rag.'
        ],
        correctAnswer: 'A',
    },
    {
        id: 'L10',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'She ran into another car at the corner.',
            'She ran to her cousin because she’s scared.',
            'She unexpectedly met one of her relatives.',
            'Carl was running from place to place.'
        ],
        correctAnswer: 'C',
    },
    {
        id: 'L11',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'She has to wait for some cash.',
            'The waiter is bringing a glass of water.',
            'The lawn is too dry.',
            'She needs to watch out for a crash.'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L12',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'The sweater’s the wrong size.',
            'The man’s feet aren’t sweating.',
            'The sweater makes the man seem fat.',
            'The sweet girl doesn’t feel right.'
        ],
        correctAnswer: 'A',
    },
    {
        id: 'L13',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'He has been regularly using a computer.',
            'He communicates with a Boston company.',
            'He regularly goes to communities around Boston.',
            'He has been traveling back and forth to Boston.'
        ],
        correctAnswer: 'C',
    },
    {
        id: 'L14',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'He thought the lesson didn’t matter.',
            'He couldn’t learn the lesson.',
            'He learned a massive number of details.',
            'He didn’t like most of the lesson.'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L15',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'Some animals started the first fire.',
            'Animals are killed by forest fires.',
            'In the first frost, animals die.',
            'Frost can kill animals.'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L16',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'Twenty pairs of shoes are on sale.',
            'The shoe salesclerk spent twenty dollars on pears.',
            'The shoes cost twenty dollars.',
            'The shoes could be repaired for twenty dollars.'
        ],
        correctAnswer: 'C',
    },
    {
        id: 'L17',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'Tom tended to dislike biology lab.',
            'Attendance wasn’t necessary at biology lab.',
            'Tom went to biology lab.',
            'There was a tendency to require biology lab.'
        ],
        correctAnswer: 'C',
    },
    {
        id: 'L18',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'The meal will be served at noon.',
            'The males should be driven there by noon.',
            'He’s expecting the ice to melt before noon.',
            'The letters ought to be delivered at 12:00.'
        ],
        correctAnswer: 'D',
    },
    {
        id: 'L19',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'The weather will probably get worse later.',
            'The newspaper headlines described a bad storm.',
            'There was news about a headstrong man.',
            'He had a new bed.'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L20',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'If she could do the grocery shopping',
            'If she prefers cooked vegetables or salad',
            'If she could help prepare the salad',
            'If she minds shopping for vegetables'
        ],
        correctAnswer: 'C',
    },
    // ============================================================================
    // PART B: CONVERSATION (Questions 21-24)
    // Audio: conversation1.mp3
    // ============================================================================
    {
        id: 'L21',
        audioStartTime: 0, // Plays from start
        audioDuration: 180, // Est duration for full convo
        text: 'What are the man and women discussion?',
        options: [
            'Trash orbiting Earth.',
            'Becoming space scientists.',
            'A trip by an astronaut to the Moon.',
            'The overabundance of garbage on Earth.'
        ],
        correctAnswer: 'D',
    },
    {
        id: 'L22',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'Where the woman learn this problem?',
        options: [
            'From a lecture.',
            'On a television program.',
            'In a magazine article.',
            'In a book.'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L23',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'Approximately how much metal is in orbit in space?',
        options: [
            '3,000 tons',
            '3,000 pounds',
            '13,000 pounds',
            '300 tons'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L24',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'What does the woman hope will happen?',
        options: [
            'The problem will take care of itself.',
            'Scientists will find solutions to the problem.',
            'She will be able to travel in space.',
            'The junk will fall to Earth.'
        ],
        correctAnswer: 'B',
    },
    // ============================================================================
    // PART B: CONVERSATION 2 (Questions 25-28)
    // Audio: conversation2.mp3
    // ============================================================================
    {
        id: 'L25',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'What is the woman status at the university?',
        options: [
            'She’s a senior.',
            'She’s a junior.',
            'She’s a transfer student.',
            'She’s a graduate student.'
        ],
        correctAnswer: 'A',
    },
    {
        id: 'L26',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'What does a man want to learn from the woman?',
        options: [
            'How to transfer to a junior college.',
            'How to find his way around campus.',
            'The course requirements for a literature major.',
            'Who won the campus election.'
        ],
        correctAnswer: 'C',
    },
    {
        id: 'L27',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'How many total courses must the student take for a literature major?',
        options: [
            'Three.',
            'Five.',
            'Eight.',
            'Ten.'
        ],
        correctAnswer: 'C',
    },
    {
        id: 'L28',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'The man would probably take his elective courses in which area?',
        options: [
            'American literature.',
            'World literature.',
            'Literary analysis.',
            'Surveying.'
        ],
        correctAnswer: 'A',
    },
    {
        id: 'L29',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'Where do the woman learn about dolphins?',
        options: [
            'In a book.',
            'From a television program.',
            'During a trip that she took.',
            'From a lecture.'
        ],
        correctAnswer: 'D',
    },
    {
        id: 'L30',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'Why do dolphins use clicks?',
        options: [
            'To communicate with other dolphins.',
            'To recognize objects in the water.',
            'To learn human language.',
            'To express fear.'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L31',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'Approximately, how many human commands have some dolphins learned?',
        options: [
            'Five.',
            'Fifteen.',
            'Fifty.',
            'Five hundred.'
        ],
        correctAnswer: 'C',
    },
    {
        id: 'L32',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'What does the man say about dolphins intelligence?',
        options: [
            'It is limited.',
            'It is greater than human intelligence.',
            'It is less than previously thought.',
            'We are beginning to learn how much they have.'
        ],
        correctAnswer: 'D',
    },
    // ============================================================================
    // PART B: CONVERSATION 4 (Questions 33-36)
    // Audio: conversation4.mp3
    // Note: Questions 29-32 are now included above
    // ============================================================================
    {
        id: 'L33',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'Where did this conversation most likely take place?',
        options: [
            'In a clothing store.',
            'In customs.',
            'At a bank.',
            'In a liquor store.'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L34',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'How many countries did the woman visit?',
        options: [
            '1',
            '2',
            '3',
            '4'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L35',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'What does the man ask the woman to do?',
        options: [
            'To make a list of her purchases.',
            'To open her suitcase.',
            'To pay $300 duty.',
            'To show him the bottle of wine.'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L36',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'What did the woman have to declare?',
        options: [
            'Plants.',
            'Wine.',
            'Meat.',
            'Cash.'
        ],
        correctAnswer: 'B',
    },
    // ============================================================================
    // PART B/C: CONVERSATION 5 (Questions 37-40)
    // Audio: conversation5.mp3
    // ============================================================================
    {
        id: 'L37',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'What is the name of Paul Schmidt’s new book?',
        options: [
            'The incredible Adventures of the Martians.',
            'Mission to Mars.',
            'Martian Renaissance.',
            'Captivating Tales of Mars.'
        ],
        correctAnswer: 'C',
    },
    {
        id: 'L38',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'What type of book is it?',
        options: [
            'Science fiction.',
            'Adventure.',
            'Biography.',
            'Documentary.'
        ],
        correctAnswer: 'A',
    },
    {
        id: 'L39',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'How long did the mission to Mars take?',
        options: [
            'One year.',
            'Three years.',
            'Five years.',
            'Seven years.'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L40',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'Which of the following is NOT mentioned?',
        options: [
            'The crew had some incredible adventures on Mars.',
            'The crew met some real Martians.',
            'The Martians captured the crew.',
            'The ship carried an all-male crew.'
        ],
        correctAnswer: 'D',
    },
    // ============================================================================
    // PART A (Continued): QUESTIONS 41-45
    // Audio: Individual files (41.mp3 - 45.mp3)
    // ============================================================================
    {
        id: 'L41',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'The coffee is much better this morning.',
            'He’s feeling bitter this morning.',
            'The coffee isn’t very good.',
            'He cannot taste the butter.'
        ],
        correctAnswer: 'C',
    },
    {
        id: 'L42',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'The two classes meet in an hour and a half.',
            'The class meets three hours per week.',
            'Each half of the class is an hour long.',
            'Two times a week the class meets for an hour'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L43',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'A few minutes ago, the flight departed.',
            'The flight will start in a while.',
            'They are frightened about the departure.',
            'The plane is going to take off soon.'
        ],
        correctAnswer: 'D',
    },
    {
        id: 'L44',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'He hasn’t yet begun his project.',
            'He’s supposed to do his science project next week.',
            'He needs to start working on changing the due date.',
            'He’s been working steadily on his science project.'
        ],
        correctAnswer: 'A',
    },
    {
        id: 'L45',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'At the post office.',
            'In a florist shop.',
            'In a restaurant.',
            'In a hospital delivery room.'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L46',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'The professor drowned the cells in a lab.',
            'The topic was presented in a boring way.',
            'The professor divided the lecture into parts.',
            'The biologist tried to sell the results of the experiment.'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L47',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'She needs to get a driver’s license.',
            'It is impossible to cash a check without two pieces of identification.',
            'The man should check to see if he needs credit.',
            'A credit card can be used to get a driver’s license.'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L48',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'Housing within his budget is hard to locate.',
            'It’s hard to find his house in New York.',
            'He can’t afford to move his house to New York.',
            'Housing in New York is unavailable.'
        ],
        correctAnswer: 'A',
    },
    {
        id: 'L49',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'The boss was working on the reports.',
            'He would have to finish the reports before the end of next month.',
            'He was directed to stay late and finish some work.',
            'He could finish the reports at home.'
        ],
        correctAnswer: 'C',
    },
    {
        id: 'L50',
        audioStartTime: 0,
        audioDuration: 30,
        options: [
            'The boisterous students made the teacher mad.',
            'The teacher angered the students with the exam results.',
            'The students were angry that the teacher was around.',
            'The angered students complained to the teacher.'
        ],
        correctAnswer: 'A',
    },
    // ============================================================================
    // PART B: CONVERSATION 6 (Questions 51-54)
    // Audio: conversation6.mp3
    // Topic: Student visiting professor about math club
    // ============================================================================
    {
        id: 'L51',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'Why does the student go to see the professor?',
        options: [
            'To ask the professor to be the math club adviser',
            'To learn about tutoring opportunities',
            'To ask a question about a math assignment',
            'To find out about joining the math club'
        ],
        correctAnswer: 'D',
    },
    {
        id: 'L52',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'What did the student\'s friends say about the math club?',
        options: [
            'It has been meeting for a long time.',
            'It is an enjoyable activity.',
            'It does not have many members.',
            'It helped them improve their math skills.'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L53',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'What does the student say about the math club meeting times?',
        options: [
            'She cannot attend all the meetings.',
            'She is glad the club meets so often.',
            'She is not sure when the club meets.',
            'She hopes the meeting times can be changed.'
        ],
        correctAnswer: 'A',
    },
    {
        id: 'L54',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'Why did the student become a volunteer tutor?',
        options: [
            'To get some job experience',
            'To find out if she would like to be a teacher',
            'To fill a graduation requirement',
            'To help out at the primary school she attended'
        ],
        correctAnswer: 'C',
    },
    // ============================================================================
    // PART B: CONVERSATION 7 (Questions 55-58)
    // Audio: conversation7.mp3
    // Topic: Professor discussing icebergs and their effects on animals
    // ============================================================================
    {
        id: 'L55',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'What is the professor mainly talking about?',
        options: [
            'How icebergs form',
            'How icebergs affect animals',
            'The difference between an iceberg and a glacier',
            'The migration habits of penguins'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L56',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'What does the professor say about the freshwater in icebergs?',
        options: [
            'It is heavier than seawater.',
            'It is a different color than frozen seawater.',
            'It comes from many sources.',
            'It contains food that fish eat.'
        ],
        correctAnswer: 'D',
    },
    {
        id: 'L57',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'Why are holes in icebergs important?',
        options: [
            'Holes make it easier to study icebergs.',
            'Fish use the holes to hide from predators.',
            'Holes cause icebergs to move very quickly.',
            'Icebergs with holes melt slowly.'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L58',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'What does the professor say about penguins?',
        options: [
            'They sometimes cannot find food because of icebergs.',
            'They sometimes build nests on icebergs.',
            'They drink freshwater from melting icebergs.',
            'They migrate from glaciers by riding on icebergs.'
        ],
        correctAnswer: 'A',
    },
    // ============================================================================
    // PART B: CONVERSATION 8 (Questions 59-62)
    // Audio: conversation8.mp3
    // Topic: Woman getting passport picture taken
    // ============================================================================
    {
        id: 'L59',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'Why does the woman go to see the man?',
        options: [
            'She needs a passport picture',
            'She wants him to retake her passport picture',
            'She needs help with her passport application',
            'She wants to get some film developed'
        ],
        correctAnswer: 'A',
    },
    {
        id: 'L60',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'According to the man, why might a passport agency reject an application?',
        options: [
            'The picture is more than one month old',
            "The person's face can't be clearly seen in the picture",
            "The picture wasn't taken by any official photographer",
            "The person hadn't gotten a haircut"
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L61',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'Why should the woman keep her glasses on for the picture?',
        options: [
            'To look the same as she usually does',
            'To match her student ID card',
            'To match her old passport picture',
            'To make her look more serious'
        ],
        correctAnswer: 'A',
    },
    {
        id: 'L62',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'What does the woman imply about her new passport?',
        options: [
            "It'll replace the one she lost",
            "She'll need extra pages for visas",
            "She thinks it's expensive",
            'She needs it quickly'
        ],
        correctAnswer: 'D',
    },
    // ============================================================================
    // PART B: CONVERSATION 9 (Questions 63-66)
    // Audio: conversation9.mp3
    // Topic: Discussion about hands-on science exhibits in museums
    // ============================================================================
    {
        id: 'L63',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'What are the speakers mainly discussing?',
        options: [
            'Why the science museums are boring',
            'Laboratory analysis of chemicals',
            'The value of hands-on science exhibits',
            'Ways to evaluate various smells'
        ],
        correctAnswer: 'C',
    },
    {
        id: 'L64',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'Why were the speakers unhappy about the required museum visit at first?',
        options: [
            'There was too much to see',
            'They thought it would be dull',
            "They didn't have time to go",
            'They had to write a report about it'
        ],
        correctAnswer: 'B',
    },
    {
        id: 'L65',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'What do the speakers say about hands-on exhibits in museums?',
        options: [
            'They can help people learn science concepts',
            'They can be hard to figure out',
            'They are less interesting than traditional museum displays',
            'They can be used to train chemists'
        ],
        correctAnswer: 'A',
    },
    {
        id: 'L66',
        audioStartTime: 0,
        audioDuration: 180,
        text: 'What do the speakers plan to do in the future?',
        options: [
            'Visit a police lab',
            'Analyze other perfumes',
            'Talk to Dr. Carver about their observations',
            'Return to the museum'
        ],
        correctAnswer: 'D',
    }
];

/**
 * CONTOH STRUKTUR JIKA MENGGUNAKAN 1 FILE AUDIO UNTUK BANYAK SOAL:
 * 
 * Misalnya Anda punya 1 file audio 5 menit dengan 10 soal:
 */

export const LISTENING_QUESTIONS_SINGLE_AUDIO_EXAMPLE: ListeningQuestion[] = [
    {
        id: 'L1',
        audioStartTime: 0,      // Soal 1 mulai dari detik 0
        audioDuration: 30,       // Audio soal 1 berdurasi 30 detik
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        correctAnswer: 'A'
    },
    {
        id: 'L2',
        audioStartTime: 30,     // Soal 2 mulai dari detik 30
        audioDuration: 25,       // Audio soal 2 berdurasi 25 detik
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        correctAnswer: 'B'
    },
    {
        id: 'L3',
        audioStartTime: 55,     // Soal 3 mulai dari detik 55
        audioDuration: 35,       // Audio soal 3 berdurasi 35 detik
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        correctAnswer: 'C'
    }
    // ... dan seterusnya
];

/**
 * METADATA AUDIO (Opsional tapi direkomendasikan)
 * 
 * Simpan informasi tentang file audio Anda untuk memudahkan manajemen
 */

export interface AudioMetadata {
    id: string;
    filePath: string;
    description: string;
    duration: number; // dalam detik
    questionIds: string[]; // ID soal yang menggunakan audio ini
}

export const LISTENING_AUDIO_METADATA: AudioMetadata[] = [
    {
        id: 'AUDIO_1',
        filePath: './assets/audio/1.mp3',
        description: 'User custom audio 1',
        duration: 30,
        questionIds: ['L1']
    },
    {
        id: 'AUDIO_2',
        filePath: './assets/audio/2.mp3',
        description: 'User custom audio 2',
        duration: 60,
        questionIds: ['L2']
    },
    {
        id: 'AUDIO_3',
        filePath: './assets/audio/3.mp3',
        description: 'User custom audio 3',
        duration: 30,
        questionIds: ['L3']
    },
    {
        id: 'AUDIO_4',
        filePath: './assets/audio/4.mp3',
        description: 'User custom audio 4',
        duration: 30,
        questionIds: ['L4']
    },
    {
        id: 'AUDIO_5',
        filePath: './assets/audio/5.mp3',
        description: 'User custom audio 5',
        duration: 30,
        questionIds: ['L5']
    },
    {
        id: 'AUDIO_6',
        filePath: './assets/audio/6.mp3',
        description: 'User custom audio 6',
        duration: 30,
        questionIds: ['L6']
    },
    {
        id: 'AUDIO_7',
        filePath: './assets/audio/7.mp3',
        description: 'User custom audio 7',
        duration: 30,
        questionIds: ['L7']
    },
    {
        id: 'AUDIO_8',
        filePath: './assets/audio/8.mp3',
        description: 'User custom audio 8',
        duration: 30,
        questionIds: ['L8']
    },
    {
        id: 'AUDIO_9',
        filePath: './assets/audio/9.mp3',
        description: 'User custom audio 9',
        duration: 30,
        questionIds: ['L9']
    },
    {
        id: 'AUDIO_10',
        filePath: './assets/audio/10.mp3',
        description: 'User custom audio 10',
        duration: 30,
        questionIds: ['L10']
    },
    {
        id: 'AUDIO_11',
        filePath: './assets/audio/11.mp3',
        description: 'User custom audio 11',
        duration: 30,
        questionIds: ['L11']
    },
    {
        id: 'AUDIO_12',
        filePath: './assets/audio/12.mp3',
        description: 'User custom audio 12',
        duration: 30,
        questionIds: ['L12']
    },
    {
        id: 'AUDIO_13',
        filePath: './assets/audio/13.mp3',
        description: 'User custom audio 13',
        duration: 30,
        questionIds: ['L13']
    },
    {
        id: 'AUDIO_14',
        filePath: './assets/audio/14.mp3',
        description: 'User custom audio 14',
        duration: 30,
        questionIds: ['L14']
    },
    {
        id: 'AUDIO_15',
        filePath: './assets/audio/15.mp3',
        description: 'User custom audio 15',
        duration: 30,
        questionIds: ['L15']
    },
    {
        id: 'AUDIO_16',
        filePath: './assets/audio/16.mp3',
        description: 'User custom audio 16',
        duration: 30,
        questionIds: ['L16']
    },
    {
        id: 'AUDIO_17',
        filePath: './assets/audio/17.mp3',
        description: 'User custom audio 17',
        duration: 30,
        questionIds: ['L17']
    },
    {
        id: 'AUDIO_18',
        filePath: './assets/audio/18.mp3',
        description: 'User custom audio 18',
        duration: 30,
        questionIds: ['L18']
    },
    {
        id: 'AUDIO_19',
        filePath: './assets/audio/19.mp3',
        description: 'User custom audio 19',
        duration: 30,
        questionIds: ['L19']
    },
    {
        id: 'AUDIO_20',
        filePath: './assets/audio/20.mp3',
        description: 'User custom audio 20',
        duration: 30,
        questionIds: ['L20']
    },
    {
        id: 'CONVERSATION_1',
        filePath: './assets/audio/conversation1.mp3',
        description: 'Conversation about space trash',
        duration: 180,
        questionIds: ['L21', 'L22', 'L23', 'L24']
    },
    {
        id: 'CONVERSATION_2',
        filePath: './assets/audio/conversation2.mp3',
        description: 'Conversation about university literature major requirements',
        duration: 180,
        questionIds: ['L25', 'L26', 'L27', 'L28']
    },
    {
        id: 'CONVERSATION_3',
        filePath: './assets/audio/conversation3.mp3',
        description: 'Conversation about dolphin habit',
        duration: 180,
        questionIds: ['L29', 'L30', 'L31', 'L32']
    },
    {
        id: 'CONVERSATION_4',
        filePath: './assets/audio/conversation4.mp3',
        description: 'Conversation at customs',
        duration: 180,
        questionIds: ['L33', 'L34', 'L35', 'L36']
    },
    {
        id: 'CONVERSATION_5',
        filePath: './assets/audio/conversation5.mp3',
        description: 'Conversation about Martian Renaissance book',
        duration: 180,
        questionIds: ['L37', 'L38', 'L39', 'L40']
    },
    {
        id: 'AUDIO_41',
        filePath: './assets/audio/41.mp3',
        description: 'User custom audio 41',
        duration: 30,
        questionIds: ['L41']
    },
    {
        id: 'AUDIO_42',
        filePath: './assets/audio/42.mp3',
        description: 'User custom audio 42',
        duration: 30,
        questionIds: ['L42']
    },
    {
        id: 'AUDIO_43',
        filePath: './assets/audio/43.mp3',
        description: 'User custom audio 43',
        duration: 30,
        questionIds: ['L43']
    },
    {
        id: 'AUDIO_44',
        filePath: './assets/audio/44.mp3',
        description: 'User custom audio 44',
        duration: 30,
        questionIds: ['L44']
    },
    {
        id: 'AUDIO_45',
        filePath: './assets/audio/45.mp3',
        description: 'User custom audio 45',
        duration: 30,
        questionIds: ['L45']
    },
    {
        id: 'AUDIO_46',
        filePath: './assets/audio/46.mp3',
        description: 'User custom audio 46',
        duration: 30,
        questionIds: ['L46']
    },
    {
        id: 'AUDIO_47',
        filePath: './assets/audio/47.mp3',
        description: 'User custom audio 47',
        duration: 30,
        questionIds: ['L47']
    },
    {
        id: 'AUDIO_48',
        filePath: './assets/audio/48.mp3',
        description: 'User custom audio 48',
        duration: 30,
        questionIds: ['L48']
    },
    {
        id: 'AUDIO_49',
        filePath: './assets/audio/49.mp3',
        description: 'User custom audio 49',
        duration: 30,
        questionIds: ['L49']
    },
    {
        id: 'AUDIO_50',
        filePath: './assets/audio/50.mp3',
        description: 'User custom audio 50',
        duration: 30,
        questionIds: ['L50']
    },
    {
        id: 'CONVERSATION_6',
        filePath: './assets/audio/conversation6.mp3',
        description: 'Conversation about student visiting professor about math club',
        duration: 180,
        questionIds: ['L51', 'L52', 'L53', 'L54']
    },
    {
        id: 'CONVERSATION_7',
        filePath: './assets/audio/conversation7.mp3',
        description: 'Conversation about student visiting professor about math club',
        duration: 180,
        questionIds: ['L55', 'L56', 'L57', 'L58']
    },
    {
        id: 'CONVERSATION_8',
        filePath: './assets/audio/conversation8.mp3',
        description: 'Conversation about student visiting professor about math club',
        duration: 180,
        questionIds: ['L59', 'L60', 'L61', 'L62']
    },
    {
        id: 'CONVERSATION_9',
        filePath: './assets/audio/conversation9.mp3',
        description: 'Conversation about student visiting professor about math club',
        duration: 180,
        questionIds: ['L63', 'L64', 'L65', 'L66']
    }

];

/**
 * Helper function untuk mendapatkan soal berdasarkan ID
 */
export function getListeningQuestionById(id: string): ListeningQuestion | undefined {
    return LISTENING_QUESTIONS.find(q => q.id === id);
}

/**
 * Helper function untuk mendapatkan metadata audio berdasarkan question ID
 */
export function getAudioMetadataForQuestion(questionId: string): AudioMetadata | undefined {
    return LISTENING_AUDIO_METADATA.find(audio =>
        audio.questionIds.includes(questionId)
    );
}


/**
 * ============================================================================
 * PANDUAN LENGKAP UNTUK MEMBUAT SOAL LISTENING SENDIRI:
 * ============================================================================
 * 
 * LANGKAH 1: BUAT/REKAM AUDIO
 * ---------------------------
 * - Rekam percakapan, monolog, atau lecture
 * - Format: MP3 (recommended), WAV, atau OGG
 * - Kualitas: Minimal 128 kbps
 * - Durasi: 20-90 detik per soal (sesuai TOEFL standar)
 * 
 * LANGKAH 2: SIMPAN FILE AUDIO
 * ----------------------------
 * - Buat folder: toefl-desktop-app/public./assets/audio/
 * - Simpan dengan nama yang deskriptif:
 *   ✓ listening_conv_library.mp3
 *   ✓ listening_lect_biology_01.mp3
 *   ✗ audio1.mp3 (tidak deskriptif)
 * 
 * LANGKAH 3: TENTUKAN TIMING
 * --------------------------
 * - Dengarkan audio dan catat waktu penting
 * - Gunakan software seperti Audacity untuk melihat timeline
 * - Catat kapan setiap pertanyaan harus muncul
 * 
 * LANGKAH 4: TULIS SOAL DI FILE INI
 * ---------------------------------
 * - Tambahkan objek baru ke array LISTENING_QUESTIONS
 * - Isi semua field yang diperlukan
 * - Test dengan memutar audio dan cek timing-nya
 * 
 * LANGKAH 5: UPDATE mockExam.ts
 * -----------------------------
 * - Import file ini di mockExam.ts
 * - Ganti placeholder questions dengan soal Anda
 * - Update audioFile path sesuai file audio Anda
 * 
 * CONTOH KODE UNTUK mockExam.ts:
 * 
 *   import { LISTENING_QUESTIONS } from './listeningQuestionBank';
 * 
 *   listening: {
 *       id: 'listening',
 *       title: 'Section 1: Listening Comprehension',
 *       durationMinutes: 35,
 *       instruction: 'In this section...',
 *       audioFile: './assets/audio/listening_full_section.mp3',
 *       questions: LISTENING_QUESTIONS
 *   }
 * 
 * ============================================================================
 */

// ============================================================================
// RANDOMIZATION FUNCTION
// ============================================================================

/**
 * Get random selection of listening questions for exam
 * - 30 questions from Part A (short conversations)
 * - 20 questions from Part B (5 conversations with 4 questions each)
 * - Answer options are shuffled
 * - Total: 50 questions
 */
export function getRandomListeningQuestions(): ListeningQuestion[] {
    // Part A: Short conversations (L1-L20, L41-L50)
    const partAQuestions = LISTENING_QUESTIONS.filter(q => {
        const id = parseInt(q.id.substring(1));
        return (id >= 1 && id <= 20) || (id >= 41 && id <= 50);
    });

    // Part B: Conversations grouped by audio file
    const partBConversations = [
        LISTENING_QUESTIONS.filter(q => ['L21', 'L22', 'L23', 'L24'].includes(q.id)), // conversation1
        LISTENING_QUESTIONS.filter(q => ['L25', 'L26', 'L27', 'L28'].includes(q.id)), // conversation2
        LISTENING_QUESTIONS.filter(q => ['L29', 'L30', 'L31', 'L32'].includes(q.id)), // conversation3
        LISTENING_QUESTIONS.filter(q => ['L33', 'L34', 'L35', 'L36'].includes(q.id)), // conversation4
        LISTENING_QUESTIONS.filter(q => ['L37', 'L38', 'L39', 'L40'].includes(q.id)), // conversation5
        LISTENING_QUESTIONS.filter(q => ['L51', 'L52', 'L53', 'L54'].includes(q.id)), // conversation6
        LISTENING_QUESTIONS.filter(q => ['L55', 'L56', 'L57', 'L58'].includes(q.id)), // conversation7
        LISTENING_QUESTIONS.filter(q => ['L59', 'L60', 'L61', 'L62'].includes(q.id)), // conversation8
        LISTENING_QUESTIONS.filter(q => ['L63', 'L64', 'L65', 'L66'].includes(q.id)), // conversation9
    ];

    // Step 1: Select all 30 Part A questions (for now, will be randomized when pool grows)
    const shuffledPartA = [...partAQuestions].sort(() => Math.random() - 0.5);
    const selectedPartA = shuffledPartA.slice(0, 30);

    // Step 2: Select 5 random conversations from Part B (20 questions total)
    const shuffledConversations = [...partBConversations].sort(() => Math.random() - 0.5);
    const selectedConversations = shuffledConversations.slice(0, 5);
    const selectedPartB = selectedConversations.flat();

    // Step 3: Combine Part A + Part B
    const allQuestions = [...selectedPartA, ...selectedPartB];

    // Step  4: Shuffle answer options for each question and update correctAnswer
    const questionsWithShuffledOptions = allQuestions.map((q, index) => {
        const letters = ['A', 'B', 'C', 'D'];
        const correctIndex = letters.indexOf(q.correctAnswer);

        // Create array of {option, index} pairs
        const optionsWithIndex = q.options.map((opt, idx) => ({ opt, idx }));

        // Shuffle the options
        const shuffledOptions = optionsWithIndex.sort(() => Math.random() - 0.5);

        // Find new position of correct answer
        const newCorrectIndex = shuffledOptions.findIndex(item => item.idx === correctIndex);
        const newCorrectAnswer = letters[newCorrectIndex];

        // Get audio metadata for this question based on original ID
        const audioMetadata = getAudioMetadataForQuestion(q.id);

        return {
            ...q,
            originalId: q.id, // Preserve original ID for metadata lookup
            id: `L${index + 1}`, // Renumber to L1-L50
            audioFile: audioMetadata?.filePath, // Store audio file path directly
            options: shuffledOptions.map(item => item.opt),
            correctAnswer: newCorrectAnswer
        };
    });

    return questionsWithShuffledOptions;
}
