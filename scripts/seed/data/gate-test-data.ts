/**
 * Test content for the GATE CSE / ECE landings (scripts/seed/content/gate-test-data.ts).
 * Real GATE-level MCQs with worked explanations, grouped by where they sit in the syllabus:
 * subject slug → chapter name → optional topic name (as seeded by scripts/seed/exams/gate-*.ts).
 * Enough per subject that practice counts, chapter pages, the daily question and a mock
 * test all have something to show.
 */

export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

export interface GateQuestion {
  stem: string;
  options: [string, string, string, string];
  /** Index of the correct option. */
  answer: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: Difficulty;
}

export interface GatePack {
  subject: string;
  chapter: string;
  topic?: string;
  questions: GateQuestion[];
}

export interface GateNote {
  subject: string;
  chapter: string;
  topic?: string;
  title: string;
  summary: string;
  body: string;
}

export const GATE_CSE_PACKS: GatePack[] = [
  {
    subject: 'algorithms',
    chapter: 'Asymptotic Analysis',
    topic: 'Time Complexity',
    questions: [
      {
        stem: 'What is the solution of the recurrence T(n) = 2T(n/2) + n?',
        options: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(log n)'],
        answer: 1,
        explanation: 'Here a = 2, b = 2, so n^(log_b a) = n. f(n) = n is Θ(n^(log_b a)), which is case 2 of the Master theorem: T(n) = Θ(n log n).',
        difficulty: 'EASY',
      },
      {
        stem: 'Which of these functions is O(n²) but **not** Θ(n²)?',
        options: ['3n² + 2n', 'n log n', 'n²/100', '5n² − n'],
        answer: 1,
        explanation: 'n log n grows slower than n², so it is O(n²) but not Ω(n²). The other three are all Θ(n²) — constants and lower-order terms do not matter.',
        difficulty: 'EASY',
      },
      {
        stem: 'What is the solution of T(n) = T(n − 1) + n with T(1) = 1?',
        options: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(2ⁿ)'],
        answer: 2,
        explanation: 'Unrolling gives T(n) = 1 + 2 + … + n = n(n + 1)/2, which is Θ(n²).',
        difficulty: 'MEDIUM',
      },
    ],
  },
  {
    subject: 'algorithms',
    chapter: 'Sorting Algorithms',
    topic: 'Comparison Based Sorting',
    questions: [
      {
        stem: 'Quicksort always picks the first element as the pivot. What is its running time on an already sorted array of n elements?',
        options: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(n² log n)'],
        answer: 2,
        explanation: 'Each partition puts every remaining element on one side, so the recursion depth is n and the total work is n + (n − 1) + … + 1 = Θ(n²).',
        difficulty: 'EASY',
      },
      {
        stem: 'Which of the following sorting algorithms is stable in its standard implementation?',
        options: ['Heap sort', 'Quick sort', 'Selection sort', 'Merge sort'],
        answer: 3,
        explanation: 'Merge sort keeps equal elements in their original order when the merge takes from the left half on ties. Heap, quick and selection sort can reorder equal keys.',
        difficulty: 'EASY',
      },
      {
        stem: 'What is the lower bound on the number of comparisons needed by any comparison-based sorting algorithm in the worst case?',
        options: ['Ω(n)', 'Ω(n log n)', 'Ω(n²)', 'Ω(log n)'],
        answer: 1,
        explanation: 'A decision tree for sorting has at least n! leaves, so its height is at least log₂(n!) = Ω(n log n).',
        difficulty: 'MEDIUM',
      },
    ],
  },
  {
    subject: 'algorithms',
    chapter: 'Graph Algorithms',
    topic: 'Shortest Path Algorithms',
    questions: [
      {
        stem: 'Dijkstra’s algorithm may give wrong shortest-path distances when the graph has',
        options: ['cycles', 'negative edge weights', 'more edges than vertices', 'disconnected components'],
        answer: 1,
        explanation: 'Dijkstra finalises a vertex as soon as it is removed from the priority queue. A later negative edge could still reduce that distance, so the greedy choice is no longer safe.',
        difficulty: 'EASY',
      },
      {
        stem: 'What is the time complexity of the Bellman–Ford algorithm on a graph with V vertices and E edges?',
        options: ['O(V + E)', 'O(E log V)', 'O(VE)', 'O(V³)'],
        answer: 2,
        explanation: 'Bellman–Ford relaxes all E edges V − 1 times (plus one more pass to detect negative cycles), giving O(VE).',
        difficulty: 'EASY',
      },
      {
        stem: 'Kruskal’s algorithm with a union–find structure (union by rank, path compression) runs in',
        options: ['O(V²)', 'O(E log E)', 'O(VE)', 'O(E + V)'],
        answer: 1,
        explanation: 'Sorting the edges dominates at O(E log E); the union–find operations are almost constant each.',
        difficulty: 'MEDIUM',
      },
    ],
  },
  {
    subject: 'operating-system',
    chapter: 'Process Synchronization',
    topic: 'Semaphores and Monitors',
    questions: [
      {
        stem: 'A counting semaphore is initialised to 5. Then 7 P (wait) and 3 V (signal) operations are performed on it. What is its final value?',
        options: ['−2', '1', '3', '15'],
        answer: 1,
        explanation: 'Each P decrements and each V increments: 5 − 7 + 3 = 1.',
        difficulty: 'EASY',
      },
      {
        stem: 'Which requirements of the critical-section problem does Peterson’s solution satisfy for two processes?',
        options: ['Mutual exclusion only', 'Mutual exclusion and progress only', 'Mutual exclusion, progress and bounded waiting', 'Progress and bounded waiting only'],
        answer: 2,
        explanation: 'The flag array gives mutual exclusion, and the shared turn variable ensures a waiting process enters after at most one turn of the other — so progress and bounded waiting hold too.',
        difficulty: 'MEDIUM',
      },
      {
        stem: 'Which of the following is **not** one of the necessary conditions for deadlock?',
        options: ['Mutual exclusion', 'Hold and wait', 'Preemption', 'Circular wait'],
        answer: 2,
        explanation: 'The four Coffman conditions are mutual exclusion, hold and wait, **no** preemption and circular wait. Allowing preemption actually prevents deadlock.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'operating-system',
    chapter: 'Memory Management',
    topic: 'Page Replacement Algorithms',
    questions: [
      {
        stem: 'Belady’s anomaly — more page faults with more frames — can occur with which page replacement algorithm?',
        options: ['LRU', 'Optimal', 'FIFO', 'All stack algorithms'],
        answer: 2,
        explanation: 'FIFO is not a stack algorithm, so the set of pages in memory with k frames is not always a subset of the set with k + 1 frames. LRU and Optimal never show the anomaly.',
        difficulty: 'EASY',
      },
      {
        stem: 'With 3 frames, initially empty, how many page faults does FIFO cause on the reference string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5?',
        options: ['8', '9', '10', '12'],
        answer: 1,
        explanation: 'Faults occur on 1, 2, 3, 4, 1, 2, 5, 3, 4 — nine in all. (With 4 frames FIFO causes 10, the classic example of Belady’s anomaly.)',
        difficulty: 'MEDIUM',
      },
      {
        stem: 'A system uses 32-bit logical addresses and 4 KB pages. How many entries does a single-level page table have?',
        options: ['2¹²', '2¹⁶', '2²⁰', '2³²'],
        answer: 2,
        explanation: '4 KB = 2¹² bytes uses 12 bits for the offset, leaving 32 − 12 = 20 bits for the page number: 2²⁰ entries.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'databases',
    chapter: 'Normalization',
    topic: 'Normal Forms',
    questions: [
      {
        stem: 'Relation R(A, B, C) has functional dependencies A → B and B → C, and A is the only candidate key. What is the highest normal form R is in?',
        options: ['1NF', '2NF', '3NF', 'BCNF'],
        answer: 1,
        explanation: 'The key is a single attribute, so there are no partial dependencies (2NF holds). B → C is a transitive dependency of a non-prime attribute on a non-key, which violates 3NF.',
        difficulty: 'MEDIUM',
      },
      {
        stem: 'A relation is in BCNF if, for every non-trivial functional dependency X → Y,',
        options: ['Y is a prime attribute', 'X is a superkey', 'X is a candidate key and Y is non-prime', 'X and Y are disjoint'],
        answer: 1,
        explanation: 'BCNF requires the left side of every non-trivial FD to be a superkey. 3NF relaxes this by also allowing Y to be prime.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'databases',
    chapter: 'Normalization',
    topic: 'Functional Dependencies',
    questions: [
      {
        stem: 'Given A → B, B → C and C → D on R(A, B, C, D), what is the closure {A}⁺?',
        options: ['{A}', '{A, B}', '{A, B, C}', '{A, B, C, D}'],
        answer: 3,
        explanation: 'Start with A; A → B adds B, B → C adds C, C → D adds D. So {A}⁺ = {A, B, C, D} and A is a key.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'databases',
    chapter: 'Transactions and Concurrency Control',
    questions: [
      {
        stem: 'Strict two-phase locking guarantees schedules that are',
        options: ['conflict serializable only', 'recoverable only', 'conflict serializable and cascadeless', 'free of deadlocks'],
        answer: 2,
        explanation: '2PL gives conflict serializability; holding exclusive locks until commit (strict) means no transaction reads uncommitted data, so schedules are cascadeless. Deadlocks are still possible.',
        difficulty: 'MEDIUM',
      },
      {
        stem: 'A schedule is conflict serializable if and only if its precedence graph is',
        options: ['connected', 'acyclic', 'a tree', 'complete'],
        answer: 1,
        explanation: 'A topological order of an acyclic precedence graph gives an equivalent serial schedule; a cycle means no such order exists.',
        difficulty: 'EASY',
      },
      {
        stem: 'In ACID, which property ensures that concurrent transactions do not see each other’s intermediate results?',
        options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
        answer: 2,
        explanation: 'Isolation makes concurrent execution equivalent to some serial order, so partial results of one transaction are invisible to the others.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'computer-networks',
    chapter: 'Network Layer',
    topic: 'IP Addressing',
    questions: [
      {
        stem: 'How many usable host addresses does a /26 IPv4 subnet have?',
        options: ['30', '62', '64', '126'],
        answer: 1,
        explanation: 'A /26 leaves 6 host bits: 2⁶ = 64 addresses, minus the network and broadcast addresses = 62.',
        difficulty: 'EASY',
      },
      {
        stem: 'What is the network address of the host 192.168.10.77/27?',
        options: ['192.168.10.0', '192.168.10.64', '192.168.10.72', '192.168.10.96'],
        answer: 1,
        explanation: 'A /27 makes blocks of 32 in the last octet: 0, 32, 64, 96… 77 falls in 64–95, so the network address is 192.168.10.64.',
        difficulty: 'MEDIUM',
      },
    ],
  },
  {
    subject: 'computer-networks',
    chapter: 'Network Layer',
    topic: 'Routing Algorithms',
    questions: [
      {
        stem: 'The count-to-infinity problem is associated with',
        options: ['link-state routing', 'distance-vector routing', 'flooding', 'source routing'],
        answer: 1,
        explanation: 'In distance-vector routing, routers only know neighbours’ distance estimates, so after a link failure they can keep increasing each other’s stale estimates.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'computer-networks',
    chapter: 'Transport Layer',
    topic: 'TCP and UDP',
    questions: [
      {
        stem: 'What is the size of the UDP header?',
        options: ['4 bytes', '8 bytes', '16 bytes', '20 bytes'],
        answer: 1,
        explanation: 'UDP has four 2-byte fields — source port, destination port, length and checksum — for 8 bytes in total.',
        difficulty: 'EASY',
      },
      {
        stem: 'In TCP slow start, the congestion window (in segments) grows',
        options: ['by one segment per RTT', 'exponentially, roughly doubling every RTT', 'by half every RTT', 'only after a timeout'],
        answer: 1,
        explanation: 'Each ACK increases cwnd by one segment, so a full window of ACKs doubles it every round-trip time until the threshold is reached.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'theory-of-computation',
    chapter: 'Regular Languages and Finite Automata',
    questions: [
      {
        stem: 'What is the minimum number of states in a DFA that accepts binary strings whose value is divisible by 3?',
        options: ['2', '3', '4', '6'],
        answer: 1,
        explanation: 'The DFA only needs to track the remainder mod 3 (0, 1 or 2), so three states suffice, and all three are distinguishable.',
        difficulty: 'MEDIUM',
      },
      {
        stem: 'The language { aⁿbⁿ | n ≥ 0 } is',
        options: ['regular', 'context-free but not regular', 'context-sensitive but not context-free', 'not recursively enumerable'],
        answer: 1,
        explanation: 'A pushdown automaton can match the a’s against the b’s, but the pumping lemma shows no finite automaton can.',
        difficulty: 'EASY',
      },
      {
        stem: 'Regular languages are **not** closed under which operation?',
        options: ['Union', 'Intersection', 'Complement', 'Infinite union'],
        answer: 3,
        explanation: 'Every language is an infinite union of single-string (regular) languages — including non-regular ones like {aⁿbⁿ}. Finite union, intersection and complement preserve regularity.',
        difficulty: 'MEDIUM',
      },
    ],
  },
  {
    subject: 'digital-logic',
    chapter: 'Boolean Algebra',
    topic: 'Karnaugh Maps',
    questions: [
      {
        stem: 'What is the minimal sum-of-products form of F(A, B, C) = Σm(0, 2, 4, 6)?',
        options: ['A′', 'B′', 'C′', 'A′C′ + AC′'],
        answer: 2,
        explanation: 'Minterms 0, 2, 4, 6 are exactly the ones with C = 0, so the four cells group into one quad: F = C′.',
        difficulty: 'EASY',
      },
      {
        stem: 'Which single gate type can implement any Boolean function on its own?',
        options: ['AND', 'OR', 'XOR', 'NAND'],
        answer: 3,
        explanation: 'NAND (like NOR) is functionally complete: NOT, AND and OR can all be built from NAND gates alone.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'digital-logic',
    chapter: 'Number Systems',
    questions: [
      {
        stem: 'What is the decimal value of the binary number 101101?',
        options: ['43', '45', '47', '53'],
        answer: 1,
        explanation: '32 + 8 + 4 + 1 = 45.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'engineering-mathematics',
    chapter: 'Linear Algebra',
    topic: 'Eigenvalues and Eigenvectors',
    questions: [
      {
        stem: 'What are the eigenvalues of the matrix [[2, 1], [1, 2]]?',
        options: ['1 and 2', '1 and 3', '2 and 3', '0 and 4'],
        answer: 1,
        explanation: 'det(A − λI) = (2 − λ)² − 1 = 0 gives λ = 1 or λ = 3. Check: they sum to the trace (4) and multiply to the determinant (3).',
        difficulty: 'EASY',
      },
      {
        stem: 'What is the rank of a 3 × 3 matrix in which every entry is 1?',
        options: ['0', '1', '2', '3'],
        answer: 1,
        explanation: 'All rows are identical, so only one row is linearly independent: rank 1.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'engineering-mathematics',
    chapter: 'Probability and Statistics',
    topic: 'Conditional Probability',
    questions: [
      {
        stem: 'Two fair dice are rolled. Given that the first shows 3, what is the probability that the sum is 7?',
        options: ['1/36', '1/12', '1/6', '1/3'],
        answer: 2,
        explanation: 'With the first die fixed at 3, the sum is 7 only if the second shows 4: probability 1/6.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'programming-and-data-structures',
    chapter: 'Trees and Graphs',
    topic: 'Binary Search Trees',
    questions: [
      {
        stem: 'Which traversal of a binary search tree visits the keys in sorted (ascending) order?',
        options: ['Preorder', 'Inorder', 'Postorder', 'Level order'],
        answer: 1,
        explanation: 'Inorder visits the left subtree (smaller keys), then the node, then the right subtree (larger keys).',
        difficulty: 'EASY',
      },
      {
        stem: 'If the root is at height 0, what is the maximum number of nodes in a binary tree of height h?',
        options: ['2ʰ', '2ʰ − 1', '2ʰ⁺¹ − 1', '2ʰ⁺¹'],
        answer: 2,
        explanation: 'A full tree has 1 + 2 + 4 + … + 2ʰ = 2ʰ⁺¹ − 1 nodes.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'programming-and-data-structures',
    chapter: 'Stacks and Queues',
    questions: [
      {
        stem: 'What is the postfix form of the infix expression (A + B) * C?',
        options: ['A B C + *', 'A B + C *', '+ A B * C', 'A + B C *'],
        answer: 1,
        explanation: 'The parenthesised A + B becomes A B +, which is then multiplied by C: A B + C *.',
        difficulty: 'EASY',
      },
    ],
  },
];

export const GATE_ECE_PACKS: GatePack[] = [
  {
    subject: 'network-theory',
    chapter: 'Network Theorems',
    topic: 'Thevenin and Norton Theorems',
    questions: [
      {
        stem: 'Maximum power is transferred from a source with Thevenin resistance Rₜₕ to a resistive load R_L when',
        options: ['R_L = 0', 'R_L = Rₜₕ', 'R_L = 2Rₜₕ', 'R_L → ∞'],
        answer: 1,
        explanation: 'P = V²R_L/(Rₜₕ + R_L)² is maximised when dP/dR_L = 0, i.e. at R_L = Rₜₕ.',
        difficulty: 'EASY',
      },
      {
        stem: 'A circuit has a Thevenin equivalent of 10 V in series with 5 Ω. What power is delivered to a 5 Ω load?',
        options: ['2.5 W', '5 W', '10 W', '20 W'],
        answer: 1,
        explanation: 'I = 10/(5 + 5) = 1 A, so P = I²R_L = 1² × 5 = 5 W (the maximum, since R_L = Rₜₕ).',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'network-theory',
    chapter: 'Transient Analysis',
    questions: [
      {
        stem: 'What is the time constant of a series RC circuit with R = 1 kΩ and C = 1 µF?',
        options: ['1 µs', '1 ms', '1 s', '1 ns'],
        answer: 1,
        explanation: 'τ = RC = 10³ × 10⁻⁶ = 10⁻³ s = 1 ms.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'signals-and-systems',
    chapter: 'Laplace and Z Transform',
    questions: [
      {
        stem: 'What is the Laplace transform of e^(−at)·u(t)?',
        options: ['1/(s − a)', '1/(s + a)', 'a/(s + a)', 's/(s + a)'],
        answer: 1,
        explanation: '∫₀^∞ e^(−at) e^(−st) dt = 1/(s + a), valid for Re(s) > −a.',
        difficulty: 'EASY',
      },
      {
        stem: 'What is the Z-transform of the unit impulse δ[n]?',
        options: ['0', '1', 'z', '1/(1 − z⁻¹)'],
        answer: 1,
        explanation: 'X(z) = Σ δ[n] z⁻ⁿ = z⁰ = 1, for all z.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'signals-and-systems',
    chapter: 'Fourier Series and Transform',
    questions: [
      {
        stem: 'The Fourier transform of a rectangular pulse in time is',
        options: ['a rectangular pulse', 'a sinc function', 'a Gaussian', 'an impulse'],
        answer: 1,
        explanation: 'A pulse of width T has transform T·sinc(fT) — the rect and sinc functions form a Fourier pair.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'electronic-devices',
    chapter: 'MOSFETs',
    questions: [
      {
        stem: 'An n-channel enhancement MOSFET with V_GS > V_T is in saturation when',
        options: ['V_DS < V_GS − V_T', 'V_DS ≥ V_GS − V_T', 'V_DS = 0', 'V_GS < V_T'],
        answer: 1,
        explanation: 'Once V_DS reaches V_GS − V_T the channel pinches off at the drain end and the drain current stops depending (ideally) on V_DS.',
        difficulty: 'MEDIUM',
      },
    ],
  },
  {
    subject: 'electronic-devices',
    chapter: 'Semiconductor Physics',
    questions: [
      {
        stem: 'Doping intrinsic silicon with a pentavalent impurity such as phosphorus produces',
        options: ['a p-type semiconductor', 'an n-type semiconductor', 'an insulator', 'an intrinsic semiconductor'],
        answer: 1,
        explanation: 'Each pentavalent atom donates a fifth valence electron to the conduction band, making electrons the majority carriers.',
        difficulty: 'EASY',
      },
      {
        stem: 'The approximate cut-in voltage of a silicon PN junction diode at room temperature is',
        options: ['0.1 V', '0.3 V', '0.7 V', '1.2 V'],
        answer: 2,
        explanation: 'Silicon diodes start conducting noticeably at about 0.6–0.7 V; germanium at about 0.2–0.3 V.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'analog-circuits',
    chapter: 'Operational Amplifiers',
    questions: [
      {
        stem: 'An inverting amplifier uses R_f = 100 kΩ and R_in = 10 kΩ with an ideal op-amp. What is its voltage gain?',
        options: ['−10', '−11', '10', '11'],
        answer: 0,
        explanation: 'For an inverting amplifier, A_v = −R_f/R_in = −100k/10k = −10.',
        difficulty: 'EASY',
      },
      {
        stem: 'What is the voltage gain of an ideal op-amp voltage follower?',
        options: ['0', '1', '−1', 'Infinite'],
        answer: 1,
        explanation: 'With the output tied to the inverting input, the virtual short forces V_out = V_in, so the gain is 1.',
        difficulty: 'EASY',
      },
      {
        stem: 'An ideal op-amp has',
        options: ['zero input impedance and zero output impedance', 'infinite input impedance and zero output impedance', 'infinite input and output impedance', 'zero input impedance and infinite output impedance'],
        answer: 1,
        explanation: 'Infinite input impedance draws no input current; zero output impedance lets it drive any load without losing voltage.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'control-systems',
    chapter: 'Stability Analysis',
    questions: [
      {
        stem: 'A linear time-invariant continuous-time system is stable if all poles of its transfer function lie',
        options: ['on the imaginary axis', 'in the left half of the s-plane', 'in the right half of the s-plane', 'inside the unit circle'],
        answer: 1,
        explanation: 'Left-half-plane poles give decaying exponentials. (Inside the unit circle is the condition for discrete-time systems in the z-plane.)',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'control-systems',
    chapter: 'Time Response Analysis',
    questions: [
      {
        stem: 'What is the steady-state error of a type-1 unity-feedback system to a unit step input?',
        options: ['0', '1/(1 + K_p)', '1/K_v', 'Infinite'],
        answer: 0,
        explanation: 'A type-1 system has one integrator, so K_p → ∞ and e_ss = 1/(1 + K_p) = 0.',
        difficulty: 'MEDIUM',
      },
      {
        stem: 'A second-order system with damping ratio ζ = 0 is',
        options: ['overdamped', 'critically damped', 'underdamped', 'undamped'],
        answer: 3,
        explanation: 'With ζ = 0 the poles sit on the imaginary axis and the step response oscillates forever at the natural frequency.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'communication-systems',
    chapter: 'Analog Communication',
    questions: [
      {
        stem: 'What is the maximum power efficiency of standard (DSB-FC) AM with sinusoidal modulation at modulation index 1?',
        options: ['25%', '33.3%', '50%', '100%'],
        answer: 1,
        explanation: 'η = μ²/(2 + μ²) = 1/3 ≈ 33.3% at μ = 1 — two-thirds of the power stays in the carrier.',
        difficulty: 'MEDIUM',
      },
    ],
  },
  {
    subject: 'communication-systems',
    chapter: 'Digital Communication',
    questions: [
      {
        stem: 'What is the Nyquist sampling rate for a signal band-limited to 4 kHz?',
        options: ['2 kHz', '4 kHz', '8 kHz', '16 kHz'],
        answer: 2,
        explanation: 'The Nyquist rate is twice the highest frequency: 2 × 4 kHz = 8 kHz.',
        difficulty: 'EASY',
      },
    ],
  },
  {
    subject: 'communication-systems',
    chapter: 'Information Theory and Coding',
    questions: [
      {
        stem: 'What is the entropy of a fair coin toss?',
        options: ['0 bits', '0.5 bits', '1 bit', '2 bits'],
        answer: 2,
        explanation: 'H = −(½ log₂ ½ + ½ log₂ ½) = 1 bit.',
        difficulty: 'EASY',
      },
    ],
  },
];

export const GATE_CSE_NOTES: GateNote[] = [
  {
    subject: 'algorithms',
    chapter: 'Asymptotic Analysis',
    topic: 'Time Complexity',
    title: 'GATE CSE: Solving Recurrences with the Master Theorem',
    summary: 'The three cases of the Master theorem, when it does not apply, and the recurrences GATE asks most often.',
    body: [
      '## The form',
      'The Master theorem solves recurrences of the form **T(n) = aT(n/b) + f(n)** with a ≥ 1 and b > 1. Compare f(n) with **n^(log_b a)**:',
      '',
      '1. f(n) grows polynomially slower → **T(n) = Θ(n^(log_b a))**',
      '2. f(n) = Θ(n^(log_b a)) → **T(n) = Θ(n^(log_b a) · log n)**',
      '3. f(n) grows polynomially faster (and is regular) → **T(n) = Θ(f(n))**',
      '',
      '## Recurrences to know',
      '- Binary search: T(n) = T(n/2) + 1 → Θ(log n)',
      '- Merge sort: T(n) = 2T(n/2) + n → Θ(n log n)',
      '- Strassen: T(n) = 7T(n/2) + n² → Θ(n^2.81)',
      '',
      '## When it does not apply',
      'T(n) = T(n − 1) + n is not in the a·T(n/b) form — unroll it instead to get Θ(n²).',
    ].join('\n'),
  },
  {
    subject: 'databases',
    chapter: 'Normalization',
    topic: 'Normal Forms',
    title: 'GATE CSE: Normal Forms Cheat Sheet (1NF to BCNF)',
    summary: 'How to find the highest normal form of a relation in under a minute, with the test for each form.',
    body: [
      '## Step 1: find the candidate keys',
      'Compute attribute closures. Attributes never on the right of an FD must be in every key.',
      '',
      '## Step 2: test each form',
      '- **2NF** — no non-prime attribute depends on *part* of a candidate key.',
      '- **3NF** — for every FD X → Y, X is a superkey **or** Y is prime.',
      '- **BCNF** — for every FD X → Y, X is a superkey.',
      '',
      '## Quick check',
      'R(A, B, C) with A → B and B → C: key A, no partial dependency (2NF), but B → C is transitive, so R is **not** in 3NF.',
    ].join('\n'),
  },
];

export const GATE_ECE_NOTES: GateNote[] = [
  {
    subject: 'network-theory',
    chapter: 'Network Theorems',
    topic: 'Thevenin and Norton Theorems',
    title: 'GATE ECE: Thevenin, Norton and Maximum Power Transfer',
    summary: 'Find Vth and Rth step by step, convert between Thevenin and Norton forms, and apply maximum power transfer.',
    body: [
      '## Thevenin equivalent',
      '1. Remove the load and find the open-circuit voltage: **Vth**.',
      '2. Turn off independent sources (voltage → short, current → open) and find **Rth** looking into the terminals. With dependent sources, apply a test source instead.',
      '',
      '## Norton equivalent',
      'Iₙ = Vth / Rth in parallel with the same Rth.',
      '',
      '## Maximum power transfer',
      'A resistive load receives the most power when **R_L = Rth**, and then **P_max = Vth² / (4·Rth)**.',
    ].join('\n'),
  },
  {
    subject: 'analog-circuits',
    chapter: 'Operational Amplifiers',
    title: 'GATE ECE: Op-Amp Configurations in One Page',
    summary: 'The ideal op-amp rules and the gain of every standard configuration GATE asks about.',
    body: [
      '## Ideal op-amp rules (with negative feedback)',
      '- No current flows into either input.',
      '- The two inputs sit at the same voltage (virtual short).',
      '',
      '## Gains',
      '- Inverting: **−R_f / R_in**',
      '- Non-inverting: **1 + R_f / R_in**',
      '- Voltage follower: **1**',
      '- Summing (inverting): **V_out = −R_f (V₁/R₁ + V₂/R₂ + …)**',
    ].join('\n'),
  },
];
