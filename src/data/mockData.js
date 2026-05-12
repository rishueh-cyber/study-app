// Mock data for the entire application

export const subjects = [
  { id: 1, name: 'Quantitative Aptitude', icon: '📐', color: '#2563EB', progress: 65, topics: 24, completed: 16 },
  { id: 2, name: 'Reasoning', icon: '🧩', color: '#8B5CF6', progress: 48, topics: 20, completed: 10 },
  { id: 3, name: 'English', icon: '📝', color: '#10B981', progress: 72, topics: 18, completed: 13 },
  { id: 4, name: 'General Awareness', icon: '🌍', color: '#F59E0B', progress: 35, topics: 30, completed: 11 },
  { id: 5, name: 'Current Affairs', icon: '📰', color: '#EF4444', progress: 55, topics: 15, completed: 8 },
  { id: 6, name: 'Computer Awareness', icon: '💻', color: '#06B6D4', progress: 80, topics: 12, completed: 10 },
];

export const topics = {
  1: [
    { id: 101, name: 'Number System', progress: 90, questions: 50, difficulty: 'Easy' },
    { id: 102, name: 'Percentage', progress: 75, questions: 45, difficulty: 'Medium' },
    { id: 103, name: 'Profit & Loss', progress: 60, questions: 40, difficulty: 'Medium' },
    { id: 104, name: 'Simple Interest', progress: 85, questions: 35, difficulty: 'Easy' },
    { id: 105, name: 'Compound Interest', progress: 40, questions: 38, difficulty: 'Hard' },
    { id: 106, name: 'Time & Work', progress: 55, questions: 42, difficulty: 'Hard' },
    { id: 107, name: 'Speed, Time & Distance', progress: 30, questions: 48, difficulty: 'Hard' },
    { id: 108, name: 'Algebra', progress: 70, questions: 55, difficulty: 'Medium' },
    { id: 109, name: 'Geometry', progress: 45, questions: 50, difficulty: 'Hard' },
    { id: 110, name: 'Trigonometry', progress: 20, questions: 30, difficulty: 'Hard' },
  ],
  2: [
    { id: 201, name: 'Coding-Decoding', progress: 80, questions: 40, difficulty: 'Easy' },
    { id: 202, name: 'Blood Relations', progress: 65, questions: 35, difficulty: 'Medium' },
    { id: 203, name: 'Seating Arrangement', progress: 40, questions: 50, difficulty: 'Hard' },
    { id: 204, name: 'Syllogism', progress: 70, questions: 45, difficulty: 'Medium' },
    { id: 205, name: 'Puzzles', progress: 35, questions: 60, difficulty: 'Hard' },
  ],
  3: [
    { id: 301, name: 'Reading Comprehension', progress: 80, questions: 50, difficulty: 'Medium' },
    { id: 302, name: 'Cloze Test', progress: 65, questions: 40, difficulty: 'Medium' },
    { id: 303, name: 'Error Spotting', progress: 75, questions: 45, difficulty: 'Easy' },
    { id: 304, name: 'Sentence Improvement', progress: 60, questions: 35, difficulty: 'Medium' },
  ],
};

export const mockQuestions = [
  {
    id: 1, subject: 'Quantitative Aptitude', topic: 'Percentage',
    question: 'If the price of a commodity increases by 20%, by what percentage should consumption be reduced so that the expenditure remains the same?',
    options: ['16.67%', '20%', '25%', '15%'],
    correct: 0, difficulty: 'Medium',
    explanation: 'Let price = 100, new price = 120. To keep expenditure same: reduction = (20/120) × 100 = 16.67%'
  },
  {
    id: 2, subject: 'Quantitative Aptitude', topic: 'Profit & Loss',
    question: 'A shopkeeper sells an article at 10% loss. If he had sold it for Rs. 60 more, he would have gained 5%. Find the cost price.',
    options: ['Rs. 400', 'Rs. 500', 'Rs. 600', 'Rs. 300'],
    correct: 0, difficulty: 'Medium',
    explanation: 'Let CP = x. 0.9x + 60 = 1.05x → 0.15x = 60 → x = 400'
  },
  {
    id: 3, subject: 'Reasoning', topic: 'Coding-Decoding',
    question: 'If COMPUTER is coded as RFUVQNPD, how is MEDICINE coded?',
    options: ['EOJDJEFN', 'FNIDJDEN', 'ENIDIDEN', 'FNIEJEFN'],
    correct: 0, difficulty: 'Easy',
    explanation: 'Each letter is replaced by the next letter in reverse alphabetical order with position shift.'
  },
  {
    id: 4, subject: 'English', topic: 'Error Spotting',
    question: 'Find the error: "Each of the boys (A) have completed (B) their assignment (C) on time (D)."',
    options: ['A', 'B', 'C', 'D'],
    correct: 1, difficulty: 'Easy',
    explanation: '"Each" is singular, so the verb should be "has completed" instead of "have completed".'
  },
  {
    id: 5, subject: 'General Awareness', topic: 'Indian Economy',
    question: 'Who is the current Governor of the Reserve Bank of India?',
    options: ['Shaktikanta Das', 'Raghuram Rajan', 'Urjit Patel', 'Sanjay Malhotra'],
    correct: 3, difficulty: 'Easy',
    explanation: 'Sanjay Malhotra is the current RBI Governor (as of 2025).'
  },
];

