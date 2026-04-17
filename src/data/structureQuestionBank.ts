import type { StructureQuestion } from './types';

// Question Bank - Part A: Sentence Completion (30 questions total)
export const COMPLETION_QUESTIONS: StructureQuestion[] = [
    // Set 1 (Original 15)
    {
        id: 'S1',
        type: 'completion',
        text: '_______ the heavy rain, the football match was not cancelled.',
        options: ['Despite', 'Although', 'Even', 'In spite'],
        correctAnswer: 'A'
    },
    {
        id: 'S2',
        type: 'completion',
        text: 'The committee _______ its final decision by next Monday.',
        options: ['will have made', 'will make', 'is making', 'has made'],
        correctAnswer: 'A'
    },
    {
        id: 'S3',
        type: 'completion',
        text: '_______ her warnings, he continued to smoke heavily.',
        options: ['Although', 'Despite', 'However', 'But'],
        correctAnswer: 'B'
    },
    {
        id: 'S4',
        type: 'completion',
        text: 'Not until the 1980s _______ for the average person to own a computer.',
        options: ['it was possible', 'was it possible', 'possible it was', 'was possible'],
        correctAnswer: 'B'
    },
    {
        id: 'S5',
        type: 'completion',
        text: 'The students _______ by the professor for their excellent work.',
        options: ['were praised', 'praised', 'have praised', 'was praised'],
        correctAnswer: 'A'
    },
    {
        id: 'S6',
        type: 'completion',
        text: '_______ you finish your homework, you cannot watch television.',
        options: ['If', 'Unless', 'When', 'While'],
        correctAnswer: 'B'
    },
    {
        id: 'S7',
        type: 'completion',
        text: 'The research project _______ by the end of this year.',
        options: ['will complete', 'will have been completed', 'completes', 'is completing'],
        correctAnswer: 'B'
    },
    {
        id: 'S8',
        type: 'completion',
        text: '_______ the difficulty of the exam, most students passed.',
        options: ['Although', 'Despite', 'However', 'Because'],
        correctAnswer: 'B'
    },
    {
        id: 'S9',
        type: 'completion',
        text: 'Hardly _______ the office when the phone started ringing.',
        options: ['he had entered', 'had he entered', 'he entered', 'did he entered'],
        correctAnswer: 'B'
    },
    {
        id: 'S10',
        type: 'completion',
        text: 'The book _______ you lent me was very interesting.',
        options: ['who', 'which', 'what', 'whose'],
        correctAnswer: 'B'
    },
    {
        id: 'S11',
        type: 'completion',
        text: '_______ more carefully, he would have avoided the accident.',
        options: ['If he drove', 'Had he driven', 'If he drives', 'Should he drive'],
        correctAnswer: 'B'
    },
    {
        id: 'S12',
        type: 'completion',
        text: 'The manager suggested _______ the meeting until next week.',
        options: ['to postpone', 'postponing', 'postpone', 'postponed'],
        correctAnswer: 'B'
    },
    {
        id: 'S13',
        type: 'completion',
        text: '_______ his age, he is remarkably fit and healthy.',
        options: ['Regarding', 'Considering', 'According', 'Despite'],
        correctAnswer: 'B'
    },
    {
        id: 'S14',
        type: 'completion',
        text: 'She prefers _______ to watching television.',
        options: ['to read', 'reading', 'read', 'reads'],
        correctAnswer: 'B'
    },
    {
        id: 'S15',
        type: 'completion',
        text: '_______ I am concerned, you can leave whenever you want.',
        options: ['As long as', 'As far as', 'As soon as', 'As well as'],
        correctAnswer: 'B'
    },

    // Set 2 (New 15 questions)
    {
        id: 'S41',
        type: 'completion',
        text: 'The director demanded that all employees _______ on time.',
        options: ['arrive', 'arrives', 'arrived', 'will arrive'],
        correctAnswer: 'A'
    },
    {
        id: 'S42',
        type: 'completion',
        text: '_______ the morning, she likes to jog in the park.',
        options: ['On', 'At', 'In', 'During'],
        correctAnswer: 'C'
    },
    {
        id: 'S43',
        type: 'completion',
        text: 'No sooner _______ the door than it started raining.',
        options: ['she had closed', 'had she closed', 'she closed', 'did she close'],
        correctAnswer: 'B'
    },
    {
        id: 'S44',
        type: 'completion',
        text: 'The building _______ we visited last week is now a museum.',
        options: ['where', 'which', 'who', 'whose'],
        correctAnswer: 'B'
    },
    {
        id: 'S45',
        type: 'completion',
        text: '_______ I known about the traffic, I would have left earlier.',
        options: ['If', 'Had', 'Should', 'Would'],
        correctAnswer: 'B'
    },
    {
        id: 'S46',
        type: 'completion',
        text: 'She avoided _______ about her past experiences.',
        options: ['to talk', 'talk', 'talking', 'talked'],
        correctAnswer: 'C'
    },
    {
        id: 'S47',
        type: 'completion',
        text: 'The company has been _______ substantial losses this quarter.',
        options: ['making', 'suffering', 'doing', 'having'],
        correctAnswer: 'B'
    },
    {
        id: 'S48',
        type: 'completion',
        text: '_______ the circumstances, we made the best decision possible.',
        options: ['Given', 'Giving', 'Give', 'To give'],
        correctAnswer: 'A'
    },
    {
        id: 'S49',
        type: 'completion',
        text: 'She was _______ tired that she fell asleep immediately.',
        options: ['very', 'too', 'so', 'much'],
        correctAnswer: 'C'
    },
    {
        id: 'S50',
        type: 'completion',
        text: 'The report must _______ by the end of the month.',
        options: ['finish', 'be finished', 'finishing', 'have finished'],
        correctAnswer: 'B'
    },
    {
        id: 'S51',
        type: 'completion',
        text: '_______ her best efforts, she did not win the competition.',
        options: ['Although', 'Despite', 'However', 'Even'],
        correctAnswer: 'B'
    },
    {
        id: 'S52',
        type: 'completion',
        text: 'I would rather _______ at home than go to the party.',
        options: ['stay', 'to stay', 'staying', 'stayed'],
        correctAnswer: 'A'
    },
    {
        id: 'S53',
        type: 'completion',
        text: 'The problem is _______ difficult to solve.',
        options: ['too much', 'very much', 'too', 'so much'],
        correctAnswer: 'C'
    },
    {
        id: 'S54',
        type: 'completion',
        text: '_______ the age of five, children begin formal education.',
        options: ['In', 'At', 'On', 'By'],
        correctAnswer: 'B'
    },
    {
        id: 'S55',
        type: 'completion',
        text: 'She insisted _______ the bill herself.',
        options: ['to pay', 'on paying', 'paying', 'pay'],
        correctAnswer: 'B'
    },

    // Set 3 (Additional 25 questions S81-S105)
    {
        id: 'S81',
        type: 'completion',
        text: 'The experiment must _______ carefully to ensure accurate results.',
        options: ['conduct', 'be conducted', 'conducting', 'conducted'],
        correctAnswer: 'B'
    },
    {
        id: 'S82',
        type: 'completion',
        text: '_______ it rains tomorrow, we will cancel the outdoor event.',
        options: ['If', 'Unless', 'Whether', 'When'],
        correctAnswer: 'A'
    },
    {
        id: 'S83',
        type: 'completion',
        text: 'The students _______ to submit their assignments by Friday.',
        options: ['require', 'are required', 'requiring', 'requirement'],
        correctAnswer: 'B'
    },
    {
        id: 'S84',
        type: 'completion',
        text: 'Seldom _______ such a magnificent performance.',
        options: ['have I seen', 'I have seen', 'I saw', 'did I saw'],
        correctAnswer: 'A'
    },
    {
        id: 'S85',
        type: 'completion',
        text: '_______ his lack of experience, he performed remarkably well.',
        options: ['Although', 'Despite', 'However', 'Because'],
        correctAnswer: 'B'
    },
    {
        id: 'S86',
        type: 'completion',
        text: 'The company expects _______ its sales next quarter.',
        options: ['increase', 'to increase', 'increasing', 'increased'],
        correctAnswer: 'B'
    },
    {
        id: 'S87',
        type: 'completion',
        text: '_______ the deadline, we managed to complete the project.',
        options: ['Despite', 'Although', 'However', 'Because'],
        correctAnswer: 'A'
    },
    {
        id: 'S88',
        type: 'completion',
        text: 'The letter _______ yesterday has not arrived yet.',
        options: ['sending', 'sent', 'send', 'to send'],
        correctAnswer: 'B'
    },
    {
        id: 'S89',
        type: 'completion',
        text: '_______ patient you are, you will eventually succeed.',
        options: ['However', 'Whatever', 'Whenever', 'Wherever'],
        correctAnswer: 'A'
    },
    {
        id: 'S90',
        type: 'completion',
        text: 'The professor recommended that each student _______ the assignment individually.',
        options: ['complete', 'completes', 'completed', 'will complete'],
        correctAnswer: 'A'
    },
    {
        id: 'S91',
        type: 'completion',
        text: '_______ three hours, the rescue team finally found the missing hikers.',
        options: ['After', 'During', 'For', 'Since'],
        correctAnswer: 'A'
    },
    {
        id: 'S92',
        type: 'completion',
        text: 'Never before _______ such an innovative approach to the problem.',
        options: ['we have seen', 'have we seen', 'we saw', 'did we saw'],
        correctAnswer: 'B'
    },
    {
        id: 'S93',
        type: 'completion',
        text: 'She objected to _______ so rudely by the receptionist.',
        options: ['treat', 'treating', 'be treated', 'being treated'],
        correctAnswer: 'D'
    },
    {
        id: 'S94',
        type: 'completion',
        text: 'The data _______ in the report is extremely valuable.',
        options: ['presents', 'presented', 'presenting', 'to present'],
        correctAnswer: 'B'
    },
    {
        id: 'S95',
        type: 'completion',
        text: '_______ the instructions carefully before assembling the furniture.',
        options: ['Read', 'Reading', 'To read', 'Reads'],
        correctAnswer: 'A'
    },
    {
        id: 'S96',
        type: 'completion',
        text: 'The treaty _______ by both nations last month has already been violated.',
        options: ['sign', 'signed', 'signing', 'to sign'],
        correctAnswer: 'B'
    },
    {
        id: 'S97',
        type: 'completion',
        text: '_______ he works hard, he will not pass the examination.',
        options: ['If', 'Unless', 'Even if', 'Whether'],
        correctAnswer: 'B'
    },
    {
        id: 'S98',
        type: 'completion',
        text: 'The council voted _______ the new policy unanimously.',
        options: ['approve', 'to approve', 'approving', 'approved'],
        correctAnswer: 'B'
    },
    {
        id: 'S99',
        type: 'completion',
        text: '_______ numerous challenges, the team delivered the project on time.',
        options: ['Despite', 'Although', 'However', 'Because of'],
        correctAnswer: 'A'
    },
    {
        id: 'S100',
        type: 'completion',
        text: 'The presentation _______ by the CEO was very impressive.',
        options: ['give', 'gave', 'given', 'giving'],
        correctAnswer: 'C'
    },
    {
        id: 'S101',
        type: 'completion',
        text: 'Little _______ that the decision would change his life forever.',
        options: ['he knew', 'did he know', 'he knows', 'does he know'],
        correctAnswer: 'B'
    },
    {
        id: 'S102',
        type: 'completion',
        text: 'The committee postponed _______ a decision until more data is available.',
        options: ['make', 'to make', 'making', 'made'],
        correctAnswer: 'C'
    },
    {
        id: 'S103',
        type: 'completion',
        text: '_______ valuable your advice is, I must make my own decision.',
        options: ['However', 'Whatever', 'Whenever', 'Wherever'],
        correctAnswer: 'A'
    },
    {
        id: 'S104',
        type: 'completion',
        text: 'The regulations require that all participants _______ safety equipment.',
        options: ['wear', 'wears', 'wore', 'will wear'],
        correctAnswer: 'A'
    },
    {
        id: 'S105',
        type: 'completion',
        text: '_______ the emergency, all flights were cancelled immediately.',
        options: ['Because', 'Due to', 'Although', 'Despite'],
        correctAnswer: 'B'
    }
];

