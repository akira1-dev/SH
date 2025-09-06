const genmathlesson = `
<div class="border-top border-5 p-3">
  <h2>Lesson 1: Rational Functions</h2>

  <h3>Objective:</h3>
  <ul>
    <li>Understand the definition and properties of rational functions.</li>
    <li>Analyze the graphs of rational functions, including asymptotes and behavior.</li>
    <li>Apply rational functions in solving mathematical problems.</li>
  </ul>

  <h3>Discussion Points:</h3>

  <h4>1. Definition:</h4>
  <ul>
    <li>A <b>rational function</b> is any function expressed as 
      <i>f(x) = P(x) / Q(x)</i>, where P(x) and Q(x) are polynomials and Q(x) ≠ 0.</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Example:
f(x) = (2x + 3) / (x - 1)
  </pre>

  <h4>2. Domain:</h4>
  <ul>
    <li>The domain consists of all real numbers except where the denominator = 0.</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
For f(x) = (2x + 3) / (x - 1):
x - 1 = 0 → x = 1
Domain = All real numbers except x = 1
  </pre>

  <h4>3. Vertical Asymptotes:</h4>
  <ul>
    <li>Occurs when the denominator is zero (and numerator ≠ 0 at that point).</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
f(x) = (2x + 3) / (x - 1)
Vertical Asymptote: x = 1
  </pre>

  <h4>4. Horizontal Asymptotes:</h4>
  <ul>
    <li>Determined by comparing the degree of numerator and denominator.</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
f(x) = (2x + 3) / (x - 1)
Degree P(x) = 1, Degree Q(x) = 1 → equal
Horizontal Asymptote: y = 2/1 = 2
  </pre>

  <h4>5. Intercepts:</h4>
  <ul>
    <li>Find x-intercept by setting numerator = 0.</li>
    <li>Find y-intercept by substituting x = 0.</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
x-intercept:
2x + 3 = 0 → x = -3/2

y-intercept:
f(0) = (2(0) + 3) / (0 - 1) = -3
So point: (0, -3)
  </pre>

  <h3>Key Importance:</h3>
  <ul>
    <li>Understanding asymptotes clarifies long-term behavior of functions.</li>
    <li>Helps in graphing complex functions step by step.</li>
    <li>Essential in calculus, physics, and real-world applications with ratios.</li>
  </ul>
</div>
<div class="border-top border-5 p-3">
  <h2>Lesson 2: Inverse Functions</h2>

  <h3>Objective:</h3>
  <ul>
    <li>Understand the concept of inverse functions.</li>
    <li>Learn how to determine if a function has an inverse.</li>
    <li>Apply algebraic methods in finding the inverse of a function.</li>
  </ul>

  <h3>Discussion Points:</h3>

  <h4>1. Definition:</h4>
  <ul>
    <li>An <b>inverse function</b> reverses the role of input and output.</li>
    <li>If f(x) = y, then the inverse f⁻¹(x) = original x.</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Example:
If f(x) = 2x + 3
Then f⁻¹(x) gives back the original input.
  </pre>

  <h4>2. Condition for Inverses:</h4>
  <ul>
    <li>A function must be <b>one-to-one</b> (passes the Horizontal Line Test).</li>
    <li>This ensures each output has exactly one input.</li>
  </ul>

  <h4>3. Steps to Find Inverse:</h4>
  <ul>
    <li>Replace f(x) with y.</li>
    <li>Switch x and y.</li>
    <li>Solve for y.</li>
    <li>Replace y with f⁻¹(x).</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Example: Find the inverse of f(x) = 2x + 3

Step 1: y = 2x + 3
Step 2: Switch x and y → x = 2y + 3
Step 3: Solve for y:
   x - 3 = 2y
   y = (x - 3)/2
Step 4: f⁻¹(x) = (x - 3)/2
  </pre>

  <h4>4. Checking Inverses:</h4>
  <ul>
    <li>Two functions are inverses if:</li>
    <li>f(f⁻¹(x)) = x and f⁻¹(f(x)) = x</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Check:
f(f⁻¹(x)) = f((x - 3)/2)
= 2((x - 3)/2) + 3
= (x - 3) + 3
= x ✔
  </pre>

  <h3>Key Importance:</h3>
  <ul>
    <li>Inverse functions are essential in undoing processes or equations.</li>
    <li>They have real-world applications in coding, encryption, and data analysis.</li>
    <li>Builds foundation for logarithms, exponentials, and advanced math.</li>
  </ul>
</div>
<div class="border-top border-5 p-3">
  <h2>Lesson 3: Exponential Functions</h2>

  <h3>Objective:</h3>
  <ul>
    <li>Understand the definition and properties of exponential functions.</li>
    <li>Learn how to evaluate and graph exponential functions.</li>
    <li>Apply exponential functions in solving real-world problems.</li>
  </ul>

  <h3>Discussion Points:</h3>

  <h4>1. Definition:</h4>
  <ul>
    <li>An <b>exponential function</b> is expressed as f(x) = a·b^x, where:</li>
    <ul>
      <li>a ≠ 0 (initial value)</li>
      <li>b > 0, b ≠ 1 (base)</li>
      <li>x is the exponent (independent variable)</li>
    </ul>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Example:
f(x) = 2·3^x
Here, a = 2, b = 3
  </pre>

  <h4>2. Properties:</h4>
  <ul>
    <li>Domain: all real numbers.</li>
    <li>Range: y > 0 (if a > 0).</li>
    <li>Intercept: crosses at (0, a).</li>
    <li>Growth if b > 1; Decay if 0 < b < 1.</li>
  </ul>

  <h4>3. Graphing Exponential Functions:</h4>
  <ul>
    <li>Exponential Growth: curve rises rapidly as x increases.</li>
    <li>Exponential Decay: curve decreases as x increases.</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Example: f(x) = 2·3^x
f(0) = 2·3^0 = 2
f(1) = 2·3^1 = 6
f(2) = 2·3^2 = 18
Graph: passes through (0,2), (1,6), (2,18)
  </pre>

  <h4>4. Applications:</h4>
  <ul>
    <li>Population growth, compound interest, radioactive decay, technology growth.</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Example: Compound Interest
Formula: A = P(1 + r/n)^(nt)
P = 5000, r = 0.05, n = 1, t = 2 years
A = 5000(1 + 0.05/1)^(1·2)
A = 5000(1.05)^2
A = 5512.50
  </pre>

  <h3>Key Importance:</h3>
  <ul>
    <li>Exponential functions describe real-world rapid changes.</li>
    <li>Understanding growth/decay helps in finance, biology, and physics.</li>
    <li>Prepares students for logarithmic functions and advanced math applications.</li>
  </ul>
</div>
<div class="border-top border-5 p-3">
  <h2>Lesson 4: Logarithmic Functions</h2>

  <h3>Objective:</h3>
  <ul>
    <li>Understand the definition and properties of logarithmic functions.</li>
    <li>Convert between exponential and logarithmic forms.</li>
    <li>Solve problems involving logarithmic equations.</li>
  </ul>

  <h3>Discussion Points:</h3>

  <h4>1. Definition:</h4>
  <ul>
    <li>A <b>logarithmic function</b> is the inverse of an exponential function.</li>
    <li>General form: y = log<sub>b</sub>(x), where b > 0, b ≠ 1.</li>
    <li>Means: b^y = x.</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Example:
log₂(8) = 3   because 2³ = 8
  </pre>

  <h4>2. Conversion:</h4>
  <ul>
    <li>Exponential ↔ Logarithmic</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Exponential: b^y = x
Logarithmic: log_b(x) = y

Example:
10² = 100  ↔  log₁₀(100) = 2
  </pre>

  <h4>3. Properties of Logarithms:</h4>
  <ul>
    <li>log_b(xy) = log_b(x) + log_b(y)</li>
    <li>log_b(x/y) = log_b(x) – log_b(y)</li>
    <li>log_b(x^n) = n·log_b(x)</li>
    <li>log_b(b) = 1,   log_b(1) = 0</li>
  </ul>

  <h4>4. Solving Logarithmic Equations:</h4>
  <ul>
    <li>Use conversion to exponential form.</li>
    <li>Apply logarithmic properties to simplify expressions.</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Example 1:
Solve log₂(x) = 5
→ 2⁵ = x
→ x = 32

Example 2:
Solve log₃(x – 1) = 4
→ 3⁴ = x – 1
→ x – 1 = 81
→ x = 82
  </pre>

  <h4>5. Graph Characteristics:</h4>
  <ul>
    <li>Domain: x > 0</li>
    <li>Range: all real numbers</li>
    <li>Passes through (1,0)</li>
    <li>Inverse of exponential function’s graph</li>
  </ul>

  <h3>Key Importance:</h3>
  <ul>
    <li>Logarithms are essential in scientific notation, computing, and data analysis.</li>
    <li>They simplify large numbers and exponential growth problems.</li>
    <li>Foundation for logarithmic scales in science (pH, decibels, Richter scale).</li>
  </ul>
</div>
<div class="border-top border-5 p-3">
  <h2>Lesson 5: Sequences and Series</h2>

  <h3>Objective:</h3>
  <ul>
    <li>Define and differentiate sequences and series.</li>
    <li>Understand arithmetic and geometric sequences.</li>
    <li>Apply formulas to solve problems involving series.</li>
  </ul>

  <h3>Discussion Points:</h3>

  <h4>1. Definition:</h4>
  <ul>
    <li>A <b>sequence</b> is an ordered list of numbers that follow a certain rule.</li>
    <li>A <b>series</b> is the sum of the terms of a sequence.</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Sequence: 2, 4, 6, 8, ...
Series: 2 + 4 + 6 + 8 + ...
  </pre>

  <h4>2. Arithmetic Sequence (A.S.):</h4>
  <ul>
    <li>A sequence where each term is obtained by adding a constant difference d.</li>
    <li>General form: aₙ = a₁ + (n – 1)d</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Example:
Find the 10th term of 5, 8, 11, 14, ...

a₁ = 5, d = 3, n = 10
a₁₀ = a₁ + (n – 1)d
a₁₀ = 5 + (10 – 1)(3)
a₁₀ = 5 + 27
a₁₀ = 32
  </pre>

  <h4>3. Arithmetic Series (Sum of A.S.):</h4>
  <ul>
    <li>Formula: Sₙ = (n/2)(a₁ + aₙ)</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Example:
Find the sum of the first 10 terms of 5, 8, 11, ...

a₁ = 5, d = 3, n = 10
a₁₀ = 32
S₁₀ = (10/2)(5 + 32)
S₁₀ = 5 × 37
S₁₀ = 185
  </pre>

  <h4>4. Geometric Sequence (G.S.):</h4>
  <ul>
    <li>A sequence where each term is obtained by multiplying by a constant ratio r.</li>
    <li>General form: aₙ = a₁·r^(n – 1)</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Example:
Find the 6th term of 3, 6, 12, 24, ...

a₁ = 3, r = 2, n = 6
a₆ = 3(2^(6 – 1))
a₆ = 3(32)
a₆ = 96
  </pre>

  <h4>5. Geometric Series (Sum of G.S.):</h4>
  <ul>
    <li>Formula: Sₙ = a₁(1 – rⁿ) / (1 – r), for r ≠ 1</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Example:
Find the sum of the first 5 terms of 3, 6, 12, 24, ...

a₁ = 3, r = 2, n = 5
S₅ = 3(1 – 2⁵) / (1 – 2)
S₅ = 3(1 – 32) / (–1)
S₅ = 3(–31) / (–1)
S₅ = 93
  </pre>

  <h3>Key Importance:</h3>
  <ul>
    <li>Sequences and series help describe patterns in numbers.</li>
    <li>They are applied in finance (interest), science (growth/decay), and daily life.</li>
    <li>Foundation for higher concepts like calculus (infinite series).</li>
  </ul>
</div>
<div class="border-top border-5 p-3">
  <h2>Lesson 6: Permutations and Combinations</h2>

  <h3>Objective:</h3>
  <ul>
    <li>Differentiate between permutations and combinations.</li>
    <li>Learn the formulas and apply them in solving problems.</li>
    <li>Use counting principles to evaluate real-life scenarios.</li>
  </ul>

  <h3>Discussion Points:</h3>

  <h4>1. Definition:</h4>
  <ul>
    <li><b>Permutation:</b> Arrangement of objects where order matters.</li>
    <li><b>Combination:</b> Selection of objects where order does not matter.</li>
  </ul>

  <h4>2. Permutations:</h4>
  <ul>
    <li>Formula: P(n, r) = n! / (n – r)!</li>
    <li>n = total objects, r = chosen objects.</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Example:
How many ways can 4 students be seated in 2 chairs?

n = 4, r = 2
P(4, 2) = 4! / (4 – 2)!
= (4 × 3 × 2 × 1) / (2 × 1)
= 24 / 2
= 12
  </pre>

  <h4>3. Combinations:</h4>
  <ul>
    <li>Formula: C(n, r) = n! / [r!(n – r)!]</li>
    <li>Order does not matter.</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Example:
In how many ways can a committee of 2 be chosen from 4 students?

n = 4, r = 2
C(4, 2) = 4! / [2!(4 – 2)!]
= (4 × 3 × 2 × 1) / (2 × 2 × 1)
= 24 / 4
= 6
  </pre>

  <h4>4. Key Difference:</h4>
  <ul>
    <li>Permutation → order matters (arrangement).</li>
    <li>Combination → order does not matter (selection).</li>
  </ul>

  <h3>Key Importance:</h3>
  <ul>
    <li>Permutations and combinations are vital in probability and statistics.</li>
    <li>Applied in organizing schedules, forming groups, and solving arrangements.</li>
    <li>Foundation for advanced counting principles in higher mathematics.</li>
  </ul>
</div>
<div class="border-top border-5 p-3">
  <h2>Lesson 7: Exponential Equations and Inequalities</h2>

  <h3>Objective:</h3>
  <ul>
    <li>Solve exponential equations using properties of exponents and logarithms.</li>
    <li>Apply exponential inequalities in problem-solving situations.</li>
  </ul>

  <h3>Discussion Points:</h3>

  <h4>1. Exponential Equations:</h4>
  <ul>
    <li>Equations where the unknown variable is in the exponent.</li>
    <li>Solving techniques:
      <ul>
        <li>Express both sides with the same base.</li>
        <li>Apply logarithms if bases cannot be rewritten.</li>
      </ul>
    </li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Example 1:
Solve 2^(x+1) = 16
→ Rewrite 16 as 2^4
→ 2^(x+1) = 2^4
→ x + 1 = 4
→ x = 3
  </pre>

  <pre class="bg-light text-dark p-2 rounded">
Example 2:
Solve 5^x = 100
→ Take log on both sides:
log(5^x) = log(100)
→ x log 5 = log 100
→ x = log 100 / log 5
→ x ≈ 2.86
  </pre>

  <h4>2. Exponential Inequalities:</h4>
  <ul>
    <li>When bases are greater than 1, the inequality preserves the direction.</li>
    <li>When bases are between 0 and 1, the inequality reverses direction.</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Example 3:
Solve 3^x &gt; 27
→ 27 = 3^3
→ 3^x &gt; 3^3
→ x &gt; 3
  </pre>

  <pre class="bg-light text-dark p-2 rounded">
Example 4:
Solve (1/2)^x &lt; 1/8
→ 1/8 = (1/2)^3
→ (1/2)^x &lt; (1/2)^3
→ Since base (1/2) &lt; 1, inequality reverses:
→ x &gt; 3
  </pre>

  <h3>Key Importance:</h3>
  <ul>
    <li>Exponential equations are used in growth, decay, and financial models.</li>
    <li>Logarithms are essential tools for solving equations where the exponent is unknown.</li>
    <li>Inequalities describe real-world conditions, like population growth limits and decay thresholds.</li>
  </ul>
</div>
<div class="border-top border-5 p-3">
  <h2>Lesson 8: Binomial Theorem</h2>

  <h3>Objective:</h3>
  <ul>
    <li>Understand the Binomial Theorem and its application in expanding expressions.</li>
    <li>Learn how to find specific terms in a binomial expansion.</li>
    <li>Apply factorial and combination concepts in solving problems.</li>
  </ul>

  <h3>Discussion Points:</h3>

  <h4>1. Definition:</h4>
  <ul>
    <li>The <b>Binomial Theorem</b> provides a formula for expanding expressions of the form (a + b)<sup>n</sup>.</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
General Form:
(a + b)^n = Σ [C(n, k) · a^(n–k) · b^k], for k = 0 to n
Where C(n, k) = n! / [k!(n – k)!]
  </pre>

  <h4>2. Factorials and Combinations:</h4>
  <ul>
    <li><b>Factorial (n!)</b>: product of all positive integers up to n.</li>
    <li><b>Combination C(n, k)</b>: number of ways to choose k items from n.</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Example:
C(5, 2) = 5! / (2!(5 – 2)!)
= (5 × 4 × 3 × 2 × 1) / (2 × 1 × 3 × 2 × 1)
= 10
  </pre>

  <h4>3. Expansion Example:</h4>
  <ul>
    <li>Apply the theorem to expand a binomial expression.</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
Expand (x + y)^3:

= C(3,0)x^3y^0 + C(3,1)x^2y^1 + C(3,2)x^1y^2 + C(3,3)x^0y^3
= 1·x^3 + 3·x^2y + 3·xy^2 + 1·y^3
= x^3 + 3x^2y + 3xy^2 + y^3
  </pre>

  <h4>4. Finding a Specific Term:</h4>
  <ul>
    <li>The (k + 1)-th term of (a + b)<sup>n</sup> is given by:</li>
  </ul>
  <pre class="bg-light text-dark p-2 rounded">
T_(k+1) = C(n, k) · a^(n–k) · b^k

Example:
Find the 4th term of (2x + 3)^5

Here: n = 5, k = 3
T4 = C(5, 3)(2x)^(5–3)(3)^3
= 10 · (2x)^2 · 27
= 10 · 4x^2 · 27
= 1080x^2
  </pre>

  <h3>Key Importance:</h3>
  <ul>
    <li>Simplifies the expansion of binomial expressions without manual multiplication.</li>
    <li>Important in probability, statistics, and algebraic proofs.</li>
    <li>Foundation for advanced mathematics topics like series and calculus.</li>
  </ul>
</div>
`;
document.getElementById('genmath-lesson').innerHTML = genmathlesson;
/*
7. Logarithmic Equations
8. Applications of Exponential and Logarithmic Functions
*/