export const mockTests = [
  { id: 1, name: 'SSC CGL Mock Test 1', type: 'Full Length', questions: 100, duration: 60, attempts: 1245, avgScore: 72, difficulty: 'Medium', free: true },
  { id: 2, name: 'SSC CGL Mock Test 2', type: 'Full Length', questions: 100, duration: 60, attempts: 980, avgScore: 68, difficulty: 'Hard', free: false },
  { id: 3, name: 'Quant Sectional Test', type: 'Sectional', questions: 25, duration: 20, attempts: 2340, avgScore: 76, difficulty: 'Medium', free: true },
  { id: 4, name: 'Reasoning Mini Mock', type: 'Mini Mock', questions: 25, duration: 15, attempts: 1890, avgScore: 70, difficulty: 'Easy', free: true },
  { id: 5, name: 'English Speed Test', type: 'Speed Test', questions: 30, duration: 10, attempts: 3200, avgScore: 80, difficulty: 'Easy', free: true },
  { id: 6, name: 'SBI PO Prelims Mock', type: 'Full Length', questions: 100, duration: 60, attempts: 756, avgScore: 65, difficulty: 'Hard', free: false },
];

export const currentAffairs = [
  { id: 1, title: 'RBI Monetary Policy Review 2025', category: 'Banking', date: '2025-05-10', important: true, summary: 'RBI keeps repo rate unchanged at 6.5% in latest monetary policy review.' },
  { id: 2, title: 'India GDP Growth Rate Q4 2025', category: 'Economy', date: '2025-05-09', important: true, summary: 'India records 7.2% GDP growth in Q4, exceeding market expectations.' },
  { id: 3, title: 'New Education Policy Updates', category: 'Government Schemes', date: '2025-05-08', important: false, summary: 'Government announces implementation timeline for NEP 2024 across states.' },
  { id: 4, title: 'ICC Champions Trophy 2025 Results', category: 'Sports', date: '2025-05-07', important: false, summary: 'India wins ICC Champions Trophy 2025 defeating Australia in final.' },
  { id: 5, title: 'Digital India Programme Phase 3', category: 'Government Schemes', date: '2025-05-06', important: true, summary: 'Government launches Phase 3 of Digital India with focus on AI integration.' },
  { id: 6, title: 'ISRO Chandrayaan-4 Mission Update', category: 'Science & Tech', date: '2025-05-05', important: true, summary: 'ISRO announces Chandrayaan-4 mission timeline for lunar sample return.' },
];

export const pyqExams = [
  { id: 'sbi-po', name: 'SBI PO', years: ['2024', '2023', '2022', '2021', '2020'] },
  { id: 'ibps-po', name: 'IBPS PO', years: ['2024', '2023', '2022', '2021', '2020'] },
  { id: 'ssc-cgl', name: 'SSC CGL', years: ['2024', '2023', '2022', '2021', '2020'] },
  { id: 'ssc-chsl', name: 'SSC CHSL', years: ['2024', '2023', '2022', '2021'] },
  { id: 'railway', name: 'Railway', years: ['2024', '2023', '2022', '2021'] },
];

