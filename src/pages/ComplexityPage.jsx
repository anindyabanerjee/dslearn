import { Link } from 'react-router-dom';
import SectionHeader from '../components/layout/SectionHeader';
import CodeBlock from '../components/shared/CodeBlock';

// ─── Code string constants ───

const codeO1 = `// O(1) — Array access by index
int[] arr = {10, 20, 30, 40, 50};
int value = arr[3]; // Always one step, no matter how big the array

// O(1) — HashMap lookup
Map<String, Integer> map = new HashMap<>();
map.put("Alice", 95);
int score = map.get("Alice"); // Direct hash computation, constant time`;

const codeOLogN = `// O(log n) — Binary Search
public static int binarySearch(int[] sorted, int target) {
    int low = 0, high = sorted.length - 1;

    while (low <= high) {
        int mid = low + (high - low) / 2;  // Avoid overflow

        if (sorted[mid] == target) {
            return mid;            // Found it
        } else if (sorted[mid] < target) {
            low = mid + 1;         // Discard left half
        } else {
            high = mid - 1;        // Discard right half
        }
    }
    return -1; // Not found
}
// For an array of 1,000,000 elements: at most ~20 comparisons!`;

const codeON = `// O(n) — Finding the maximum value in an array
public static int findMax(int[] arr) {
    int max = arr[0];
    for (int i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];   // One comparison per element
        }
    }
    return max;
}
// 1,000 elements → ~1,000 comparisons
// 1,000,000 elements → ~1,000,000 comparisons`;

const codeONLogN = `// O(n log n) — Merge Sort
public static void mergeSort(int[] arr, int left, int right) {
    if (left >= right) return;   // Base case: 0 or 1 element

    int mid = left + (right - left) / 2;
    mergeSort(arr, left, mid);        // Sort left half  — log n levels
    mergeSort(arr, mid + 1, right);   // Sort right half — log n levels
    merge(arr, left, mid, right);     // Merge — O(n) work per level
}

private static void merge(int[] arr, int left, int mid, int right) {
    int[] temp = new int[right - left + 1];
    int i = left, j = mid + 1, k = 0;

    while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) {
            temp[k++] = arr[i++];
        } else {
            temp[k++] = arr[j++];
        }
    }
    while (i <= mid)   temp[k++] = arr[i++];
    while (j <= right) temp[k++] = arr[j++];

    System.arraycopy(temp, 0, arr, left, temp.length);
}`;

const codeON2 = `// O(n²) — Bubble Sort
public static void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {           // Outer loop: n times
        for (int j = 0; j < n - 1 - i; j++) {   // Inner loop: n times
            if (arr[j] > arr[j + 1]) {
                // Swap adjacent elements
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}
// n = 100   → ~5,000 comparisons      ✓ Fine
// n = 10,000 → ~50,000,000 comparisons  ⚠ Slow
// n = 100,000 → ~5,000,000,000          ✗ Impractical`;

const codeO2N = `// O(2^n) — Naive Recursive Fibonacci
// Each call spawns TWO more calls, creating a binary tree of calls
public static long fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);   // Two recursive calls!
}

// Call counts:
// fib(5)  →      15 calls
// fib(10) →     177 calls
// fib(20) →  21,891 calls
// fib(30) → 2,692,537 calls
// fib(50) → 40+ BILLION calls — would take years!

// Fix: Use dynamic programming (memoization) to bring it down to O(n)
public static long fibDP(int n) {
    if (n <= 1) return n;
    long prev2 = 0, prev1 = 1;
    for (int i = 2; i <= n; i++) {
        long current = prev1 + prev2;
        prev2 = prev1;
        prev1 = current;
    }
    return prev1;  // O(n) time, O(1) space
}`;

const codeSpaceO1 = `// O(1) space — In-place swap
public static void swap(int[] arr, int i, int j) {
    int temp = arr[i];   // Just one extra variable
    arr[i] = arr[j];
    arr[j] = temp;
}

// O(1) space — Iterative sum
public static long sum(int[] arr) {
    long total = 0;      // One variable, no matter the array size
    for (int x : arr) {
        total += x;
    }
    return total;
}`;

const codeSpaceOLogN = `// O(log n) space — Quick Sort (balanced partitions)
// Each recursive call uses stack space, and there are
// log n levels of recursion in the best/average case.
public static void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int pivot = partition(arr, low, high);
        quickSort(arr, low, pivot - 1);   // Stack frame 1
        quickSort(arr, pivot + 1, high);  // Stack frame 2
        // At most log n frames on the stack at once (balanced case)
    }
}`;

const codeSpaceON = `// O(n) space — Creating a copy of the array
public static int[] copyArray(int[] original) {
    int[] copy = new int[original.length];  // n extra elements
    System.arraycopy(original, 0, copy, 0, original.length);
    return copy;
}

// O(n) space — HashMap to count frequencies
public static Map<Integer, Integer> countFrequencies(int[] arr) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int x : arr) {
        freq.merge(x, 1, Integer::sum);  // Up to n entries
    }
    return freq;
}

// O(n) space — Merge Sort needs an auxiliary array
// The merge step copies elements into a temp array of size n`;

const codeRule1 = `int x = 5;           // O(1)
int y = x * 2 + 1;   // O(1)
boolean b = x > y;    // O(1)
arr[0] = 42;          // O(1)
// Total: O(1) + O(1) + O(1) + O(1) = O(1)`;

