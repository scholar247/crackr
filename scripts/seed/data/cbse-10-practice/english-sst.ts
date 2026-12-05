import { q, type PracticePack } from './types';

const E = 'english-class-10';
const SS = 'social-science-class-10';

export const ENGLISH_SST: PracticePack[] = [
  // ─────────────────────────── English ───────────────────────────
  {
    subject: E,
    chapter: 'Grammar',
    note: {
      title: 'Class 10 English Grammar: Tenses, Modals, Determiners and Reported Speech',
      summary: 'The grammar topics tested in the CBSE Class 10 English paper, with rules and examples.',
      body: `## Class 10 English grammar

### Tenses
- **Simple present** — habits and universal truths: *The sun rises in the east.*
- **Present perfect** — past action linked to now: *I have finished my work.*
- **Past perfect** — the earlier of two past actions: *The train had left before we reached.*

### Modals
| Modal | Use |
|---|---|
| can / could | ability, permission |
| may / might | possibility, permission |
| must | obligation, strong certainty |
| should / ought to | advice, duty |

Modals are followed by the **base form** of the verb: *She can sing.*

### Subject–verb agreement
- Singular subject → singular verb: *He writes.*
- Subjects joined by **and** → plural verb.
- With **either…or / neither…nor**, the verb agrees with the **nearer** subject.
- **Each, every, everyone, nobody** take a singular verb.

### Determiners
**a, an, the**, **this/that/these/those**, **some, any, much, many, few, little**. Use **an** before a vowel **sound**: *an hour, a university.*

### Reported speech
- Tense shifts back: *"I am tired," she said* → *She said that she was tired.*
- Questions become statements: *He asked where I lived.*
- Commands: *She told me to sit down.*`,
    },
    mcqs: [
      q('Choose the correct sentence:', ['She can sings well.', 'She can sing well.', 'She can to sing well.', 'She can singing well.'], 1, 'A modal is followed by the base form of the verb.', 'EASY'),
      q('Fill in the blank: Neither the teacher nor the students ___ present.', ['was', 'were', 'is', 'has'], 1, 'With neither…nor, the verb agrees with the nearer subject — "students" (plural).', 'MEDIUM'),
      q('Choose the correct article: He is ___ honest man.', ['a', 'an', 'the', 'no article'], 1, '"Honest" begins with a vowel sound (the h is silent), so "an".', 'EASY'),
      q('Change to reported speech: She said, "I am tired."', ['She said that she is tired.', 'She said that she was tired.', 'She said that I was tired.', 'She says she was tired.'], 1, 'With a past reporting verb, "am" changes to "was" and "I" to "she".', 'MEDIUM'),
      q('Choose the correct form: Each of the boys ___ a prize.', ['get', 'gets', 'are getting', 'have got'], 1, '"Each" takes a singular verb.', 'EASY'),
    ],
  },
  {
    subject: E,
    chapter: 'Writing Skills',
    note: {
      title: 'Class 10 English Writing Skills: Formal Letters and Analytical Paragraph',
      summary: 'Format and tips for the formal letter and the analytical paragraph in the CBSE Class 10 English paper.',
      body: `## Writing skills

### Formal letter
**Format**
1. Sender's address
2. Date
3. Receiver's designation and address
4. **Subject** line
5. Salutation (Sir/Madam)
6. Body — introduction, details, conclusion
7. Complimentary close (*Yours faithfully*) and name

**Types**: letter to the editor (a public issue), letter of complaint, letter of enquiry or order.

**Tips**: polite tone, short paragraphs, no slang, state the purpose in the first paragraph.

### Analytical paragraph (100–120 words)
Analyses a **chart, graph, table or cue**.
1. **Introduction** — what the data shows.
2. **Body** — main trends with figures; compare the highest and lowest values.
3. **Conclusion** — an overall observation.

Useful linkers: *whereas, however, in contrast, similarly, overall, it is evident that.*

### General tips
- Plan before writing.
- Stay within the word limit.
- Leave a minute to check spelling and punctuation.`,
    },
    mcqs: [
      q('In a formal letter, the subject line comes:', ['After the complimentary close', 'Before the salutation', 'At the very end', 'Before the sender’s address'], 1, 'The subject is written after the receiver’s address and before the salutation.', 'EASY'),
      q('The word limit for an analytical paragraph in Class 10 is about:', ['50–60 words', '100–120 words', '200–250 words', '300 words'], 1, 'CBSE asks for an analytical paragraph of about 100–120 words.', 'EASY'),
      q('Which complimentary close is used in a formal letter?', ['Your loving friend', 'Yours faithfully', 'Lots of love', 'Cheers'], 1, '"Yours faithfully" (or "Yours sincerely") is used in formal letters.', 'EASY'),
      q('An analytical paragraph is usually based on:', ['A poem', 'A chart, graph or table', 'A personal experience', 'A story'], 1, 'It analyses data presented as a chart, graph, table or cue.', 'EASY'),
      q('A letter raising a public issue in a newspaper is called a:', ['Letter of enquiry', 'Letter to the editor', 'Personal letter', 'Notice'], 1, 'A letter to the editor brings a public issue to attention.', 'EASY'),
    ],
  },
  {
    subject: E,
    chapter: 'Literature Reader',
    note: {
      title: 'Class 10 English First Flight: Chapter and Author Guide',
      summary: 'Quick revision of the main prose chapters of First Flight — authors, characters and central ideas.',
      body: `## First Flight — prose at a glance

| Chapter | Author | Central idea |
|---|---|---|
| **A Letter to God** | G. L. Fuentes | Lencho's faith after hail destroys his crop; irony of his distrust of the post office employees |
| **Nelson Mandela: Long Walk to Freedom** | Nelson Mandela | His inauguration as South Africa's first Black President; the meaning of freedom and courage |
| **Two Stories about Flying** | Liam O'Flaherty, Frederick Forsyth | *His First Flight* (a young seagull overcomes fear) and *The Black Aeroplane* (a mysterious guide in a storm) |
| **From the Diary of Anne Frank** | Anne Frank | Thoughts of a young Jewish girl in hiding; her diary "Kitty" |
| **Glimpses of India** | Lucio Rodrigues, Lokesh Abrol, Arup Kumar Datta | Bakers of Goa, Coorg, and tea from Assam |
| **Mijbil the Otter** | Gavin Maxwell | The author's pet otter from Iraq |
| **Madam Rides the Bus** | Vallikkannan | Eight-year-old Valli's first bus ride and her brush with life and death |
| **The Sermon at Benares** | — | The Buddha teaches Kisa Gotami that death is common to all |
| **The Proposal** | Anton Chekhov | A one-act comedy about quarrels between Lomov and Natalya |

### How to answer literature questions
- Mention the **character's name** and the **context**.
- Support your point with an **incident** from the text.
- Keep answers within the word limit.`,
    },
    mcqs: [
      q('Who wrote "A Letter to God"?', ['Anton Chekhov', 'G. L. Fuentes', 'Gavin Maxwell', 'Liam O’Flaherty'], 1, '"A Letter to God" is by G. L. Fuentes.', 'EASY'),
      q('In "A Letter to God", Lencho\'s crop was destroyed by:', ['Floods', 'Locusts', 'A hailstorm', 'Drought'], 2, 'A hailstorm destroyed Lencho’s corn field.', 'EASY'),
      q('"Mijbil the Otter" was written by:', ['Gavin Maxwell', 'Vallikkannan', 'Frederick Forsyth', 'Anne Frank'], 0, 'Gavin Maxwell wrote about his pet otter Mijbil.', 'EASY'),
      q('Anne Frank called her diary:', ['Lily', 'Kitty', 'Margot', 'Peter'], 1, 'Anne named her diary Kitty.', 'EASY'),
      q('"The Proposal" is a one-act play by:', ['William Shakespeare', 'Anton Chekhov', 'Nelson Mandela', 'G. L. Fuentes'], 1, 'The Proposal is a one-act comedy by Anton Chekhov.', 'EASY'),
    ],
  },

  // ─────────────────────────── Social Science ───────────────────────────
  {
    subject: SS,
    chapter: 'Resources and Development',
    note: {
      title: 'Resources and Development: Class 10 Geography Notes',
      summary: 'Types of resources, resource planning, land use and the major soils of India with conservation methods.',
      body: `## Resources and development

### Types of resources
| Basis | Types |
|---|---|
| Origin | **Biotic** (living) and **abiotic** (non-living) |
| Exhaustibility | **Renewable** and **non-renewable** |
| Ownership | Individual, community, national, international |
| Status of development | Potential, developed, stock, reserves |

### Resource planning
1. Identify and make an inventory of resources.
2. Plan with suitable technology, skills and institutions.
3. Match resource plans with national development plans.

The **Rio de Janeiro Earth Summit (1992)** adopted **Agenda 21** for sustainable development.

### Land
India's land: about **43% plains**, **30% mountains** and **27% plateaus**.
**Land degradation** is caused by deforestation, overgrazing, mining and over-irrigation.

### Soils of India
- **Alluvial** — most widespread; northern plains; very fertile.
- **Black (regur)** — ideal for **cotton**; Deccan plateau; holds moisture.
- **Red and yellow** — red due to iron; yellow when hydrated.
- **Laterite** — high temperature and heavy rainfall; tea, coffee and cashew.
- **Arid** — sandy and saline; Rajasthan.
- **Forest** — mountain areas.

### Soil conservation
Contour ploughing, **terrace farming**, strip cropping and **shelter belts** of trees.`,
    },
    mcqs: [
      q('Which type of soil is best suited for growing cotton?', ['Alluvial soil', 'Black soil', 'Laterite soil', 'Arid soil'], 1, 'Black (regur) soil holds moisture and is ideal for cotton.', 'EASY'),
      q('The Rio de Janeiro Earth Summit was held in:', ['1972', '1992', '2002', '1982'], 1, 'The Earth Summit at Rio de Janeiro took place in 1992.', 'EASY'),
      q('About what percentage of India\'s land area is plains?', ['27%', '30%', '43%', '50%'], 2, 'Plains make up about 43% of India’s land area.', 'MEDIUM'),
      q('Resources such as solar and wind energy are:', ['Non-renewable', 'Renewable', 'Abiotic and exhaustible', 'Stock'], 1, 'Solar and wind energy are renewable resources.', 'EASY'),
      q('Which of these is a method of soil conservation?', ['Overgrazing', 'Terrace farming', 'Deforestation', 'Over-irrigation'], 1, 'Terrace farming reduces soil erosion on slopes; the others cause degradation.', 'EASY'),
    ],
  },
  {
    subject: SS,
    chapter: 'Development',
    note: {
      title: 'Development: Class 10 Economics Notes',
      summary: 'Different development goals, national and per capita income, the Human Development Index and sustainability.',
      body: `## Development

### Different people, different goals
People have different **development goals**. A landless labourer wants more days of work and better wages; a rich farmer may want higher crop prices. What is development for one may even be harmful for another.

### Income and other goals
Besides income, people want **equal treatment, freedom, security, respect** and a safe environment.

### National development
- **National income** — total income of the country.
- **Per capita (average) income** = total income ÷ total population. The **World Bank** uses it to classify countries.

### Beyond income
Average income does not show **how income is distributed**. Other measures:
- **Infant mortality rate (IMR)** — deaths of children under one year per 1000 live births.
- **Literacy rate** and **net attendance ratio**.

### Human Development Index (HDI)
Published by the **UNDP** in the **Human Development Report**. It compares countries on **health, education and per capita income**.

### Sustainability
Development should meet present needs **without harming future generations** — e.g. avoiding overuse of groundwater and fossil fuels.`,
    },
    mcqs: [
      q('Per capita income is calculated as:', ['Total income × population', 'Total income ÷ total population', 'Population ÷ total income', 'Income of the richest person'], 1, 'Per capita (average) income = total income divided by the population.', 'EASY'),
      q('The Human Development Report is published by:', ['World Bank', 'UNDP', 'IMF', 'WHO'], 1, 'The UNDP publishes the Human Development Report.', 'EASY'),
      q('Infant mortality rate refers to the number of children who die before the age of one year per:', ['100 live births', '1000 live births', '10,000 people', '1000 people'], 1, 'IMR is measured per 1000 live births.', 'MEDIUM'),
      q('Which organisation uses per capita income to classify countries?', ['UNICEF', 'World Bank', 'UNESCO', 'WTO'], 1, 'The World Bank classifies countries by per capita income.', 'EASY'),
      q('Sustainable development means:', ['Using all resources now', 'Meeting present needs without harming future generations', 'Only increasing income', 'Stopping all industries'], 1, 'Sustainability balances present needs with those of future generations.', 'EASY'),
    ],
  },
  {
    subject: SS,
    chapter: 'Nationalism in India',
    note: {
      title: 'Nationalism in India: Class 10 History Notes',
      summary: 'The First World War, Gandhiji and satyagraha, the Non-Cooperation and Civil Disobedience Movements, and the sense of collective belonging.',
      body: `## Nationalism in India

### Background
The **First World War** brought higher taxes, price rises and forced recruitment, adding to discontent in India.

### Gandhiji and satyagraha
Gandhiji returned from South Africa in **1915**. Satyagraha stressed the **power of truth** and non-violence. Early satyagrahas: **Champaran (1917)**, **Kheda (1917)** and **Ahmedabad mill workers (1918)**.

### Rowlatt Act and Jallianwala Bagh
- The **Rowlatt Act (1919)** allowed detention of political prisoners without trial.
- On **13 April 1919**, General Dyer fired on a peaceful crowd at **Jallianwala Bagh**, Amritsar.

### Non-Cooperation Movement (1920–22)
- Launched with the **Khilafat** issue; adopted at the Congress session in **Nagpur (December 1920)**.
- Boycott of foreign cloth, schools, courts and councils.
- Called off after the **Chauri Chaura** incident (1922).

### Civil Disobedience Movement
- The **Simon Commission (1928)** had no Indian member — greeted with "Go back Simon".
- Gandhiji began the **Salt March** (Dandi March) on **12 March 1930**, breaking the salt law at Dandi.

### A sense of collective belonging
Bharat Mata images, folklore, the **tricolour flag** and reinterpretation of history built a shared national identity.`,
    },
    mcqs: [
      q('The Jallianwala Bagh massacre took place on:', ['13 April 1919', '15 August 1947', '12 March 1930', '26 January 1930'], 0, 'General Dyer opened fire at Jallianwala Bagh, Amritsar, on 13 April 1919.', 'EASY'),
      q('The Non-Cooperation Movement was called off after the incident at:', ['Champaran', 'Chauri Chaura', 'Dandi', 'Kheda'], 1, 'Gandhiji withdrew the movement after violence at Chauri Chaura in 1922.', 'EASY'),
      q('Gandhiji began the Salt March from Sabarmati Ashram on:', ['13 April 1919', '12 March 1930', '8 August 1942', '26 January 1950'], 1, 'The Dandi March began on 12 March 1930.', 'MEDIUM'),
      q('The Simon Commission was opposed because:', ['It had too many Indian members', 'It had no Indian member', 'It wanted to abolish Congress', 'It reduced taxes'], 1, 'It was an all-British commission with no Indian member.', 'EASY'),
      q('Which Act allowed the detention of political prisoners without trial?', ['Government of India Act', 'Rowlatt Act', 'Vernacular Press Act', 'Arms Act'], 1, 'The Rowlatt Act of 1919 allowed detention without trial.', 'EASY'),
    ],
  },
  {
    subject: SS,
    chapter: 'Power Sharing',
    note: {
      title: 'Power Sharing: Class 10 Political Science Notes',
      summary: 'Lessons from Belgium and Sri Lanka, why power sharing is desirable, and its different forms.',
      body: `## Power sharing

### Belgium
- Dutch-speaking about **59%**, French-speaking **40%**, German-speaking **1%**.
- Belgium amended its constitution **four times between 1970 and 1993**.
- Equal numbers of Dutch- and French-speaking ministers in the central government.
- **Brussels** has a separate government with equal representation.
- A **community government** handles cultural, educational and language matters.

### Sri Lanka
- Sinhala speakers about **74%**, Tamil speakers about **18%**.
- An **Act of 1956** made **Sinhala the only official language** — majoritarian measures.
- This led to distrust and a long **civil war**.

### Why power sharing is desirable
- **Prudential reason** — it reduces conflict between social groups.
- **Moral reason** — it is the **very spirit of democracy**.

### Forms of power sharing
| Form | Example |
|---|---|
| **Horizontal** — among organs of government | Legislature, executive, judiciary — **checks and balances** |
| **Vertical** — among levels of government | Union, state, local — **federalism** |
| Among **social groups** | Reserved constituencies |
| Among **parties and groups** | Coalition governments, pressure groups |`,
    },
    mcqs: [
      q('Which language was made the only official language of Sri Lanka by the Act of 1956?', ['Tamil', 'English', 'Sinhala', 'Hindi'], 2, 'The 1956 Act recognised Sinhala as the only official language.', 'EASY'),
      q('Between 1970 and 1993, the Belgian constitution was amended:', ['Twice', 'Three times', 'Four times', 'Six times'], 2, 'Belgium amended its constitution four times between 1970 and 1993.', 'MEDIUM'),
      q('Power shared among the legislature, executive and judiciary is called:', ['Vertical power sharing', 'Horizontal power sharing', 'Community government', 'Coalition'], 1, 'Horizontal sharing among organs of government creates checks and balances.', 'EASY'),
      q('The moral reason for power sharing is that it:', ['Reduces conflict', 'Is the very spirit of democracy', 'Increases taxes', 'Helps the majority rule alone'], 1, 'Morally, power sharing is the spirit of democracy; reducing conflict is the prudential reason.', 'MEDIUM'),
      q('Sharing power between the Union and State governments is an example of:', ['Horizontal sharing', 'Vertical sharing (federalism)', 'Sharing among social groups', 'Coalition sharing'], 1, 'Sharing among levels of government is vertical power sharing — federalism.', 'EASY'),
    ],
  },
];