export const leaderboard = [
  { rank: 1, name: 'Priya Sharma', xp: 12500, streak: 45, avatar: '👩‍🎓' },
  { rank: 2, name: 'Rahul Kumar', xp: 11200, streak: 38, avatar: '👨‍🎓' },
  { rank: 3, name: 'Anita Singh', xp: 10800, streak: 42, avatar: '👩‍💼' },
  { rank: 4, name: 'Vikram Patel', xp: 9500, streak: 30, avatar: '👨‍💼' },
  { rank: 5, name: 'Sneha Gupta', xp: 8900, streak: 28, avatar: '👩‍🔬' },
  { rank: 6, name: 'Amit Joshi', xp: 8200, streak: 25, avatar: '👨‍🏫' },
  { rank: 7, name: 'Meera Nair', xp: 7800, streak: 22, avatar: '👩‍⚕️' },
  { rank: 8, name: 'Deepak Verma', xp: 7100, streak: 20, avatar: '🧑‍💻' },
];

export const badges = [
  { id: 1, name: 'First Step', icon: '🌟', description: 'Complete your first quiz', earned: true },
  { id: 2, name: 'Week Warrior', icon: '⚔️', description: '7-day study streak', earned: true },
  { id: 3, name: 'Quiz Master', icon: '🏆', description: 'Score 90%+ in 10 quizzes', earned: true },
  { id: 4, name: 'Speed Demon', icon: '⚡', description: 'Complete a test in half time', earned: false },
  { id: 5, name: 'Perfectionist', icon: '💎', description: 'Score 100% in any test', earned: false },
  { id: 6, name: 'Marathon Runner', icon: '🏃', description: '30-day study streak', earned: false },
  { id: 7, name: 'Night Owl', icon: '🦉', description: 'Study after midnight 5 times', earned: true },
  { id: 8, name: 'Early Bird', icon: '🐦', description: 'Study before 6 AM 5 times', earned: false },
];

export const formulas = {
  'Quantitative Aptitude': [
    { topic: 'Percentage', formulas: ['% Change = (Change/Original) × 100', 'If A is x% more than B, then B is (x/(100+x)) × 100% less than A', 'Population after n years = P(1 + R/100)ⁿ'] },
    { topic: 'Profit & Loss', formulas: ['Profit% = (Profit/CP) × 100', 'SP = CP × (100 + Profit%)/100', 'Discount% = (Discount/MP) × 100'] },
    { topic: 'Simple Interest', formulas: ['SI = (P × R × T) / 100', 'Amount = P + SI', 'P = (SI × 100) / (R × T)'] },
    { topic: 'Time & Work', formulas: ['Work = Rate × Time', 'If A does in x days, B in y days, together = xy/(x+y)', 'Efficiency ∝ 1/Time'] },
  ],
  'Reasoning': [
    { topic: 'Blood Relations', formulas: ['Father\'s/Mother\'s son = Brother', 'Father\'s/Mother\'s daughter = Sister', 'Son\'s wife = Daughter-in-law'] },
  ],
};

export const studyPlan = [
  { time: '6:00 AM', task: 'Current Affairs Reading', duration: 30, subject: 'Current Affairs', done: true },
  { time: '6:30 AM', task: 'Quantitative Aptitude Practice', duration: 60, subject: 'Quant', done: true },
  { time: '7:30 AM', task: 'Break', duration: 15, subject: null, done: true },
  { time: '7:45 AM', task: 'Reasoning - Puzzles', duration: 45, subject: 'Reasoning', done: false },
  { time: '8:30 AM', task: 'English - RC Practice', duration: 45, subject: 'English', done: false },
  { time: '9:15 AM', task: 'Mock Test', duration: 60, subject: 'Mock', done: false },
  { time: '10:15 AM', task: 'Analysis & Revision', duration: 30, subject: 'Revision', done: false },
];

export const weeklyProgress = [
  { day: 'Mon', hours: 4.5, questions: 120, accuracy: 78 },
  { day: 'Tue', hours: 5.2, questions: 145, accuracy: 82 },
  { day: 'Wed', hours: 3.8, questions: 98, accuracy: 75 },
  { day: 'Thu', hours: 6.0, questions: 180, accuracy: 85 },
  { day: 'Fri', hours: 4.2, questions: 110, accuracy: 80 },
  { day: 'Sat', hours: 7.5, questions: 200, accuracy: 88 },
  { day: 'Sun', hours: 5.0, questions: 150, accuracy: 83 },
];