const codeRule2 = `// O(n) — Loop runs n times
for (int i = 0; i < n; i++) {
    sum += arr[i];  // O(1) work per iteration
}
// Total: n × O(1) = O(n)

// Still O(n) — loop runs n/2 times, but we drop the constant
for (int i = 0; i < n; i += 2) {
    sum += arr[i];
}
// Total: (n/2) × O(1) = O(n/2) = O(n)`;

const codeRule3 = `// O(n²) — Nested loops
for (int i = 0; i < n; i++) {         // Runs n times
    for (int j = 0; j < n; j++) {     // Runs n times for EACH i
        matrix[i][j] = i + j;         // O(1) work
    }
}
// Total: n × n × O(1) = O(n²)

// O(n × m) — Different bounds
for (int i = 0; i < n; i++) {         // n times
    for (int j = 0; j < m; j++) {     // m times
        process(i, j);
    }
}
// Total: O(n × m) — not O(n²) unless n == m`;

const codeRule4 = `// Block A: O(n)
for (int i = 0; i < n; i++) {
    doSomething(arr[i]);
}

// Block B: O(n²)
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        doSomethingElse(i, j);
    }
}

// Block C: O(n)
for (int i = 0; i < n; i++) {
    doAnotherThing(arr[i]);
}

// Total: O(n) + O(n²) + O(n) = O(n² + 2n) = O(n²)
// The n² term dominates, so we drop the rest.`;

const codeRule5 = `// Example: Merge Sort recursion tree
//
// Level 0:  1 call,   each does O(n) work  → O(n)
// Level 1:  2 calls,  each does O(n/2)     → O(n)
// Level 2:  4 calls,  each does O(n/4)     → O(n)
//   ...
// Level k:  2^k calls, each does O(n/2^k)  → O(n)
//
// How many levels? log₂(n) levels.
// Total: O(n) work × log₂(n) levels = O(n log n)

// Example: Naive Fibonacci recursion tree
//
//            fib(5)
//           /      \\
//       fib(4)     fib(3)
//       /    \\      /    \\
//   fib(3) fib(2) fib(2) fib(1)
//    ...     ...   ...
//
// Each call spawns 2 children → binary tree of depth n
// Total nodes ≈ 2^n → O(2^n)`;

const codeStringConcat = `// BAD: O(n²) — String concatenation in a loop
String result = "";
for (int i = 0; i < n; i++) {
    result += i;  // Copies entire string each time!
}
// Iteration 1: copies 1 char, Iteration 2: copies 2, ...
// Total copies: 1 + 2 + 3 + ... + n = n(n+1)/2 = O(n²)

// GOOD: O(n) — Use StringBuilder
var sb = new StringBuilder();
for (int i = 0; i < n; i++) {
    sb.append(i);  // Appends in-place, amortized O(1)
}
String result = sb.toString();`;

