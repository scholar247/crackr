import { q, type PracticePack } from './types';

const M = 'mathematics-class-10';

export const MATHS: PracticePack[] = [
  // ─────────────────────────── Real Numbers ───────────────────────────
  {
    subject: M,
    chapter: 'Real Numbers',
    topic: 'The Fundamental Theorem of Arithmetic',
    note: {
      title: 'Fundamental Theorem of Arithmetic, HCF and LCM: Class 10 Notes',
      summary: 'Prime factorisation, the Fundamental Theorem of Arithmetic, and finding HCF and LCM using prime factors.',
      body: `## The Fundamental Theorem of Arithmetic

> **Every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique, apart from the order of the prime factors.**

### Prime factorisation
- 140 = 2 × 2 × 5 × 7 = **2² × 5 × 7**
- 156 = **2² × 3 × 13**
- 3825 = **3² × 5² × 17**

### HCF and LCM using prime factors
- **HCF** = product of the **smallest power** of each **common** prime factor.
- **LCM** = product of the **greatest power** of **each** prime factor involved.

**Example:** 6 = 2 × 3 and 20 = 2² × 5
- HCF = 2¹ = **2**
- LCM = 2² × 3 × 5 = **60**

### Important relation (for two numbers)
> **HCF(a, b) × LCM(a, b) = a × b**

Check: 2 × 60 = 120 = 6 × 20 ✓

### Use in reasoning
6ⁿ can never end in 0, because a number ending in 0 must have **5** as a prime factor, and 6ⁿ = 2ⁿ × 3ⁿ has none.`,
    },
    mcqs: [
      q('The prime factorisation of 140 is:', ['2 × 70', '2² × 5 × 7', '2 × 5 × 14', '4 × 5 × 7'], 1, '140 = 2 × 2 × 5 × 7 = 2² × 5 × 7, all prime factors.', 'EASY'),
      q('The HCF of 6 and 20 is:', ['1', '2', '4', '6'], 1, '6 = 2 × 3, 20 = 2² × 5; the only common prime factor is 2.', 'EASY'),
      q('The LCM of 6 and 20 is:', ['120', '60', '30', '40'], 1, 'LCM = 2² × 3 × 5 = 60.', 'EASY'),
      q('If HCF(a, b) = 9 and a × b = 1620, then LCM(a, b) is:', ['180', '90', '160', '1611'], 0, 'LCM = (a × b) / HCF = 1620 / 9 = 180.', 'MEDIUM'),
      q('For any natural number n, 6ⁿ cannot end with the digit:', ['6', '0', 'Both — it always ends in 6', 'It can end in any digit'], 1, '6ⁿ = 2ⁿ × 3ⁿ has no prime factor 5, so it can never end in 0.', 'MEDIUM'),
    ],
  },
  {
    subject: M,
    chapter: 'Real Numbers',
    topic: 'Revisiting Irrational Numbers',
    note: {
      title: 'Irrational Numbers and Proofs of Irrationality: Class 10 Notes',
      summary: 'What irrational numbers are, the key theorem about primes dividing a², and how to prove √2 is irrational.',
      body: `## Revisiting irrational numbers

A number is **irrational** if it **cannot** be written as p/q, where p and q are integers and q ≠ 0.

Examples: √2, √3, √5, π, 0.10110111011110…

### Key theorem
> **Let p be a prime. If p divides a², then p divides a** (a is a positive integer).

### Proof that √2 is irrational (by contradiction)
1. Assume √2 is rational: √2 = a/b, where a and b are co-prime (no common factor except 1).
2. Squaring: 2b² = a², so **2 divides a²**, hence **2 divides a**.
3. Write a = 2c. Then 2b² = 4c², so b² = 2c² — so **2 divides b** too.
4. Now 2 divides both a and b — this **contradicts** that a and b are co-prime.
5. So √2 is **irrational**.

The same method proves √3 and √5 are irrational.

### Useful results
- The **sum or difference** of a rational and an irrational number is **irrational** (e.g. 5 − √3).
- The **product or quotient** of a **non-zero** rational and an irrational number is **irrational** (e.g. 2√3, 7/√5).`,
    },
    mcqs: [
      q('Which of the following is an irrational number?', ['√9', '0.75', '√5', '22/7'], 2, '√5 cannot be written as p/q; √9 = 3 and 22/7 are rational.', 'EASY'),
      q('If a prime p divides a², then:', ['p divides a', 'p² divides a', 'a divides p', 'p does not divide a'], 0, 'This is the key theorem used in irrationality proofs.', 'EASY'),
      q('The proof that √2 is irrational uses the method of:', ['Direct substitution', 'Contradiction', 'Induction', 'Graphing'], 1, 'We assume √2 is rational and arrive at a contradiction.', 'EASY'),
      q('5 − √3 is:', ['Rational', 'Irrational', 'An integer', 'A natural number'], 1, 'Rational minus irrational is irrational.', 'MEDIUM'),
      q('2√3 is irrational because:', ['2 is irrational', 'The product of a non-zero rational and an irrational number is irrational', 'All square roots are irrational', '3 is prime'], 1, '2 is a non-zero rational and √3 is irrational, so their product is irrational.', 'MEDIUM'),
    ],
  },

  // ─────────────────── Pair of Linear Equations in Two Variables ───────────────────
  {
    subject: M,
    chapter: 'Pair of Linear Equations in Two Variables',
    topic: 'Graphical Method of Solution',
    note: {
      title: 'Pair of Linear Equations: Graphical Method — Class 10 Notes',
      summary: 'Plotting two linear equations, what intersecting, parallel and coincident lines mean, and the ratio test for consistency.',
      body: `## Graphical method of solution

A pair of linear equations in two variables:
- a₁x + b₁y + c₁ = 0
- a₂x + b₂y + c₂ = 0

Each equation is a **straight line**. The solution is the point(s) common to both lines.

### Three possibilities
| Lines | Solutions | Pair is |
|---|---|---|
| **Intersect** at one point | Exactly one (unique) | Consistent |
| **Coincident** (overlap) | Infinitely many | Dependent (consistent) |
| **Parallel** | None | Inconsistent |

### Ratio test (without drawing)
- a₁/a₂ ≠ b₁/b₂ → **intersecting** → unique solution
- a₁/a₂ = b₁/b₂ = c₁/c₂ → **coincident** → infinitely many solutions
- a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → **parallel** → no solution

### Example
x + 2y − 4 = 0 and 2x + 4y − 12 = 0:
a₁/a₂ = 1/2, b₁/b₂ = 2/4 = 1/2, c₁/c₂ = −4/−12 = 1/3 → **parallel lines, no solution**.`,
    },
    mcqs: [
      q('If the lines of a pair of linear equations intersect at one point, the pair has:', ['No solution', 'A unique solution', 'Infinitely many solutions', 'Two solutions'], 1, 'Intersecting lines meet at exactly one point.', 'EASY'),
      q('Parallel lines represent a pair of equations that is:', ['Consistent with a unique solution', 'Inconsistent', 'Dependent', 'Consistent with two solutions'], 1, 'Parallel lines never meet, so there is no solution — inconsistent.', 'EASY'),
      q('For a₁/a₂ = b₁/b₂ = c₁/c₂, the lines are:', ['Intersecting', 'Parallel', 'Coincident', 'Perpendicular'], 2, 'All three ratios equal means the lines coincide — infinitely many solutions.', 'MEDIUM'),
      q('The pair x + 2y − 4 = 0 and 2x + 4y − 12 = 0 has:', ['A unique solution', 'No solution', 'Infinitely many solutions', 'Exactly two solutions'], 1, 'a₁/a₂ = b₁/b₂ = 1/2 but c₁/c₂ = 1/3, so the lines are parallel.', 'MEDIUM'),
      q('The pair 2x + 3y = 7 and 4x + 6y = 14 has:', ['No solution', 'A unique solution', 'Infinitely many solutions', 'Exactly one solution at the origin'], 2, 'All ratios equal 1/2, so the lines coincide.', 'MEDIUM'),
    ],
  },
  {
    subject: M,
    chapter: 'Pair of Linear Equations in Two Variables',
    topic: 'Algebraic Methods of Solving a Pair of Linear Equations',
    note: {
      title: 'Substitution and Elimination Methods: Class 10 Maths Notes',
      summary: 'Step-by-step substitution and elimination methods for solving a pair of linear equations, with worked examples.',
      body: `## Algebraic methods

### 1. Substitution method
1. From one equation, express one variable in terms of the other.
2. **Substitute** it into the other equation and solve for one variable.
3. Put this value back to find the other variable.

**Example:** x + y = 14, x − y = 4
- From the first: x = 14 − y
- (14 − y) − y = 4 → 2y = 10 → **y = 5**, so **x = 9**.

### 2. Elimination method
1. Multiply the equations (if needed) so the coefficients of one variable become **equal**.
2. **Add or subtract** the equations to eliminate that variable.
3. Solve, then substitute back.

**Example:** 9x − 4y = 2000 and 7x − 3y = 2000
- Multiply the first by 3 and the second by 4: 27x − 12y = 6000 and 28x − 12y = 8000
- Subtract: x = **2000**, then y = **4000**.

### Checking consistency
If you get a **false statement** (like 0 = 5) the pair has **no solution**; a **true statement** (like 0 = 0) means **infinitely many** solutions.

### Word problems
Age, fractions, speed–distance and cost problems all reduce to a pair of equations. Always check your answer in **both** original equations.`,
    },
    mcqs: [
      q('Solve: x + y = 14 and x − y = 4. The value of x is:', ['5', '9', '10', '7'], 1, 'Adding the equations gives 2x = 18, so x = 9 (and y = 5).', 'EASY'),
      q('In the substitution method, the first step is to:', ['Add both equations', 'Express one variable in terms of the other', 'Draw the graph', 'Multiply both equations by 2'], 1, 'We express one variable in terms of the other, then substitute.', 'EASY'),
      q('In the elimination method, we make the coefficients of one variable:', ['Zero', 'Equal (numerically)', 'Negative', 'Fractions'], 1, 'Equal coefficients let us add or subtract to eliminate that variable.', 'EASY'),
      q('Solve: 2x + 3y = 11 and 2x − 4y = −24. The value of y is:', ['5', '−5', '2', '−2'], 0, 'Subtracting gives 7y = 35, so y = 5 (and x = −2).', 'MEDIUM'),
      q('While solving a pair of equations, you get 0 = 5. This means the pair has:', ['A unique solution', 'No solution', 'Infinitely many solutions', 'x = 0'], 1, 'A false statement means the equations are inconsistent — no solution.', 'MEDIUM'),
    ],
  },

  // ─────────────────────────── Trigonometry ───────────────────────────
  {
    subject: M,
    chapter: 'Trigonometry',
    topic: 'Trigonometric Ratios and Identities',
    note: {
      title: 'Trigonometric Ratios, Specific Angles and Identities: Class 10',
      summary: 'The six trigonometric ratios, values for 0°, 30°, 45°, 60° and 90°, the three identities and heights and distances.',
      body: `## Trigonometric ratios

In a right triangle ABC, right-angled at B, for angle A:

| Ratio | Definition |
|---|---|
| sin A | opposite / hypotenuse = BC/AC |
| cos A | adjacent / hypotenuse = AB/AC |
| tan A | opposite / adjacent = BC/AB = sin A / cos A |
| cosec A | 1 / sin A |
| sec A | 1 / cos A |
| cot A | 1 / tan A |

### Values for specific angles
| | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

### Identities
- **sin²A + cos²A = 1**
- **1 + tan²A = sec²A** (0° ≤ A < 90°)
- **1 + cot²A = cosec²A** (0° < A ≤ 90°)

### Heights and distances
- **Line of sight** — from the eye to the object.
- **Angle of elevation** — object **above** the horizontal level of the eye.
- **Angle of depression** — object **below** it.
- Usually solved with **tan θ = height / distance**.`,
    },
    mcqs: [
      q('The value of sin 30° is:', ['√3/2', '1/2', '1', '1/√2'], 1, 'sin 30° = 1/2.', 'EASY'),
      q('The value of tan 45° is:', ['0', '1', '√3', 'Not defined'], 1, 'tan 45° = 1.', 'EASY'),
      q('sin²A + cos²A is equal to:', ['0', '1', 'tan²A', 'sec²A'], 1, 'This is the fundamental trigonometric identity.', 'EASY'),
      q('If sin A = 3/5, then cos A (A acute) is:', ['4/5', '3/4', '5/4', '5/3'], 0, 'cos A = √(1 − 9/25) = √(16/25) = 4/5.', 'MEDIUM'),
      q('A tower is 30 m high. From a point on the ground, the angle of elevation of its top is 45°. The distance of the point from the foot of the tower is:', ['15 m', '30 m', '30√3 m', '60 m'], 1, 'tan 45° = 30/d = 1, so d = 30 m.', 'MEDIUM'),
    ],
  },

  // ─────────────────────── Quadratic Equations (chapter-level) ───────────────────────
  {
    subject: M,
    chapter: 'Quadratic Equations',
    note: {
      title: 'Quadratic Equations: Factorisation, Formula and Nature of Roots',
      summary: 'Standard form of a quadratic equation, solving by factorisation and the quadratic formula, and the discriminant.',
      body: `## Quadratic equations

A quadratic equation in x has the **standard form**:

> **ax² + bx + c = 0**, where a, b, c are real numbers and **a ≠ 0**

A real number α is a **root** if aα² + bα + c = 0. A quadratic equation has **at most two roots**.

### 1. Solving by factorisation
Split the middle term so the product of the two parts equals **ac**.

**Example:** 2x² − 5x + 3 = 0
- 2x² − 2x − 3x + 3 = 0
- 2x(x − 1) − 3(x − 1) = 0 → (2x − 3)(x − 1) = 0
- Roots: **x = 3/2** and **x = 1**

### 2. Quadratic formula
> **x = [−b ± √(b² − 4ac)] / 2a**

### Nature of roots — the discriminant D = b² − 4ac
| D | Roots |
|---|---|
| **D > 0** | Two **distinct real** roots |
| **D = 0** | Two **equal real** roots (each = −b/2a) |
| **D < 0** | **No real** roots |

**Example:** 2x² − 4x + 3 = 0 → D = 16 − 24 = −8 < 0 → no real roots.

### Word problems
Area, age, speed and consecutive-number problems often lead to quadratic equations. Reject roots that do not make sense (e.g. a negative length).`,
    },
    mcqs: [
      q('Which of the following is a quadratic equation?', ['x + 1/x = 3 (x ≠ 0) written as x² − 3x + 1 = 0', 'x³ − 4x = 0', '2x + 5 = 0', 'x⁴ − 1 = 0'], 0, 'Multiplying by x gives x² − 3x + 1 = 0, which has degree 2.', 'MEDIUM'),
      q('The roots of 2x² − 5x + 3 = 0 are:', ['1 and 3/2', '−1 and −3/2', '2 and 3', '1 and −3/2'], 0, '(2x − 3)(x − 1) = 0 gives x = 3/2 and x = 1.', 'MEDIUM'),
      q('The discriminant of ax² + bx + c = 0 is:', ['b² + 4ac', 'b² − 4ac', '4ac − b²', '−b/2a'], 1, 'D = b² − 4ac decides the nature of the roots.', 'EASY'),
      q('If the discriminant of a quadratic equation is zero, its roots are:', ['Two distinct real roots', 'Two equal real roots', 'No real roots', 'Imaginary and distinct'], 1, 'D = 0 gives two equal real roots, each equal to −b/2a.', 'EASY'),
      q('The equation 2x² − 4x + 3 = 0 has:', ['Two distinct real roots', 'Two equal real roots', 'No real roots', 'One root equal to zero'], 2, 'D = (−4)² − 4 × 2 × 3 = 16 − 24 = −8 < 0, so there are no real roots.', 'MEDIUM'),
    ],
  },

  // ─────────────────────── Circles (chapter-level) ───────────────────────
  {
    subject: M,
    chapter: 'Circles',
    note: {
      title: 'Circles: Tangents and Their Properties — Class 10 Maths Notes',
      summary: 'Secants and tangents, the tangent–radius theorem, and the equal lengths of tangents drawn from an external point.',
      body: `## Circles — tangents

### Lines and a circle
| Line | Points in common with the circle |
|---|---|
| **Non-intersecting** | None |
| **Secant** | Two |
| **Tangent** | Exactly **one** (the point of contact) |

- There is **only one tangent** at a point on a circle.
- From a point **inside** the circle, no tangent can be drawn; from a point **on** it, exactly one; from a point **outside**, exactly **two**.

### Theorem 1 — tangent and radius
> **The tangent at any point of a circle is perpendicular to the radius through the point of contact.**

### Theorem 2 — tangents from an external point
> **The lengths of the two tangents drawn from an external point to a circle are equal.**

### Worked example
A tangent PQ touches a circle of radius 5 cm at P, and OQ = 12 cm (O is the centre).
Since OP ⟂ PQ: PQ = √(OQ² − OP²) = √(144 − 25) = **√119 cm**.

### Useful results
- The centre lies on the bisector of the angle between two tangents from an external point.
- The tangents drawn at the ends of a diameter are **parallel**.`,
    },
    mcqs: [
      q('A tangent to a circle meets it at:', ['Two points', 'Exactly one point', 'No point', 'Infinitely many points'], 1, 'A tangent touches the circle at exactly one point — the point of contact.', 'EASY'),
      q('The tangent at any point of a circle is ____ to the radius through the point of contact.', ['Parallel', 'Perpendicular', 'Equal', 'Inclined at 45°'], 1, 'This is the tangent–radius theorem.', 'EASY'),
      q('How many tangents can be drawn to a circle from a point outside it?', ['One', 'Two', 'Three', 'Infinitely many'], 1, 'Exactly two tangents can be drawn from an external point.', 'EASY'),
      q('The lengths of the two tangents drawn from an external point to a circle are:', ['Always unequal', 'Equal', 'In the ratio 1 : 2', 'Equal to the radius'], 1, 'Tangents from an external point to a circle are equal in length.', 'EASY'),
      q('From a point Q, the length of the tangent to a circle is 24 cm and the distance of Q from the centre is 25 cm. The radius of the circle is:', ['7 cm', '12 cm', '15 cm', '24.5 cm'], 0, 'The radius is perpendicular to the tangent: r = √(25² − 24²) = √49 = 7 cm.', 'MEDIUM'),
    ],
  },

  // ─────────────────────── Polynomials (chapter-level) ───────────────────────
  {
    subject: M,
    chapter: 'Polynomials',
    note: {
      title: 'Polynomials: Zeroes and Coefficients — Class 10 Maths Notes',
      summary: 'Degree, the geometrical meaning of zeroes, and the relationship between zeroes and coefficients of quadratic and cubic polynomials.',
      body: `## Polynomials

### Degree
- **Linear** — degree 1 (e.g. 2x + 3)
- **Quadratic** — degree 2 (e.g. x² − 3x − 4)
- **Cubic** — degree 3
A polynomial of degree **n** has **at most n zeroes**.

### Zeroes
k is a **zero** of p(x) if **p(k) = 0**.
Geometrically, the zeroes are the **x-coordinates where the graph of y = p(x) cuts the x-axis**.
- The graph of a quadratic is a **parabola**, opening **upward** if a > 0 and **downward** if a < 0.

### Zeroes and coefficients — quadratic ax² + bx + c
- **Sum of zeroes:** α + β = −b/a
- **Product of zeroes:** αβ = c/a

A quadratic with given sum S and product P: **x² − Sx + P** (times any constant k).

**Example:** x² + 7x + 10 = (x + 2)(x + 5) → zeroes −2 and −5.
Sum = −7 = −b/a ✓, product = 10 = c/a ✓

### Cubic ax³ + bx² + cx + d
- α + β + γ = −b/a
- αβ + βγ + γα = c/a
- αβγ = −d/a`,
    },
    mcqs: [
      q('The maximum number of zeroes a quadratic polynomial can have is:', ['1', '2', '3', '0'], 1, 'A polynomial of degree n has at most n zeroes.', 'EASY'),
      q('The zeroes of x² + 7x + 10 are:', ['2 and 5', '−2 and −5', '−2 and 5', '2 and −5'], 1, 'x² + 7x + 10 = (x + 2)(x + 5), so the zeroes are −2 and −5.', 'EASY'),
      q('For ax² + bx + c, the sum of the zeroes is:', ['b/a', '−b/a', 'c/a', '−c/a'], 1, 'α + β = −b/a.', 'EASY'),
      q('A quadratic polynomial whose zeroes have sum 4 and product 1 is:', ['x² + 4x + 1', 'x² − 4x + 1', 'x² − x + 4', 'x² + x − 4'], 1, 'x² − (sum)x + (product) = x² − 4x + 1.', 'MEDIUM'),
      q('Geometrically, the zeroes of a polynomial p(x) are the:', ['y-intercepts of y = p(x)', 'x-coordinates where y = p(x) meets the x-axis', 'Turning points of the graph', 'Slopes of the graph'], 1, 'Zeroes are where the graph crosses or touches the x-axis.', 'EASY'),
    ],
  },
];
