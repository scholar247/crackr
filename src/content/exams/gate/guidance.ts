import type { ExtraSection, Faq } from '../cbse/types';

// GATE content the shared board pages don't cover: eligibility (its own page), and the short
// strategy and after-GATE sections on the home page. Common to every GATE paper. Review
// each year against the information brochure (GATE 2027: IIT Madras, gate2027.iitm.ac.in).

export const GATE_ORGANISER = { name: 'IIT Madras', site: 'https://gate2027.iitm.ac.in' };

/** Sections only GATE has; they join the section menu on every GATE page (see CbseBoard.extraSections). */
export const GATE_EXTRA_SECTIONS: ExtraSection[] = [{ key: 'eligibility', label: 'Eligibility', description: 'Who can apply and the qualifying marks' }];

/** Every GATE paper with a landing on the site — used for the paper switcher and cross-links. */
export const GATE_PAPERS = [
  { slug: 'gate-cse', code: 'CS', name: 'Computer Science & IT' },
  { slug: 'gate-ece', code: 'EC', name: 'Electronics & Communication' },
] as const;

export const GATE_KEY_DATES = [
  { label: 'Applications (GOAPS)', value: 'Aug – Sep 2026', done: true },
  { label: 'Admit card', value: 'Early Jan 2027' },
  { label: 'Exam days', value: '6–7, 13–14, 20–21 Feb 2027' },
  { label: 'Result', value: 'Around 19 Mar 2027' },
];

export const GATE_ELIGIBILITY = {
  points: [
    { title: 'From the third year of college', text: 'Third year or later of any undergraduate degree, or already graduated.' },
    { title: 'Any stream', text: 'Engineering, technology, architecture, science, commerce or arts.' },
    { title: 'No age or attempt limit', text: 'Take GATE at any age, as many times as you like.' },
    { title: 'Up to two papers', text: 'Only from the two-paper pairs allowed in the brochure (e.g. CS + DA).' },
  ],
  qualifying: [
    { category: 'General', rule: '25 out of 100, or μ + σ of the paper if higher' },
    { category: 'OBC-NCL / EWS', rule: '90% of the General mark' },
    { category: 'SC / ST / PwD', rule: 'Two-thirds of the General mark' },
  ],
  scoreNote: 'Qualifying marks are out of 100. Admissions and PSUs use the GATE score (out of 1000), which is normalised so it can be compared across sessions and years.',
};

export const GATE_ELIGIBILITY_FAQS: Faq[] = [
  { question: 'Can a third-year student take GATE?', answer: 'Yes. Students in the third or a higher year of an undergraduate degree can take GATE, and the score stays valid for three years.' },
  { question: 'What is a good GATE score?', answer: 'Qualifying is enough for the M.Tech scholarship and many institutes, but top IITs and PSUs shortlist well above it — compare each institute’s previous cut-offs for your paper.' },
];

/** Home page "How to score": where the marks are and how to attempt each question type. */
export const GATE_STRATEGY = {
  marks: [
    { label: 'General Aptitude', value: 15, tone: 'bg-sky-500' },
    { label: 'Engineering Maths', value: 13, tone: 'bg-violet-500' },
    { label: 'Core subjects', value: 72, tone: 'bg-emerald-500' },
  ],
  rules: [
    { title: 'Never leave a NAT or MSQ blank', text: 'They have no negative marking, so an attempt can only help.' },
    { title: 'Guess an MCQ only after eliminating', text: 'A wrong MCQ costs 1/3 or 2/3 of its marks.' },
    { title: 'MSQs are all or nothing', text: 'Every correct option and no wrong one, or zero.' },
    { title: 'Practise with the on-screen calculator', text: 'It is the only calculator allowed in the exam.' },
  ],
};

/** Home page "After GATE": what a score is used for. */
export const AFTER_GATE = [
  { tag: 'COAP', title: 'M.Tech at IITs', text: 'Offers through the COAP portal; IISc and some IITs also apply directly.' },
  { tag: 'CCMT', title: 'NITs, IIITs & CFTIs', text: 'M.Tech seats through CCMT counselling, ranked by GATE score.' },
  { tag: 'Jobs', title: 'PSU recruitment', text: 'Many PSUs shortlist by GATE score — each notice names the papers and year it accepts.' },
  { tag: 'Research', title: 'MS, PhD & stipend', text: 'Direct MS/PhD admissions, research fellowships and a monthly M.Tech scholarship.' },
];