export default function ComplexityPage() {
  return (
    <section id="complexity" className="topic-section">
      <SectionHeader
        title="Time & Space Complexity"
        subtitle="Understand how algorithms scale — the key to choosing the right tool for the job"
        bgClass="complexity-bg"
      />

      <div className="container">

        {/* ═══════════════ 1. What is Algorithm Complexity? ═══════════════ */}
        <div className="card">
          <h3>1. What is Algorithm Complexity?</h3>
          <p>Algorithm complexity is a way to describe <strong>how an algorithm's resource usage grows</strong> as the input size increases. Instead of measuring exact seconds or bytes, we focus on the <strong>growth rate</strong> — how much more work is needed when the input doubles, triples, or grows to a million.</p>

          <div className="two-col">
            <div className="col-card">
              <h4>Time Complexity</h4>
              <p>Counts the number of <strong>fundamental operations</strong> (comparisons, assignments, arithmetic) an algorithm performs relative to the input size <em>n</em>. It answers: <em>"How much longer does this take as the data grows?"</em></p>
            </div>
            <div className="col-card">
              <h4>Space Complexity</h4>
              <p>Measures the <strong>amount of memory</strong> an algorithm needs relative to the input size <em>n</em>. This includes extra arrays, hash maps, recursion stack frames, and any temporary storage. It answers: <em>"How much more memory does this need as the data grows?"</em></p>
            </div>
          </div>

          <h4>Why Does Complexity Matter?</h4>
          <p>Choosing the right algorithm can mean the difference between a program that finishes in milliseconds and one that takes hours — or never finishes at all. When your input is small (say, 10 items), almost any algorithm works. But when <em>n</em> reaches thousands, millions, or billions, complexity determines whether your solution is practical.</p>

          <h4>Real-World Analogy: The Phone Book</h4>
          <p>Imagine you need to find "Smith" in a phone book with 1,000 pages:</p>
          <ul>
            <li><strong>Linear scan</strong> — Start at page 1 and read every page until you find "Smith." On average, you check 500 pages. If the book doubles to 2,000 pages, you now check ~1,000 pages. This is <strong>O(n)</strong>.</li>
            <li><strong>Binary search</strong> — Open to the middle. "Smith" comes after "M," so discard the first half. Open to the middle of the remaining half. Repeat. For 1,000 pages, you need only ~10 lookups. For 2,000 pages, you need ~11. This is <strong>O(log n)</strong>.</li>
          </ul>
          <p>Same problem, vastly different performance — that is why complexity analysis matters.</p>
        </div>

        {/* ═══════════════ 2. Big O Notation ═══════════════ */}
        <div className="card">
          <h3>2. Big O Notation — The Language of Complexity</h3>
          <p><strong>Big O notation</strong> describes the <strong>upper bound</strong> of an algorithm's growth rate, focusing on the <strong>worst-case scenario</strong>. When we say an algorithm is O(n²), we mean that in the worst case, the number of operations grows proportionally to the square of the input size.</p>

          <h4>The Three Key Rules</h4>
          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <div className="step-content">
                <h4>Drop Constants</h4>
                <p>Constants do not affect the growth rate. Whether you do 2n operations or 100n operations, both grow linearly. So <code>2n → O(n)</code>, <code>5n + 3 → O(n)</code>, and <code>1000 → O(1)</code>.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <div className="step-content">
                <h4>Drop Lower-Order Terms</h4>
                <p>When multiple terms are added, only the <strong>fastest-growing</strong> term matters for large inputs. So <code>n² + n → O(n²)</code>, because when n = 1,000,000, the n² term (10<sup>12</sup>) utterly dominates the n term (10<sup>6</sup>).</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <div className="step-content">
                <h4>Focus on the Dominant Term</h4>
                <p>Combine both rules: <code>3n³ + 2n² + 7n + 4 → O(n³)</code>. We drop the constants (3) and all lower-order terms (2n² + 7n + 4), keeping only the dominant growth factor.</p>
              </div>
            </div>
          </div>

          <h4>Other Asymptotic Notations</h4>
          <div className="two-col">
            <div className="col-card">
              <h4>{'Ω'} (Big Omega) — Best Case</h4>
              <p>Describes the <strong>lower bound</strong>. For example, any comparison-based sort is {'Ω'}(n log n) — you can never sort faster than that in the worst case.</p>
            </div>
            <div className="col-card">
              <h4>{'Θ'} (Big Theta) — Tight Bound</h4>
              <p>Describes the <strong>exact growth rate</strong> when the upper and lower bounds match. If an algorithm is both O(n) and {'Ω'}(n), we say it is {'Θ'}(n). This is the most precise description.</p>
            </div>
          </div>
          <p>In practice, most developers use <strong>Big O</strong> because we usually care about the worst-case guarantee. Throughout this page, we focus on Big O unless stated otherwise.</p>
        </div>

        {/* ═══════════════ 3. Common Time Complexities ═══════════════ */}
        <div className="card">
          <h3>3. Common Time Complexities — From Fast to Slow</h3>
          <p>Here are the most common complexity classes you will encounter, ordered from fastest to slowest growth. Each includes a visual comparison, a real-world analogy, and a Java code example.</p>
        </div>

        {/* ── O(1) ── */}
        <div className="card">
          <h4>a) O(1) — Constant Time</h4>
          <p>The algorithm takes the <strong>same amount of time</strong> regardless of input size. Whether you have 10 items or 10 billion, the operation completes in a fixed number of steps.</p>

          <div className="svg-container">
            <svg viewBox="0 0 500 160">
              <line x1="60" y1="20" x2="60" y2="130" stroke="#334155" strokeWidth="1" />
              <line x1="60" y1="130" x2="480" y2="130" stroke="#334155" strokeWidth="1" />
              <text x="270" y="155" textAnchor="middle" fill="#e2e8f0" fontSize="12">Input size (n)</text>
              <text x="15" y="80" textAnchor="middle" fill="#e2e8f0" fontSize="12" transform="rotate(-90,15,80)">Operations</text>
              <rect x="90" y="50" width="40" height="80" fill="#64b5f6" rx="3" />
              <rect x="160" y="50" width="40" height="80" fill="#64b5f6" rx="3" />
              <rect x="230" y="50" width="40" height="80" fill="#64b5f6" rx="3" />
              <rect x="300" y="50" width="40" height="80" fill="#64b5f6" rx="3" />
              <rect x="370" y="50" width="40" height="80" fill="#64b5f6" rx="3" />
              <text x="110" y="145" textAnchor="middle" fill="#94a3b8" fontSize="10">10</text>
              <text x="180" y="145" textAnchor="middle" fill="#94a3b8" fontSize="10">100</text>
              <text x="250" y="145" textAnchor="middle" fill="#94a3b8" fontSize="10">1K</text>
              <text x="320" y="145" textAnchor="middle" fill="#94a3b8" fontSize="10">10K</text>
              <text x="390" y="145" textAnchor="middle" fill="#94a3b8" fontSize="10">1M</text>
              <text x="250" y="40" textAnchor="middle" fill="#64b5f6" fontSize="13" fontWeight="bold">Same cost every time</text>
            </svg>
          </div>

          <p><strong>Analogy:</strong> Flipping a light switch — it takes the same effort whether the room is tiny or enormous.</p>
          <p><strong>Common examples:</strong> Array access by index, <code>HashMap.get()</code>, push/pop on a stack, checking if a number is even.</p>

          <CodeBlock code={codeO1} language="java" />
        </div>

        {/* ── O(log n) ── */}
        <div className="card">
          <h4>b) O(log n) — Logarithmic Time</h4>
          <p>The algorithm <strong>halves the problem</strong> with each step. Doubling the input only adds one extra step. This is extremely efficient even for massive inputs.</p>

          <div className="svg-container">
            <svg viewBox="0 0 500 180">
              <line x1="60" y1="20" x2="60" y2="140" stroke="#334155" strokeWidth="1" />
              <line x1="60" y1="140" x2="480" y2="140" stroke="#334155" strokeWidth="1" />
              <text x="270" y="170" textAnchor="middle" fill="#e2e8f0" fontSize="12">Input size (n)</text>
              <text x="15" y="80" textAnchor="middle" fill="#e2e8f0" fontSize="12" transform="rotate(-90,15,80)">Steps</text>
              <rect x="90" y="122" width="40" height="18" fill="#81c784" rx="3" />
              <rect x="160" y="104" width="40" height="36" fill="#81c784" rx="3" />
              <rect x="230" y="85" width="40" height="55" fill="#81c784" rx="3" />
              <rect x="300" y="67" width="40" height="73" fill="#81c784" rx="3" />
              <rect x="370" y="30" width="40" height="110" fill="#81c784" rx="3" />
              <text x="110" y="118" textAnchor="middle" fill="#e2e8f0" fontSize="10">~3</text>
              <text x="180" y="100" textAnchor="middle" fill="#e2e8f0" fontSize="10">~7</text>
              <text x="250" y="81" textAnchor="middle" fill="#e2e8f0" fontSize="10">~10</text>
              <text x="320" y="63" textAnchor="middle" fill="#e2e8f0" fontSize="10">~13</text>
              <text x="390" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="10">~20</text>
              <text x="110" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">10</text>
              <text x="180" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">100</text>
              <text x="250" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">1K</text>
              <text x="320" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">10K</text>
              <text x="390" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">1M</text>
            </svg>
          </div>

          <p><strong>Analogy:</strong> Finding a word in a dictionary — you open to the middle, decide if your word comes before or after, then repeat with the remaining half. Each step cuts the search space in half.</p>
          <p><strong>Why log n?</strong> If you start with <em>n</em> items and halve each time, you reach 1 item after log<sub>2</sub>(n) steps. For n = 1,000,000 that is only ~20 steps.</p>
          <p><strong>Common examples:</strong> Binary search, balanced BST lookup, finding an element in a sorted array.</p>

          <CodeBlock code={codeOLogN} language="java" />
        </div>

        {/* ── O(n) ── */}
        <div className="card">
          <h4>c) O(n) — Linear Time</h4>
          <p>The algorithm examines <strong>every element once</strong>. If the input doubles, the work doubles. This is the best you can do when you need to look at all the data.</p>

          <div className="svg-container">
            <svg viewBox="0 0 500 180">
              <line x1="60" y1="20" x2="60" y2="140" stroke="#334155" strokeWidth="1" />
              <line x1="60" y1="140" x2="480" y2="140" stroke="#334155" strokeWidth="1" />
              <text x="270" y="170" textAnchor="middle" fill="#e2e8f0" fontSize="12">Input size (n)</text>
              <text x="15" y="80" textAnchor="middle" fill="#e2e8f0" fontSize="12" transform="rotate(-90,15,80)">Operations</text>
              <rect x="90" y="139" width="40" height="1" fill="#ff7043" rx="3" />
              <rect x="160" y="129" width="40" height="11" fill="#ff7043" rx="3" />
              <rect x="230" y="30" width="40" height="110" fill="#ff7043" rx="3" />
              <text x="110" y="135" textAnchor="middle" fill="#e2e8f0" fontSize="10">10</text>
              <text x="180" y="125" textAnchor="middle" fill="#e2e8f0" fontSize="10">100</text>
              <text x="250" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="10">1K</text>
              <text x="320" y="80" textAnchor="middle" fill="#ff7043" fontSize="11">10K</text>
              <text x="320" y="95" textAnchor="middle" fill="#94a3b8" fontSize="10">10x more</text>
              <text x="400" y="80" textAnchor="middle" fill="#ff7043" fontSize="11">1M</text>
              <text x="400" y="95" textAnchor="middle" fill="#94a3b8" fontSize="10">off the chart!</text>
              <text x="110" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">10</text>
              <text x="180" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">100</text>
              <text x="250" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">1K</text>
              <text x="320" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">10K</text>
              <text x="400" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">1M</text>
            </svg>
          </div>

          <p><strong>Analogy:</strong> Reading every page of a book — twice the pages means twice the reading time. There is no shortcut when you must examine everything.</p>
          <p><strong>Common examples:</strong> Linear search, finding max/min, summing all elements, iterating through a linked list.</p>

          <CodeBlock code={codeON} language="java" />
        </div>

        {/* ── O(n log n) ── */}
        <div className="card">
          <h4>d) O(n log n) — Linearithmic Time</h4>
          <p>The algorithm does <strong>O(n) work at each of O(log n) levels</strong>. This is the sweet spot for efficient sorting — you cannot sort faster with comparison-based methods.</p>

          <div className="svg-container">
            <svg viewBox="0 0 500 180">
              <line x1="60" y1="20" x2="60" y2="140" stroke="#334155" strokeWidth="1" />
              <line x1="60" y1="140" x2="480" y2="140" stroke="#334155" strokeWidth="1" />
              <text x="270" y="170" textAnchor="middle" fill="#e2e8f0" fontSize="12">Input size (n)</text>
              <text x="15" y="80" textAnchor="middle" fill="#e2e8f0" fontSize="12" transform="rotate(-90,15,80)">Operations</text>
              <rect x="100" y="139" width="50" height="1" fill="#ffd54f" rx="3" />
              <rect x="210" y="133" width="50" height="7" fill="#ffd54f" rx="3" />
              <rect x="320" y="30" width="50" height="110" fill="#ffd54f" rx="3" />
              <text x="125" y="135" textAnchor="middle" fill="#e2e8f0" fontSize="10">33</text>
              <text x="235" y="129" textAnchor="middle" fill="#e2e8f0" fontSize="10">664</text>
              <text x="345" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="10">9,966</text>
              <text x="125" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">n=10</text>
              <text x="235" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">n=100</text>
              <text x="345" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">n=1000</text>
            </svg>
          </div>

          <p><strong>Analogy:</strong> Sorting a deck of cards by repeatedly splitting it in half, sorting each half, then merging them back together. You split log n times, and each merge takes n work.</p>
          <p><strong>Common examples:</strong> Merge Sort, Quick Sort (average case), Java's <code>Arrays.sort()</code>, heap sort.</p>

          <CodeBlock code={codeONLogN} language="java" />
        </div>

        {/* ── O(n²) ── */}
        <div className="card">
          <h4>e) O(n²) — Quadratic Time</h4>
          <p>The algorithm uses <strong>nested loops</strong> where each element is compared with every other element. Doubling the input makes the work <strong>four times</strong> greater.</p>

          <div className="svg-container">
            <svg viewBox="0 0 500 180">
              <line x1="60" y1="20" x2="60" y2="140" stroke="#334155" strokeWidth="1" />
              <line x1="60" y1="140" x2="480" y2="140" stroke="#334155" strokeWidth="1" />
              <text x="270" y="170" textAnchor="middle" fill="#e2e8f0" fontSize="12">Input size (n)</text>
              <text x="15" y="80" textAnchor="middle" fill="#e2e8f0" fontSize="12" transform="rotate(-90,15,80)">Operations</text>
              <rect x="90" y="136" width="40" height="4" fill="#ab47bc" rx="3" />
              <rect x="170" y="122" width="40" height="18" fill="#ab47bc" rx="3" />
              <rect x="250" y="100" width="40" height="40" fill="#ab47bc" rx="3" />
              <rect x="330" y="30" width="40" height="110" fill="#ab47bc" rx="3" />
              <text x="110" y="132" textAnchor="middle" fill="#e2e8f0" fontSize="10">100</text>
              <text x="190" y="118" textAnchor="middle" fill="#e2e8f0" fontSize="10">400</text>
              <text x="270" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="10">900</text>
              <text x="350" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="10">2,500</text>
              <text x="110" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">n=10</text>
              <text x="190" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">n=20</text>
              <text x="270" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">n=30</text>
              <text x="350" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">n=50</text>
            </svg>
          </div>

          <p><strong>Analogy:</strong> Everyone in a room shaking hands with every other person. With 10 people that is 45 handshakes; with 100 people it is 4,950. The number of pairs grows as n².</p>
          <p><strong>Common examples:</strong> Bubble Sort, Selection Sort, Insertion Sort (worst case), comparing all pairs.</p>
          <p><strong>Warning:</strong> Becomes impractical for n {'>'} ~10,000. At n = 100,000, you are looking at 10 billion operations.</p>

          <CodeBlock code={codeON2} language="java" />
        </div>

        {/* ── O(2^n) ── */}
        <div className="card">
          <h4>f) O(2<sup>n</sup>) — Exponential Time</h4>
          <p>The work <strong>doubles</strong> with every additional input element. These algorithms explore all possible combinations and become astronomically slow even for moderate inputs.</p>

          <div className="svg-container">
            <svg viewBox="0 0 500 180">
              <line x1="60" y1="20" x2="60" y2="140" stroke="#334155" strokeWidth="1" />
              <line x1="60" y1="140" x2="480" y2="140" stroke="#334155" strokeWidth="1" />
              <text x="270" y="170" textAnchor="middle" fill="#e2e8f0" fontSize="12">Input size (n)</text>
              <text x="15" y="80" textAnchor="middle" fill="#e2e8f0" fontSize="12" transform="rotate(-90,15,80)">Operations</text>
              <rect x="90" y="139" width="40" height="1" fill="#ef5350" rx="3" />
              <rect x="180" y="136" width="40" height="4" fill="#ef5350" rx="3" />
              <rect x="270" y="100" width="40" height="40" fill="#ef5350" rx="3" />
              <rect x="360" y="30" width="40" height="110" fill="#ef5350" rx="3" />
              <text x="110" y="135" textAnchor="middle" fill="#e2e8f0" fontSize="10">32</text>
              <text x="200" y="132" textAnchor="middle" fill="#e2e8f0" fontSize="10">1,024</text>
              <text x="290" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="10">32K</text>
              <text x="380" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="10">1M+</text>
              <text x="110" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">n=5</text>
              <text x="200" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">n=10</text>
              <text x="290" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">n=15</text>
              <text x="380" y="155" textAnchor="middle" fill="#94a3b8" fontSize="10">n=20</text>
            </svg>
          </div>

          <p><strong>Analogy:</strong> Trying every possible combination on a lock. A 5-digit binary lock has 2<sup>5</sup> = 32 combos. A 20-digit lock has 2<sup>20</sup> = 1,048,576. A 50-digit lock has 2<sup>50</sup> — over a quadrillion combinations.</p>
          <p><strong>Common examples:</strong> Naive recursive Fibonacci, generating all subsets (power set), brute-force password cracking.</p>
          <p><strong>Warning:</strong> fib(30) makes over 1 billion recursive calls. fib(50) would take years on modern hardware.</p>

          <CodeBlock code={codeO2N} language="java" />
        </div>

        {/* ── O(n!) ── */}
        <div className="card">
          <h4>g) O(n!) — Factorial Time</h4>
          <p>The algorithm generates <strong>every possible arrangement</strong> (permutation) of the input. Factorial growth is even faster than exponential — 20! is already 2.4 quintillion.</p>

          <p><strong>Analogy:</strong> Trying every possible ordering of a deck of cards. With 5 cards, there are 120 arrangements. With 10 cards, there are 3,628,800. With 20 cards, there are 2,432,902,008,176,640,000.</p>
          <p><strong>Common examples:</strong> Generating all permutations, brute-force Travelling Salesman Problem (TSP).</p>
          <p><strong>Warning:</strong> n = 12 produces 479 million permutations. n = 20 is completely impractical on any computer.</p>

          <div className="complexity-table">
            <table className="table table-dark table-striped table-bordered">
              <thead><tr><th>n</th><th>n!</th><th>Feasible?</th></tr></thead>
              <tbody>
                <tr><td>5</td><td>120</td><td>Instant</td></tr>
                <tr><td>10</td><td>3,628,800</td><td>Seconds</td></tr>
                <tr><td>15</td><td>1,307,674,368,000</td><td>Hours to days</td></tr>
                <tr><td>20</td><td>2.4 {'×'} 10<sup>18</sup></td><td>Impossible</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ═══════════════ 4. Growth Rate Comparison Chart ═══════════════ */}
        <div className="card">
          <h3>4. Growth Rate Comparison — All on One Chart</h3>
          <p>This chart shows how each complexity class scales as input size grows from 1 to 50. Notice how the slower classes quickly shoot off the chart.</p>

          <div className="svg-container">
            <svg viewBox="0 0 700 420">
              <defs>
                <clipPath id="chartClip">
                  <rect x="80" y="20" width="540" height="320" />
                </clipPath>
              </defs>

              {/* Axes */}
              <line x1="80" y1="20" x2="80" y2="340" stroke="#334155" strokeWidth="1.5" />
              <line x1="80" y1="340" x2="620" y2="340" stroke="#334155" strokeWidth="1.5" />

              {/* Grid lines (horizontal) */}
              <line x1="80" y1="260" x2="620" y2="260" stroke="#334155" strokeWidth="0.5" strokeDasharray="4" />
              <line x1="80" y1="180" x2="620" y2="180" stroke="#334155" strokeWidth="0.5" strokeDasharray="4" />
              <line x1="80" y1="100" x2="620" y2="100" stroke="#334155" strokeWidth="0.5" strokeDasharray="4" />

              {/* Axis labels */}
              <text x="350" y="375" textAnchor="middle" fill="#e2e8f0" fontSize="13">Input size (n)</text>
              <text x="25" y="180" textAnchor="middle" fill="#e2e8f0" fontSize="13" transform="rotate(-90,25,180)">Operations</text>

              {/* X ticks */}
              <text x="80" y="358" textAnchor="middle" fill="#94a3b8" fontSize="10">0</text>
              <text x="188" y="358" textAnchor="middle" fill="#94a3b8" fontSize="10">10</text>
              <text x="296" y="358" textAnchor="middle" fill="#94a3b8" fontSize="10">20</text>
              <text x="404" y="358" textAnchor="middle" fill="#94a3b8" fontSize="10">30</text>
              <text x="512" y="358" textAnchor="middle" fill="#94a3b8" fontSize="10">40</text>
              <text x="620" y="358" textAnchor="middle" fill="#94a3b8" fontSize="10">50</text>

              {/* Y ticks */}
              <text x="72" y="344" textAnchor="end" fill="#94a3b8" fontSize="10">0</text>
              <text x="72" y="264" textAnchor="end" fill="#94a3b8" fontSize="10">625</text>
              <text x="72" y="184" textAnchor="end" fill="#94a3b8" fontSize="10">1250</text>
              <text x="72" y="104" textAnchor="end" fill="#94a3b8" fontSize="10">1875</text>
              <text x="72" y="24" textAnchor="end" fill="#94a3b8" fontSize="10">2500</text>

              <g clipPath="url(#chartClip)">
                {/* O(1): flat line */}
                <polyline fill="none" stroke="#64b5f6" strokeWidth="2.5"
                  points="80,340 188,340 296,340 404,340 512,340 620,340" />

                {/* O(log n) */}
                <polyline fill="none" stroke="#81c784" strokeWidth="2.5"
                  points="80,340 188,340 296,339 404,339 512,339 620,339" />

                {/* O(n) */}
                <polyline fill="none" stroke="#ff7043" strokeWidth="2.5"
                  points="80,340 188,339 296,337 404,336 512,335 620,334" />

                {/* O(n log n) */}
                <polyline fill="none" stroke="#ffd54f" strokeWidth="2.5"
                  points="80,340 188,340 296,329 404,321 512,313 620,304" />

                {/* O(n²) */}
                <polyline fill="none" stroke="#ab47bc" strokeWidth="2.5"
                  points="80,340 188,327 296,289 404,225 512,135 620,20" />

                {/* O(2^n) */}
                <polyline fill="none" stroke="#ef5350" strokeWidth="2.5" strokeDasharray="6,3"
                  points="80,340 134,339 188,209 199,140 210,20" />
              </g>

              {/* Legend */}
              <rect x="80" y="388" width="540" height="28" rx="4" fill="#1e293b" stroke="#334155" strokeWidth="1" />
              <line x1="92" y1="402" x2="112" y2="402" stroke="#64b5f6" strokeWidth="2.5" />
              <text x="117" y="406" fill="#e2e8f0" fontSize="10">O(1)</text>
              <line x1="152" y1="402" x2="172" y2="402" stroke="#81c784" strokeWidth="2.5" />
              <text x="177" y="406" fill="#e2e8f0" fontSize="10">O(log n)</text>
              <line x1="232" y1="402" x2="252" y2="402" stroke="#ff7043" strokeWidth="2.5" />
              <text x="257" y="406" fill="#e2e8f0" fontSize="10">O(n)</text>
              <line x1="292" y1="402" x2="312" y2="402" stroke="#ffd54f" strokeWidth="2.5" />
              <text x="317" y="406" fill="#e2e8f0" fontSize="10">O(n log n)</text>
              <line x1="387" y1="402" x2="407" y2="402" stroke="#ab47bc" strokeWidth="2.5" />
              <text x="412" y="406" fill="#e2e8f0" fontSize="10">O(n²)</text>
              <line x1="452" y1="402" x2="472" y2="402" stroke="#ef5350" strokeWidth="2.5" strokeDasharray="6,3" />
              <text x="477" y="406" fill="#e2e8f0" fontSize="10">O(2&#x207F;)</text>
            </svg>
          </div>
          <p>Notice how O(1), O(log n), and O(n) are almost flat compared to O(n²). And O(2<sup>n</sup>) rockets off the chart before n even reaches 15. This is why choosing the right algorithm matters so much.</p>
        </div>

        {/* ═══════════════ 5. Complexity of Our Data Structures ═══════════════ */}
        <div className="card">
          <h3>5. Time Complexity of Our Data Structures</h3>
          <p>Here is a summary of the complexities for the algorithms and data structures covered on this site. Click the links to revisit each topic page.</p>

          <div className="complexity-table">
            <table className="table table-dark table-striped table-bordered">
              <thead>
                <tr>
                  <th>Algorithm / Operation</th>
                  <th>Best Case</th>
                  <th>Average Case</th>
                  <th>Worst Case</th>
                  <th>Space</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><Link to="/quicksort" style={{ color: '#64b5f6' }}>Quick Sort</Link></td>
                  <td>O(n log n)</td>
                  <td>O(n log n)</td>
                  <td>O(n²)</td>
                  <td>O(log n)</td>
                </tr>
                <tr>
                  <td>Merge Sort</td>
                  <td>O(n log n)</td>
                  <td>O(n log n)</td>
                  <td>O(n log n)</td>
                  <td>O(n)</td>
                </tr>
                <tr>
                  <td><Link to="/graph" style={{ color: '#81c784' }}>Graph BFS</Link></td>
                  <td>O(V + E)</td>
                  <td>O(V + E)</td>
                  <td>O(V + E)</td>
                  <td>O(V)</td>
                </tr>
                <tr>
                  <td><Link to="/graph" style={{ color: '#81c784' }}>Graph DFS</Link></td>
                  <td>O(V + E)</td>
                  <td>O(V + E)</td>
                  <td>O(V + E)</td>
                  <td>O(V)</td>
                </tr>
                <tr>
                  <td><Link to="/tree" style={{ color: '#ff7043' }}>BST Search</Link></td>
                  <td>O(1)</td>
                  <td>O(log n)</td>
                  <td>O(n)</td>
                  <td>O(1)</td>
                </tr>
                <tr>
                  <td><Link to="/tree" style={{ color: '#ff7043' }}>BST Insert</Link></td>
                  <td>O(1)</td>
                  <td>O(log n)</td>
                  <td>O(n)</td>
                  <td>O(1)</td>
                </tr>
                <tr>
                  <td><Link to="/tree" style={{ color: '#ff7043' }}>BST Delete</Link></td>
                  <td>O(log n)</td>
                  <td>O(log n)</td>
                  <td>O(n)</td>
                  <td>O(1)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p><strong>V</strong> = number of vertices, <strong>E</strong> = number of edges, <strong>n</strong> = number of elements. BST worst case occurs when the tree degenerates into a linked list (all nodes on one side).</p>
        </div>

        {/* ═══════════════ 6. Space Complexity ═══════════════ */}
        <div className="card">
          <h3>6. Space Complexity — In Detail</h3>
          <p>Space complexity measures the <strong>total memory</strong> an algorithm uses relative to the input size. This includes:</p>
          <ul>
            <li><strong>Variables</strong> — integers, booleans, pointers</li>
            <li><strong>Data structures</strong> — arrays, hash maps, queues created during execution</li>
            <li><strong>Recursion stack</strong> — each recursive call adds a frame to the call stack</li>
            <li><strong>Input storage</strong> — the space taken by the input itself</li>
          </ul>

          <h4>Auxiliary Space vs. Total Space</h4>
          <div className="two-col">
            <div className="col-card">
              <h4>Auxiliary Space</h4>
              <p>The <strong>extra memory</strong> used beyond the input. This is what people usually mean when they say "space complexity." An in-place sort that only uses a few temp variables has O(1) auxiliary space.</p>
            </div>
            <div className="col-card">
              <h4>Total Space</h4>
              <p>Auxiliary space <strong>plus</strong> the space taken by the input. For an algorithm that takes an array of n elements, the total space is at least O(n) for the input, plus whatever extra space is needed.</p>
            </div>
          </div>

          <h4>Common Space Complexities with Examples</h4>

          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <div className="step-content">
                <h4>O(1) Space — Constant</h4>
                <p>Uses only a fixed number of variables, regardless of input size. No extra arrays or data structures.</p>
                <CodeBlock code={codeSpaceO1} language="java" />
              </div>
            </div>

            <div className="step">
              <div className="step-num">2</div>
              <div className="step-content">
                <h4>O(log n) Space — Logarithmic</h4>
                <p>Typically from recursion that halves the problem each time. Each recursive call adds one stack frame, and there are log n levels of recursion.</p>
                <CodeBlock code={codeSpaceOLogN} language="java" />
              </div>
            </div>

            <div className="step">
              <div className="step-num">3</div>
              <div className="step-content">
                <h4>O(n) Space — Linear</h4>
                <p>Creates a new data structure proportional to the input size: a copy of an array, a HashMap with n entries, or the auxiliary array in Merge Sort.</p>
                <CodeBlock code={codeSpaceON} language="java" />
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════ 7. How to Analyze Complexity ═══════════════ */}
        <div className="card">
          <h3>7. How to Analyze Complexity — Step by Step Guide</h3>
          <p>Follow these five rules to determine the time complexity of any code:</p>

          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <div className="step-content">
                <h4>Rule 1: Simple Statements = O(1)</h4>
                <p>Assignments, arithmetic, comparisons, array access, and return statements all take constant time.</p>
                <CodeBlock code={codeRule1} language="java" />
              </div>
            </div>

            <div className="step">
              <div className="step-num">2</div>
              <div className="step-content">
                <h4>Rule 2: Single Loop = O(n)</h4>
                <p>A loop that runs <em>n</em> times, with O(1) work inside, is O(n). If the loop runs <em>n/2</em> times, it is still O(n) because we drop constants.</p>
                <CodeBlock code={codeRule2} language="java" />
              </div>
            </div>

            <div className="step">
              <div className="step-num">3</div>
              <div className="step-content">
                <h4>Rule 3: Nested Loops = Multiply</h4>
                <p>When loops are nested, multiply their iterations. An outer loop of <em>n</em> and an inner loop of <em>n</em> gives n {'×'} n = O(n²).</p>
                <CodeBlock code={codeRule3} language="java" />
              </div>
            </div>

            <div className="step">
              <div className="step-num">4</div>
              <div className="step-content">
                <h4>Rule 4: Sequential Blocks = Add, Keep Dominant</h4>
                <p>When code blocks run one after another, add their complexities, then keep only the dominant term.</p>
                <CodeBlock code={codeRule4} language="java" />
              </div>
            </div>

            <div className="step">
              <div className="step-num">5</div>
              <div className="step-content">
                <h4>Rule 5: Recursive Calls = Draw the Recursion Tree</h4>
                <p>For recursive algorithms, draw the tree of calls. Count the total nodes (calls) across all levels. Multiply calls per level by work per call.</p>
                <CodeBlock code={codeRule5} language="java" />
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════ 8. Common Pitfalls & Tips ═══════════════ */}
        <div className="card">
          <h3>8. Common Pitfalls & Tips</h3>

          <div className="steps">
            <div className="step">
              <div className="step-num">!</div>
              <div className="step-content">
                <h4>Amortized Analysis — ArrayList Resize</h4>
                <p>An <code>ArrayList.add()</code> is usually O(1), but occasionally the internal array must be resized (doubled), which copies all elements in O(n). However, this resize happens so rarely that <strong>averaged over many operations</strong>, each add is still O(1) amortized. Think of it like paying a small tax on each insert to cover the occasional expensive resize.</p>
              </div>
            </div>

            <div className="step">
              <div className="step-num">!</div>
              <div className="step-content">
                <h4>Best vs. Worst vs. Average Matters</h4>
                <p>Quick Sort is O(n log n) on average but O(n²) in the worst case (already sorted input with bad pivot). When choosing an algorithm, consider which case you are likely to encounter. For critical systems, worst-case guarantees (like Merge Sort's O(n log n)) may be preferred.</p>
              </div>
            </div>

            <div className="step">
              <div className="step-num">!</div>
              <div className="step-content">
                <h4>Hidden Loops — String Concatenation Trap</h4>
                <p>Concatenating strings in a loop looks like O(n), but in Java, each <code>str += something</code> creates a <strong>new String</strong> and copies all previous characters. This turns a seemingly O(n) loop into O(n²).</p>
                <CodeBlock code={codeStringConcat} language="java" />
              </div>
            </div>

            <div className="step">
              <div className="step-num">!</div>
              <div className="step-content">
                <h4>Space from Recursion Stack</h4>
                <p>Every recursive call uses stack memory. A recursion that goes <em>n</em> levels deep (like naive DFS on a linked list) uses O(n) stack space. A balanced divide-and-conquer recursion (like Quick Sort with good pivots) uses O(log n) stack space. Always consider whether deep recursion might cause a <code>StackOverflowError</code>.</p>
              </div>
            </div>

            <div className="step">
              <div className="step-num">!</div>
              <div className="step-content">
                <h4>Hash Collisions — O(1) Average, O(n) Worst</h4>
                <p><code>HashMap</code> operations (get, put, containsKey) are O(1) on average because the hash function distributes keys evenly across buckets. But if many keys hash to the same bucket, lookups degrade to O(n) — every key in that bucket must be checked. Java 8+ mitigates this by converting long chains to balanced trees (O(log n) worst case), but choosing a good hash function is still important.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Page Nav */}
        <div className="page-nav">
          <Link to="/tree" className="btn btn-outline-light btn-sm">&larr; Trees</Link>
          <Link to="/exercises" className="btn btn-primary btn-sm">Exercises &rarr;</Link>
        </div>
      </div>
    </section>
  );
}