// Question Bank - Part B: Error Recognition (50 questions total)
export const ERROR_RECOGNITION_QUESTIONS: StructureQuestion[] = [
    // Set 1 (Original 25)
    {
        id: 'S16',
        type: 'error_recognition',
        text: 'The <u>teacher</u> (A) <u>explained</u> (B) the lesson <u>very clear</u> (C) to <u>the students</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S17',
        type: 'error_recognition',
        text: '<u>Each</u> (A) of the students <u>have</u> (B) <u>submitted</u> (C) <u>their</u> (D) assignments.',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S18',
        type: 'error_recognition',
        text: 'She <u>has been living</u> (A) in Paris <u>since</u> (B) <u>five years</u> (C) and loves <u>the city</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S19',
        type: 'error_recognition',
        text: 'The <u>information</u> (A) that you gave me <u>were</u> (B) <u>very helpful</u> (C) for <u>my research</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S20',
        type: 'error_recognition',
        text: 'If I <u>would have known</u> (A) about the party, I <u>would have attended</u> (B) it <u>with</u> (C) <u>great pleasure</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S21',
        type: 'error_recognition',
        text: '<u>Neither</u> (A) the students <u>nor</u> (B) the teacher <u>were</u> (C) <u>satisfied</u> (D) with the results.',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S22',
        type: 'error_recognition',
        text: 'He is <u>one of</u> (A) the <u>most talented</u> (B) musicians <u>who has</u> (C) ever <u>performed</u> (D) here.',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S23',
        type: 'error_recognition',
        text: '<u>Despite of</u> (A) the <u>bad weather</u> (B), they <u>decided</u> (C) to <u>go hiking</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S24',
        type: 'error_recognition',
        text: 'The book <u>was laying</u> (A) on the table <u>when</u> (B) I <u>entered</u> (C) <u>the room</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S25',
        type: 'error_recognition',
        text: 'She <u>speaks</u> (A) English <u>more fluently</u> (B) than <u>anyone</u> (C) in <u>her class</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S26',
        type: 'error_recognition',
        text: 'The company <u>has announced</u> (A) that it <u>will hire</u> (B) <u>much</u> (C) <u>employees</u> (D) next year.',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S27',
        type: 'error_recognition',
        text: '<u>Most of</u> (A) the students <u>has</u> (B) <u>completed</u> (C) <u>their</u> (D) assignments.',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S28',
        type: 'error_recognition',
        text: 'The conference <u>will hold</u> (A) in Tokyo <u>next month</u> (B) and will <u>attract</u> (C) many <u>participants</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S29',
        type: 'error_recognition',
        text: 'She is <u>interested</u> (A) in <u>to learn</u> (B) <u>more about</u> (C) ancient <u>civilizations</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S30',
        type: 'error_recognition',
        text: '<u>Although</u> (A) tired, but she <u>continued</u> (B) to work on <u>her project</u> (C) <u>until midnight</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S31',
        type: 'error_recognition',
        text: 'The <u>number</u> (A) of students <u>attending</u> (B) the university <u>have increased</u> (C) <u>significantly</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S32',
        type: 'error_recognition',
        text: 'He <u>insisted</u> (A) on <u>me</u> (B) to <u>attend</u> (C) the <u>meeting</u> (D) with him.',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S33',
        type: 'error_recognition',
        text: '<u>Every</u> (A) students <u>in</u> (B) the class <u>must submit</u> (C) <u>their work</u> (D) by Friday.',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S34',
        type: 'error_recognition',
        text: 'The <u>scientific</u> (A) research <u>costed</u> (B) millions of dollars to <u>complete</u> (C) <u>successfully</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S35',
        type: 'error_recognition',
        text: 'She <u>enjoys</u> (A) to <u>swim</u> (B) in the ocean <u>during</u> (C) <u>summer</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S36',
        type: 'error_recognition',
        text: '<u>Between</u> (A) you and <u>I</u> (B), I think the new policy <u>is</u> (C) <u>unfair</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S37',
        type: 'error_recognition',
        text: 'The museum <u>contains</u> (A) <u>many</u> (B) ancient <u>artifact</u> (C) from <u>different cultures</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S38',
        type: 'error_recognition',
        text: 'He <u>suggested</u> (A) that she <u>studies</u> (B) harder for <u>the exam</u> (C) <u>next week</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S39',
        type: 'error_recognition',
        text: 'The <u>committee</u> (A) <u>has risen</u> (B) several <u>important</u> (C) <u>questions</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S40',
        type: 'error_recognition',
        text: 'This is <u>the first time</u> (A) I <u>have ever seen</u> (B) <u>so beautiful</u> (C) <u>sunset</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },

    // Set 2 (New 25 questions)
    {
        id: 'S56',
        type: 'error_recognition',
        text: 'The <u>majority</u> (A) of students <u>was</u> (B) <u>satisfied</u> (C) with <u>the results</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S57',
        type: 'error_recognition',
        text: 'She <u>has worked</u> (A) here <u>during</u> (B) <u>three years</u> (C) and loves <u>her job</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S58',
        type: 'error_recognition',
        text: '<u>Either</u> (A) the manager <u>or</u> (B) his assistants <u>is</u> (C) responsible for <u>this mistake</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S59',
        type: 'error_recognition',
        text: 'The <u>news</u> (A) about the accident <u>were</u> (B) <u>broadcast</u> (C) on <u>all channels</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S60',
        type: 'error_recognition',
        text: 'He is <u>enough intelligent</u> (A) to <u>solve</u> (B) this <u>complex</u> (C) <u>problem</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S61',
        type: 'error_recognition',
        text: 'The presentation <u>was made</u> (A) by <u>a team</u> (B) of <u>five persons</u> (C) from <u>our department</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S62',
        type: 'error_recognition',
        text: 'I <u>am looking forward</u> (A) to <u>meet</u> (B) you at the conference <u>next week</u> (C) in <u>London</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S63',
        type: 'error_recognition',
        text: '<u>One</u> (A) of the <u>main reasons</u> (B) for the delay <u>were</u> (C) the <u>bad weather</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S64',
        type: 'error_recognition',
        text: 'She <u>speaks</u> (A) not only English but <u>also</u> (B) French <u>very good</u> (C) and <u>fluently</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S65',
        type: 'error_recognition',
        text: 'The <u>study</u> (A) of economics <u>involve</u> (B) the analysis of how <u>resources</u> (C) are <u>allocated</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S66',
        type: 'error_recognition',
        text: 'They <u>have visited</u> (A) Paris <u>last year</u> (B) and <u>enjoyed</u> (C) their <u>vacation</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S67',
        type: 'error_recognition',
        text: '<u>Not only</u> (A) did she pass the exam, <u>but also</u> (B) she received <u>the higher</u> (C) <u>score</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S68',
        type: 'error_recognition',
        text: 'The book <u>was wrote</u> (A) by a famous author and <u>published</u> (B) in <u>several</u> (C) <u>languages</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S69',
        type: 'error_recognition',
        text: 'She <u>has difficulty</u> (A) to <u>understand</u> (B) the <u>complex</u> (C) <u>instructions</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S70',
        type: 'error_recognition',
        text: '<u>A number of</u> (A) students <u>was</u> (B) absent from <u>class</u> (C) <u>yesterday</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S71',
        type: 'error_recognition',
        text: 'The furniture in the office <u>are</u> (A) <u>very modern</u> (B) and <u>comfortable</u> (C) to <u>use</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S72',
        type: 'error_recognition',
        text: 'He <u>recommended</u> (A) me <u>to read</u> (B) this book for <u>better understanding</u> (C) of <u>the subject</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S73',
        type: 'error_recognition',
        text: '<u>Because of</u> (A) she was sick, she <u>could not</u> (B) <u>attend</u> (C) the <u>meeting</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S74',
        type: 'error_recognition',
        text: 'The <u>police</u> (A) <u>has</u> (B) arrested several <u>suspects</u> (C) in <u>the case</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S75',
        type: 'error_recognition',
        text: 'She <u>made</u> (A) me <u>to promise</u> (B) that I would <u>help</u> (C) her with <u>the project</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S76',
        type: 'error_recognition',
        text: 'The <u>criteria</u> (A) for selection <u>is</u> (B) based on <u>academic performance</u> (C) and <u>experience</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S77',
        type: 'error_recognition',
        text: '<u>Beside</u> (A) being intelligent, she is <u>also</u> (B) very <u>hardworking</u> (C) and <u>dedicated</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S78',
        type: 'error_recognition',
        text: 'The company <u>has been</u> (A) <u>establishing</u> (B) in 1995 and has grown <u>significantly</u> (C) <u>since then</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S79',
        type: 'error_recognition',
        text: 'She is <u>used to</u> (A) <u>wake up</u> (B) early in the morning to <u>go</u> (C) <u>jogging</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S80',
        type: 'error_recognition',
        text: 'The <u>amount</u> (A) of people attending the event <u>were</u> (B) <u>greater than</u> (C) <u>expected</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },

    // Set 3 (Additional 25 questions S106-S130)
    {
        id: 'S106',
        type: 'error_recognition',
        text: 'The <u>team</u> (A) of researchers <u>have published</u> (B) their <u>findings</u> (C) in a <u>prestigious journal</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S107',
        type: 'error_recognition',
        text: 'She <u>has been working</u> (A) on this project <u>during</u> (B) <u>two months</u> (C) without <u>any break</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S108',
        type: 'error_recognition',
        text: '<u>The data</u> (A) that we collected <u>was</u> (B) <u>analyzed</u> (C) by experts in <u>the field</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S109',
        type: 'error_recognition',
        text: 'If he <u>would have studied</u> (A) harder, he <u>could have passed</u> (B) the exam <u>with</u> (C) <u>flying colors</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S110',
        type: 'error_recognition',
        text: '<u>Neither</u> (A) the manager <u>nor</u> (B) the employees <u>was</u> (C) informed about <u>the changes</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S111',
        type: 'error_recognition',
        text: 'This is <u>one of</u> (A) the <u>best novels</u> (B) that <u>has</u> (C) been <u>published</u> (D) this year.',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S112',
        type: 'error_recognition',
        text: '<u>Despite the fact that</u> (A) she was tired, <u>but</u> (B) she <u>continued</u> (C) <u>working</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S113',
        type: 'error_recognition',
        text: 'The keys <u>were laying</u> (A) on the table <u>when</u> (B) I <u>left</u> (C) <u>the house</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S114',
        type: 'error_recognition',
        text: 'He <u>runs</u> (A) faster than <u>anyone else</u> (B) in <u>his team</u> (C) and <u>is</u> (D) the most valuable player.',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'D'
    },
    {
        id: 'S115',
        type: 'error_recognition',
        text: 'The organization <u>plans</u> (A) to <u>hire</u> (B) <u>less</u> (C) <u>workers</u> (D) next quarter.',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S116',
        type: 'error_recognition',
        text: '<u>A large amount of</u> (A) people <u>attended</u> (B) the conference <u>last week</u> (C) in <u>Berlin</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S117',
        type: 'error_recognition',
        text: 'The seminar <u>will be held</u> (A) <u>at</u> (B) the university <u>in</u> (C) <u>next Friday</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S118',
        type: 'error_recognition',
        text: 'She is <u>capable</u> (A) <u>to solve</u> (B) even the most <u>complex</u> (C) <u>problems</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S119',
        type: 'error_recognition',
        text: '<u>Because</u> (A) tired, she <u>decided</u> (B) to <u>postpone</u> (C) the <u>meeting</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S120',
        type: 'error_recognition',
        text: 'The <u>percentage</u> (A) of students <u>who failed</u> (B) the exam <u>were</u> (C) surprisingly <u>high</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S121',
        type: 'error_recognition',
        text: 'He <u>prefers</u> (A) to <u>play</u> (B) tennis <u>than</u> (C) <u>golf</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'C'
    },
    {
        id: 'S122',
        type: 'error_recognition',
        text: '<u>All</u> (A) student <u>must</u> (B) <u>register</u> (C) before <u>the deadline</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S123',
        type: 'error_recognition',
        text: 'The <u>project</u> (A) <u>costed</u> (B) the company <u>millions</u> (C) of <u>dollars</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S124',
        type: 'error_recognition',
        text: 'She <u>dislikes</u> (A) to <u>travel</u> (B) by plane because of her <u>fear</u> (C) of <u>heights</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S125',
        type: 'error_recognition',
        text: '<u>Among</u> (A) you and <u>me</u> (B), I think the decision was <u>poorly</u> (C) <u>made</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A'
    },
    {
        id: 'S126',
        type: 'error_recognition',
        text: 'The library <u>has</u> (A) <u>much</u> (B) books on ancient <u>history</u> (C) and <u>archaeology</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S127',
        type: 'error_recognition',
        text: 'It is <u>essential</u> (A) that he <u>arrives</u> (B) on time for the <u>important</u> (C) <u>meeting</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S128',
        type: 'error_recognition',
        text: 'The <u>phenomena</u> (A) <u>was</u> (B) <u>studied</u> (C) by scientists for <u>years</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S129',
        type: 'error_recognition',
        text: 'She <u>convinced</u> (A) me <u>going</u> (B) to the party despite my <u>initial</u> (C) <u>reluctance</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    },
    {
        id: 'S130',
        type: 'error_recognition',
        text: '<u>Fewer</u> (A) than half of the students <u>was</u> (B) <u>present</u> (C) at <u>the lecture</u> (D).',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'B'
    }
];


// Helper function to shuffle and select questions
export function getRandomStructureQuestions(): StructureQuestion[] {
    // Shuffle and select 15 completion questions from 55 total
    const shuffledCompletion = [...COMPLETION_QUESTIONS].sort(() => Math.random() - 0.5);
    const selectedCompletion = shuffledCompletion.slice(0, 15);

    // Shuffle and select 25 error recognition questions from 75 total
    const shuffledError = [...ERROR_RECOGNITION_QUESTIONS].sort(() => Math.random() - 0.5);
    const selectedError = shuffledError.slice(0, 25);

    // Combine questions
    const allQuestions = [...selectedCompletion, ...selectedError];

    // Shuffle options for each question and update correctAnswer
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

        return {
            ...q,
            id: `S${index + 1}`, // Reassign IDs to maintain S1-S40 sequence
            options: shuffledOptions.map(item => item.opt),
            correctAnswer: newCorrectAnswer
        };
    });

    return questionsWithShuffledOptions;
}
