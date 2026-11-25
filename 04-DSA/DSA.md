# Data Structures & Algorithms Mastery — JavaScript

**Roadmap version:** 1.0  |  **Prepared:** 24 November 2026  |  **Language:** JavaScript
**Target:** 273 substantive questions across Job-Ready, Advanced Interview and Specialist levels.

> This is a long-term DSA track to start after the JavaScript Q1–Q520 mastery track. It is designed for progressive interview preparation, not as a promise or guarantee of selection at any particular company.

## How to use this roadmap

- Solve in order. Do not start with Hard problems before understanding the pattern and its invariants.
- For every problem: clarify inputs/constraints, state a brute-force idea, optimize, code, test edge cases, then explain time and space complexity.
- A question is not mastered because you saw the solution. Close it, re-implement independently and revisit it after 1, 3, 7 and 14 days if needed.
- Use JavaScript consistently. Know `Map`, `Set`, arrays, typed arrays, `Number`, `BigInt`, recursion limits and comparator behavior.
- Use a custom heap/priority queue and deque implementation when required; JavaScript does not provide built-in standard Heap, PriorityQueue, Deque or sorted TreeMap/TreeSet collections.
- Difficulty labels are relative: Easy, Medium, Hard, Advanced. Some advanced topics are specialist enrichment, not fresher prerequisites.

## Three preparation levels

| Level | Questions | Goal |
|---|---:|---|
| Level 1 — Job Ready | Q001–Q180 | Core patterns and common Easy/Medium interview problems; establish a solid baseline. |
| Level 2 — Advanced Interviews | Q181–Q253 | Harder patterns, deeper graph/DP/string work and design-style data structures. |
| Level 3 — Specialist | Q254–Q273 | Range-query structures, flow, geometry, complexity and selected specialist algorithms. |

**Important:** Q001–Q180 is a target range, not a guarantee that 180 questions alone are enough for every interview. Readiness depends on independent solving, revision, timed practice and communication.

## JavaScript-specific rules to remember

1. `Array.prototype.sort()` sorts lexicographically by default. Numeric sorting needs a comparator such as `(a, b) => a - b`.
2. JavaScript bitwise operators on `Number` coerce to signed 32-bit integers. Use `BigInt` bitwise operators for larger integer bitmasks; do not mix `BigInt` and `Number` arithmetic.
3. JavaScript has no built-in binary heap, priority queue, deque or ordered TreeMap/TreeSet. Implement them or use a carefully selected library; understand the underlying operation costs either way.
4. `Map` preserves insertion order; it is not a sorted map. A balanced BST/treap or a suitable library is needed for sorted-key operations.
5. Avoid using `Array.shift()` as the core of a high-performance queue because it may require moving array elements. Use a head index or a circular buffer.
6. Understand reference identity in linked lists and trees. Online judges commonly provide `ListNode` and `TreeNode` objects; compare node references when asked for node intersection, not only node values.
7. `Number.MAX_SAFE_INTEGER` matters for exact integer arithmetic. Use `BigInt` where constraints exceed safe integer range, while accounting for API and serialization limitations.

## The question checklist

### Phase 0 — DSA Foundations & JavaScript-Specific Setup

- [ ] **Q001** [L1] **Easy:** Explain Big-O using constant, logarithmic, linear, linearithmic, quadratic and exponential examples.  
  *Expected skill:* Asymptotic growth.
- [ ] **Q002** [L1] **Easy:** Analyze the time and auxiliary-space complexity of a loop, nested loops and a loop that repeatedly halves its input.  
  *Expected skill:* Complexity analysis.
- [ ] **Q003** [L1] **Easy:** Show why JavaScript `[10, 2, 1].sort()` does not numerically sort; implement the correct ascending and descending comparators.  
  *Expected skill:* JavaScript sort semantics.
- [ ] **Q004** [L1] **Medium:** Compare the expected lookup, insertion, deletion and iteration costs of Array, Object, Map and Set for common DSA tasks.  
  *Expected skill:* Choosing JS collections.
- [ ] **Q005** [L1] **Medium:** Demonstrate `Number.MAX_SAFE_INTEGER`, precision loss and when `BigInt` is necessary; explain why BigInt cannot be mixed with Number arithmetic.  
  *Expected skill:* Numeric correctness.
- [ ] **Q006** [L1] **Easy:** Implement the `ListNode` and `TreeNode` classes/functions commonly used by coding platforms, and convert sample input into these structures.  
  *Expected skill:* Interview data formats.
- [ ] **Q007** [L1] **Easy:** Given input constraints, estimate whether O(n²), O(n log n), O(n) or O(log n) is practical.  
  *Expected skill:* Constraint analysis.
- [ ] **Q008** [L1] **Medium:** For a problem of your choice, write brute force first, identify bottlenecks, propose an optimized approach and compare both complexities.  
  *Expected skill:* Optimization workflow.

### Phase 1 — Arrays & Strings

- [ ] **Q009** [L1] **Easy:** Find the minimum and maximum values in one traversal without sorting.  
  *Expected skill:* Linear scan.
- [ ] **Q010** [L1] **Easy:** Reverse an array in place using two pointers.  
  *Expected skill:* In-place mutation.
- [ ] **Q011** [L1] **Easy:** Rotate an array left and right by k positions using an in-place strategy.  
  *Expected skill:* Array rotation.
- [ ] **Q012** [L1] **Easy:** Move all zeroes to the end while preserving the relative order of non-zero values.  
  *Expected skill:* Stable in-place partition.
- [ ] **Q013** [L1] **Medium:** Find the missing number from a range of 0 through n using at least two approaches.  
  *Expected skill:* Index arithmetic and XOR.
- [ ] **Q014** [L1] **Medium:** Find the duplicate and missing values in an array under stated constraints.  
  *Expected skill:* Array invariants.
- [ ] **Q015** [L1] **Medium:** Apply the Cyclic Sort pattern to place values in their correct index positions and solve a missing-number variant.  
  *Expected skill:* Cyclic Sort.
- [ ] **Q016** [L1] **Medium:** Find the maximum sum of a contiguous subarray using Kadane's algorithm, including all-negative input.  
  *Expected skill:* Kadane's algorithm.
- [ ] **Q017** [L1] **Medium:** Build prefix-sum and suffix-sum arrays, then answer multiple range-sum queries.  
  *Expected skill:* Prefix and suffix sums.
- [ ] **Q018** [L1] **Medium:** Apply a difference array to process many range increment updates efficiently.  
  *Expected skill:* Difference arrays.
- [ ] **Q019** [L1] **Easy:** Check whether a string is a palindrome while ignoring the specified case and non-alphanumeric characters.  
  *Expected skill:* String normalization.
- [ ] **Q020** [L1] **Easy:** Determine whether two strings are anagrams using a frequency-counting approach.  
  *Expected skill:* Character frequency.
- [ ] **Q021** [L1] **Medium:** Find the longest common prefix among an array of strings.  
  *Expected skill:* String scanning.
- [ ] **Q022** [L1] **Medium:** Find the longest palindromic substring using an expand-around-center approach.  
  *Expected skill:* String expansion.
- [ ] **Q023** [L1] **Medium:** Rotate a square matrix by 90 degrees in place and explain the transpose/reverse operations.  
  *Expected skill:* 2D arrays and matrix transforms.

### Phase 2 — Hashing, Maps & Sets

- [ ] **Q024** [L1] **Easy:** Solve Two Sum using a Map and explain why it improves on nested loops.  
  *Expected skill:* Hash map lookup.
- [ ] **Q025** [L1] **Easy:** Count the frequency of each value and return the most frequent value with a defined tie rule.  
  *Expected skill:* Frequency map.
- [ ] **Q026** [L1] **Medium:** Group a list of words into anagram groups.  
  *Expected skill:* Canonical keys and hashing.
- [ ] **Q027** [L1] **Medium:** Find the longest consecutive sequence in an unsorted array in expected O(n) time.  
  *Expected skill:* Hash Set.
- [ ] **Q028** [L1] **Medium:** Count subarrays whose sum equals k using prefix sums and a frequency Map.  
  *Expected skill:* Prefix sum + hashing.
- [ ] **Q029** [L1] **Medium:** Find the number of distinct elements in every window of size k.  
  *Expected skill:* Sliding frequency map.
- [ ] **Q030** [L1] **Medium:** Find the first repeated and first unique element while preserving original order.  
  *Expected skill:* Map and Set ordering.
- [ ] **Q031** [L1] **Medium:** Find the intersection and union of two arrays, handling duplicates according to a stated rule.  
  *Expected skill:* Set operations.
- [ ] **Q032** [L1] **Hard:** Design a randomized set supporting insert, delete and get-random in expected O(1) time.  
  *Expected skill:* Array + Map indexing.
- [ ] **Q033** [L1] **Hard:** Explain hash collisions and implement a small educational hash table with buckets and collision handling.  
  *Expected skill:* Hash table internals.

### Phase 3 — Two Pointers & Sliding Window

- [ ] **Q034** [L1] **Easy:** Check whether a sorted array contains a pair with a target sum.  
  *Expected skill:* Opposite-direction pointers.
- [ ] **Q035** [L1] **Medium:** Solve Three Sum without returning duplicate triplets.  
  *Expected skill:* Sorting + two pointers.
- [ ] **Q036** [L1] **Medium:** Calculate the maximum water container area.  
  *Expected skill:* Greedy pointer movement.
- [ ] **Q037** [L1] **Medium:** Remove duplicates from a sorted array in place and return the logical new length.  
  *Expected skill:* Slow/fast pointers.
- [ ] **Q038** [L1] **Medium:** Sort an array containing only 0, 1 and 2 in one pass.  
  *Expected skill:* Three-way partitioning.
- [ ] **Q039** [L1] **Easy:** Find the maximum sum of any subarray of fixed size k.  
  *Expected skill:* Fixed sliding window.
- [ ] **Q040** [L1] **Medium:** Find the smallest subarray whose sum is at least a target for positive inputs.  
  *Expected skill:* Variable sliding window.
- [ ] **Q041** [L1] **Medium:** Find the longest substring without repeating characters.  
  *Expected skill:* Sliding window + Set/Map.
- [ ] **Q042** [L1] **Medium:** Find the longest substring containing at most k distinct characters.  
  *Expected skill:* Frequency window.
- [ ] **Q043** [L1] **Hard:** Find the minimum window substring containing all required characters with multiplicity.  
  *Expected skill:* Minimum covering window.
- [ ] **Q044** [L1] **Medium:** Count the number of subarrays with at most k distinct values, then derive exactly k distinct values.  
  *Expected skill:* At-most-k transformation.
- [ ] **Q045** [L1] **Hard:** Find the maximum of every sliding window using a monotonic deque.  
  *Expected skill:* Monotonic deque.

### Phase 4 — Recursion & Backtracking

- [ ] **Q046** [L1] **Easy:** Write recursive factorial and iterative factorial; compare their call-stack behavior.  
  *Expected skill:* Base case and recursion.
- [ ] **Q047** [L1] **Easy:** Compute the sum and maximum of an array recursively.  
  *Expected skill:* Recursive array traversal.
- [ ] **Q048** [L1] **Easy:** Reverse a string recursively and explain the recursive state.  
  *Expected skill:* Recursive string processing.
- [ ] **Q049** [L1] **Medium:** Generate all subsets of a set using recursion and backtracking.  
  *Expected skill:* Subsets / decision tree.
- [ ] **Q050** [L1] **Medium:** Generate all permutations of distinct elements.  
  *Expected skill:* Backtracking and used-state.
- [ ] **Q051** [L1] **Medium:** Generate combinations of k elements from n values.  
  *Expected skill:* Combination generation.
- [ ] **Q052** [L1] **Medium:** Solve Combination Sum where candidates may be reused under the stated rules.  
  *Expected skill:* Backtracking with pruning.
- [ ] **Q053** [L1] **Medium:** Generate all valid parentheses strings for n pairs.  
  *Expected skill:* Constraint-driven recursion.
- [ ] **Q054** [L1] **Medium:** Search for a word in a character grid without reusing a cell.  
  *Expected skill:* Grid backtracking.
- [ ] **Q055** [L1] **Hard:** Solve a Sudoku board using backtracking and constraint checks.  
  *Expected skill:* Constraint propagation.
- [ ] **Q056** [L1] **Hard:** Solve N-Queens and return the valid board configurations.  
  *Expected skill:* Backtracking and pruning.
- [ ] **Q057** [L1] **Medium:** Trace and analyze recursive calls, then convert a suitable recursive solution into iteration using an explicit stack.  
  *Expected skill:* Recursion-to-iteration.

### Phase 5 — Searching, Sorting & Divide and Conquer

- [ ] **Q058** [L1] **Easy:** Implement iterative binary search and return the index or -1.  
  *Expected skill:* Binary search invariant.
- [ ] **Q059** [L1] **Medium:** Find the first and last occurrence of a target in a sorted array.  
  *Expected skill:* Lower/upper bound.
- [ ] **Q060** [L1] **Medium:** Search for a target in a rotated sorted array with distinct values.  
  *Expected skill:* Modified binary search.
- [ ] **Q061** [L1] **Medium:** Find the minimum element in a rotated sorted array.  
  *Expected skill:* Binary search on a rotated range.
- [ ] **Q062** [L1] **Medium:** Find the integer square root without using a built-in square-root function.  
  *Expected skill:* Binary search on answer.
- [ ] **Q063** [L1] **Medium:** Find the smallest feasible capacity that satisfies a shipping or allocation constraint.  
  *Expected skill:* Monotonic predicate.
- [ ] **Q064** [L1] **Easy:** Implement insertion sort and explain when it can be useful.  
  *Expected skill:* Elementary sorting.
- [ ] **Q065** [L1] **Medium:** Implement merge sort and analyze its time and auxiliary-space complexity.  
  *Expected skill:* Divide and conquer.
- [ ] **Q066** [L1] **Medium:** Implement randomized quicksort and discuss its expected and worst-case behavior.  
  *Expected skill:* Partitioning and randomized sorting.
- [ ] **Q067** [L1] **Medium:** Implement quickselect to find the kth smallest element.  
  *Expected skill:* Selection algorithm.
- [ ] **Q068** [L1] **Medium:** Merge two sorted arrays and then extend the solution to merge k sorted arrays conceptually.  
  *Expected skill:* Merge procedures.
- [ ] **Q069** [L1] **Hard:** Count inversions in an array using a modified merge sort.  
  *Expected skill:* Divide-and-conquer counting.

### Phase 6 — Linked Lists

- [ ] **Q070** [L1] **Easy:** Build a singly linked list using the provided `ListNode` structure and implement traversal.  
  *Expected skill:* Node references.
- [ ] **Q071** [L1] **Easy:** Insert and delete nodes at the head, tail and a given position.  
  *Expected skill:* Linked-list mutation.
- [ ] **Q072** [L1] **Medium:** Reverse a singly linked list iteratively and recursively.  
  *Expected skill:* Pointer rewiring.
- [ ] **Q073** [L1] **Medium:** Find the middle node using slow and fast pointers.  
  *Expected skill:* Fast/slow pointers.
- [ ] **Q074** [L1] **Medium:** Detect a cycle and find its entry node using Floyd's algorithm.  
  *Expected skill:* Cycle detection.
- [ ] **Q075** [L1] **Medium:** Merge two sorted linked lists without creating unnecessary nodes.  
  *Expected skill:* Linked-list merge.
- [ ] **Q076** [L1] **Medium:** Remove the nth node from the end in one pass.  
  *Expected skill:* Two-pointer gap.
- [ ] **Q077** [L1] **Medium:** Find the intersection node of two linked lists by reference identity.  
  *Expected skill:* Pointer alignment.
- [ ] **Q078** [L1] **Hard:** Reverse nodes in groups of size k while preserving the final incomplete group.  
  *Expected skill:* Group pointer manipulation.
- [ ] **Q079** [L1] **Hard:** Copy a linked list whose nodes contain both next and random pointers.  
  *Expected skill:* Mapping and interleaving.

### Phase 7 — Stacks, Queues, Deques & Monotonic Structures

- [ ] **Q080** [L1] **Easy:** Implement a stack using a JavaScript array and document operation complexity.  
  *Expected skill:* Stack API.
- [ ] **Q081** [L1] **Easy:** Implement a queue using two stacks.  
  *Expected skill:* Queue via stacks.
- [ ] **Q082** [L1] **Medium:** Implement a circular queue with fixed capacity.  
  *Expected skill:* Circular buffer.
- [ ] **Q083** [L1] **Medium:** Implement a deque from scratch using a circular buffer or indexed storage; support both-end insertion and removal.  
  *Expected skill:* Custom deque.
- [ ] **Q084** [L1] **Medium:** Validate balanced brackets using a stack.  
  *Expected skill:* Stack parsing.
- [ ] **Q085** [L1] **Medium:** Evaluate a Reverse Polish Notation expression.  
  *Expected skill:* Expression evaluation.
- [ ] **Q086** [L1] **Medium:** Find the next greater element for every array element.  
  *Expected skill:* Monotonic stack.
- [ ] **Q087** [L1] **Medium:** Compute the largest rectangle in a histogram.  
  *Expected skill:* Monotonic stack boundaries.
- [ ] **Q088** [L1] **Medium:** Design a Min Stack with O(1) minimum retrieval.  
  *Expected skill:* Augmented stack.
- [ ] **Q089** [L1] **Hard:** Calculate trapped rainwater using two pointers and compare with a stack-based solution.  
  *Expected skill:* Boundary reasoning.

### Phase 8 — Trees & Binary Search Trees

- [ ] **Q090** [L1] **Easy:** Construct a binary tree from the coding-platform `TreeNode` format and explain child references.  
  *Expected skill:* Tree representation.
- [ ] **Q091** [L1] **Easy:** Implement recursive preorder, inorder and postorder traversals.  
  *Expected skill:* Depth-first traversal.
- [ ] **Q092** [L1] **Medium:** Implement iterative preorder, inorder and postorder traversals.  
  *Expected skill:* Explicit stack traversal.
- [ ] **Q093** [L1] **Easy:** Implement level-order traversal using a queue.  
  *Expected skill:* Breadth-first traversal.
- [ ] **Q094** [L1] **Easy:** Find the maximum depth and minimum depth of a binary tree.  
  *Expected skill:* Tree recursion.
- [ ] **Q095** [L1] **Medium:** Check whether a binary tree is height-balanced.  
  *Expected skill:* Postorder state aggregation.
- [ ] **Q096** [L1] **Medium:** Find the diameter of a binary tree.  
  *Expected skill:* Tree DP.
- [ ] **Q097** [L1] **Medium:** Check whether two trees are identical and whether a tree is symmetric.  
  *Expected skill:* Structural comparison.
- [ ] **Q098** [L1] **Medium:** Find the lowest common ancestor in a binary tree.  
  *Expected skill:* Recursive tree search.
- [ ] **Q099** [L1] **Medium:** Return all root-to-leaf paths that satisfy a target sum.  
  *Expected skill:* Path backtracking.
- [ ] **Q100** [L1] **Medium:** Validate whether a binary tree is a valid BST.  
  *Expected skill:* Range constraints.
- [ ] **Q101** [L1] **Easy:** Search, insert and delete values in a binary search tree.  
  *Expected skill:* BST operations.
- [ ] **Q102** [L1] **Medium:** Find the kth smallest element in a BST.  
  *Expected skill:* Inorder ordering.
- [ ] **Q103** [L1] **Medium:** Find the inorder successor and predecessor of a BST node.  
  *Expected skill:* BST navigation.
- [ ] **Q104** [L1] **Medium:** Build a height-balanced BST from a sorted array.  
  *Expected skill:* Divide and conquer on trees.
- [ ] **Q105** [L1] **Hard:** Serialize and deserialize a binary tree.  
  *Expected skill:* Tree encoding.
- [ ] **Q106** [L1] **Hard:** Find the vertical order traversal of a binary tree with a defined tie-breaking rule.  
  *Expected skill:* Coordinate-based traversal.
- [ ] **Q107** [L1] **Hard:** Flatten a binary tree into a linked list in preorder order.  
  *Expected skill:* In-place tree transformation.

### Phase 9 — Heaps & Priority Queues in JavaScript

- [ ] **Q108** [L1] **Medium:** Implement a binary Min Heap from scratch with insert, peek and extract-min.  
  *Expected skill:* Custom heap implementation.
- [ ] **Q109** [L1] **Medium:** Extend the heap implementation to support a Max Heap and custom comparator.  
  *Expected skill:* Comparator-driven heap.
- [ ] **Q110** [L1] **Medium:** Implement a reusable Priority Queue class; explain why JavaScript requires a custom implementation or library.  
  *Expected skill:* Priority Queue API.
- [ ] **Q111** [L1] **Medium:** Use a custom Min Heap to find the kth largest element.  
  *Expected skill:* Heap selection.
- [ ] **Q112** [L1] **Medium:** Find the top k frequent elements using a frequency Map and heap.  
  *Expected skill:* Top-k pattern.
- [ ] **Q113** [L1] **Hard:** Merge k sorted linked lists using a custom Priority Queue.  
  *Expected skill:* Heap-based multiway merge.
- [ ] **Q114** [L1] **Hard:** Design a data structure that returns the median of a stream using two heaps.  
  *Expected skill:* Two-heaps pattern.
- [ ] **Q115** [L1] **Hard:** Build a task scheduler that chooses the next task by priority and tie-breaking rules.  
  *Expected skill:* Priority scheduling.

### Phase 10 — Greedy Algorithms & Intervals

- [ ] **Q116** [L1] **Medium:** Merge overlapping intervals and handle touching endpoints according to a stated rule.  
  *Expected skill:* Interval sorting.
- [ ] **Q117** [L1] **Medium:** Remove the minimum number of intervals to make the rest non-overlapping.  
  *Expected skill:* Greedy interval selection.
- [ ] **Q118** [L1] **Medium:** Determine whether a person can attend all meetings and find the minimum number of meeting rooms.  
  *Expected skill:* Interval sweep.
- [ ] **Q119** [L1] **Medium:** Select the maximum number of non-overlapping activities.  
  *Expected skill:* Greedy choice.
- [ ] **Q120** [L1] **Medium:** Solve Jump Game and explain the greedy invariant.  
  *Expected skill:* Reachability greedy.
- [ ] **Q121** [L1] **Medium:** Solve Gas Station and justify why the greedy reset works.  
  *Expected skill:* Greedy feasibility.
- [ ] **Q122** [L1] **Medium:** Schedule jobs with deadlines and profits under stated constraints.  
  *Expected skill:* Greedy scheduling.
- [ ] **Q123** [L1] **Hard:** Compare a greedy approach and dynamic programming for a knapsack-style problem and identify when greedy is invalid.  
  *Expected skill:* Greedy correctness.

### Phase 11 — Graphs: Interview Core

- [ ] **Q124** [L1] **Easy:** Represent the same graph using an adjacency list, adjacency matrix and edge list.  
  *Expected skill:* Graph representation.
- [ ] **Q125** [L1] **Easy:** Implement BFS and return the traversal order of a graph.  
  *Expected skill:* Breadth-first search.
- [ ] **Q126** [L1] **Easy:** Implement DFS recursively and iteratively.  
  *Expected skill:* Depth-first search.
- [ ] **Q127** [L1] **Medium:** Count connected components in an undirected graph.  
  *Expected skill:* Graph traversal.
- [ ] **Q128** [L1] **Medium:** Count islands in a 2D grid using BFS or DFS.  
  *Expected skill:* Grid graph modelling.
- [ ] **Q129** [L1] **Medium:** Detect a cycle in an undirected graph using DFS and parent tracking.  
  *Expected skill:* Undirected cycle detection.
- [ ] **Q130** [L1] **Medium:** Detect a cycle in a directed graph using recursion-stack or color states.  
  *Expected skill:* Directed cycle detection.
- [ ] **Q131** [L1] **Medium:** Determine whether a graph is bipartite.  
  *Expected skill:* Two-coloring.
- [ ] **Q132** [L1] **Medium:** Return the shortest path in an unweighted graph using BFS.  
  *Expected skill:* Unweighted shortest path.
- [ ] **Q133** [L1] **Medium:** Perform topological sorting using Kahn's algorithm.  
  *Expected skill:* DAG ordering.
- [ ] **Q134** [L1] **Medium:** Solve Course Schedule feasibility using cycle detection or topological ordering.  
  *Expected skill:* Dependency graphs.
- [ ] **Q135** [L1] **Medium:** Implement Union Find with path compression and union by size.  
  *Expected skill:* Disjoint Set Union.
- [ ] **Q136** [L1] **Medium:** Use Union Find to detect a redundant connection.  
  *Expected skill:* Dynamic connectivity.
- [ ] **Q137** [L1] **Hard:** Implement Dijkstra's algorithm using the custom Priority Queue from Phase 9.  
  *Expected skill:* Weighted shortest paths.
- [ ] **Q138** [L1] **Hard:** Find a minimum spanning tree using Kruskal's algorithm and Union Find.  
  *Expected skill:* Minimum spanning tree.
- [ ] **Q139** [L1] **Hard:** Find a minimum spanning tree using Prim's algorithm and a Priority Queue.  
  *Expected skill:* Greedy graph algorithm.
- [ ] **Q140** [L1] **Hard:** Explain why Dijkstra fails with negative-weight edges and implement Bellman-Ford.  
  *Expected skill:* Shortest-path correctness.

### Phase 12 — Dynamic Programming: Foundations

- [ ] **Q141** [L1] **Easy:** Convert recursive Fibonacci into memoized and tabulated solutions.  
  *Expected skill:* Memoization and tabulation.
- [ ] **Q142** [L1] **Easy:** Solve Climbing Stairs using one-dimensional DP.  
  *Expected skill:* State and transition.
- [ ] **Q143** [L1] **Medium:** Solve House Robber and explain the choice to take or skip each position.  
  *Expected skill:* Linear DP.
- [ ] **Q144** [L1] **Medium:** Find the minimum cost to reach the end of a staircase.  
  *Expected skill:* DP optimization.
- [ ] **Q145** [L1] **Medium:** Count unique paths in a grid using two-dimensional DP.  
  *Expected skill:* Grid DP.
- [ ] **Q146** [L1] **Medium:** Find the minimum path sum in a grid and reduce auxiliary space.  
  *Expected skill:* Space-optimized DP.
- [ ] **Q147** [L1] **Medium:** Solve Coin Change for minimum coins and number of combinations as separate problems.  
  *Expected skill:* Unbounded knapsack.
- [ ] **Q148** [L1] **Medium:** Solve Subset Sum and Partition Equal Subset Sum.  
  *Expected skill:* 0/1 knapsack pattern.
- [ ] **Q149** [L1] **Medium:** Find the longest increasing subsequence using O(n²), then explain the O(n log n) approach.  
  *Expected skill:* Subsequence DP.
- [ ] **Q150** [L1] **Medium:** Find the longest common subsequence of two strings.  
  *Expected skill:* Two-dimensional string DP.
- [ ] **Q151** [L1] **Hard:** Compute edit distance using insertion, deletion and replacement transitions.  
  *Expected skill:* String DP.
- [ ] **Q152** [L1] **Hard:** Find the maximum product subarray and explain why both minimum and maximum ending products matter.  
  *Expected skill:* State tracking.
- [ ] **Q153** [L1] **Hard:** Solve Word Break using DP and a dictionary Set.  
  *Expected skill:* Prefix DP.
- [ ] **Q154** [L1] **Hard:** Find the number of ways to decode a digit string under specified rules.  
  *Expected skill:* DP with local transitions.
- [ ] **Q155** [L1] **Hard:** Explain a DP solution by defining state, transition, base case, evaluation order and complexity.  
  *Expected skill:* DP problem formulation.

### Phase 13 — Bit Manipulation & Trie Foundations

- [ ] **Q156** [L1] **Easy:** Use AND, OR, XOR, NOT and shifts to manipulate integer bits.  
  *Expected skill:* Bitwise operators.
- [ ] **Q157** [L1] **Medium:** Set, clear, toggle and test the kth bit of a number.  
  *Expected skill:* Bit masks.
- [ ] **Q158** [L1] **Medium:** Count set bits using Brian Kernighan's algorithm.  
  *Expected skill:* Bit counting.
- [ ] **Q159** [L1] **Medium:** Find the unique value when every other value appears twice using XOR.  
  *Expected skill:* XOR properties.
- [ ] **Q160** [L1] **Hard:** Explain that JavaScript Number bitwise operators coerce to signed 32-bit integers; solve a case where this behavior matters and compare BigInt bitwise operators.  
  *Expected skill:* JavaScript bitwise semantics.
- [ ] **Q161** [L1] **Medium:** Generate all subsets of a small set using bit masks.  
  *Expected skill:* Bitmask enumeration.
- [ ] **Q162** [L1] **Medium:** Implement a Trie with insert, search and startsWith.  
  *Expected skill:* Prefix tree.
- [ ] **Q163** [L1] **Hard:** Use a Trie to find words from a dictionary in a character board.  
  *Expected skill:* Trie + backtracking.

### Phase 14 — Interview Patterns & Data-Structure Design

- [ ] **Q164** [L1] **Medium:** Design an LRU Cache with O(1) get and put using a Map and doubly linked list.  
  *Expected skill:* Composite data-structure design.
- [ ] **Q165** [L1] **Hard:** Design an LFU Cache with defined frequency and recency tie-breaking.  
  *Expected skill:* Multi-index design.
- [ ] **Q166** [L1] **Medium:** Design a Time-Based Key-Value Store supporting timestamped set and get operations.  
  *Expected skill:* Binary search + data modelling.
- [ ] **Q167** [L1] **Medium:** Design an iterator over a nested list and implement `next()` and `hasNext()`.  
  *Expected skill:* Iterator design.
- [ ] **Q168** [L1] **Medium:** Flatten a nested iterator lazily without flattening the entire input first.  
  *Expected skill:* Lazy iteration.
- [ ] **Q169** [L1] **Hard:** Design a simplified Twitter feed with post, follow, unfollow and personalized news feed operations.  
  *Expected skill:* Heaps + hash maps + design.
- [ ] **Q170** [L1] **Medium:** Design a Min Stack and a queue with constant-time minimum retrieval.  
  *Expected skill:* Augmented structures.
- [ ] **Q171** [L1] **Hard:** Design a data structure supporting insert, delete, get-random and duplicate values under specified constraints.  
  *Expected skill:* Array + index maps.
- [ ] **Q172** [L1] **Medium:** Design a browser-style back/forward history manager.  
  *Expected skill:* Stack-based design.
- [ ] **Q173** [L1] **Hard:** Design a snapshot array supporting set, snap and get by snapshot ID.  
  *Expected skill:* Versioned data.
- [ ] **Q174** [L1] **Hard:** Design a calendar that rejects double-booked intervals.  
  *Expected skill:* Ordered interval management.
- [ ] **Q175** [L1] **Hard:** Design a task scheduler supporting cancellation and next-task retrieval by priority and time.  
  *Expected skill:* Heap + Map design.
- [ ] **Q176** [L1] **Medium:** Given an unfamiliar problem, state assumptions, clarify constraints, propose brute force, optimize, dry-run and test edge cases aloud.  
  *Expected skill:* Interview communication.
- [ ] **Q177** [L1] **Medium:** Solve one unseen Easy/Medium problem in a timed session and explain complexity without IDE assistance.  
  *Expected skill:* Timed coding.
- [ ] **Q178** [L1] **Hard:** Take a previously solved problem and present two different correct approaches with trade-offs.  
  *Expected skill:* Alternative solution analysis.
- [ ] **Q179** [L1] **Hard:** Build a personal error log: revisit a failed problem after 1, 3, 7 and 14 days and record the pattern learned.  
  *Expected skill:* Spaced retrieval.
- [ ] **Q180** [L1] **Hard:** Complete a mixed-topic mock interview with a 35-minute limit, tests, edge cases and verbal explanation.  
  *Expected skill:* Interview simulation.

### Phase 15 — Advanced Arrays, Strings & Window Techniques

- [ ] **Q181** [L2] **Hard:** Find the median of two sorted arrays in logarithmic time.  
  *Expected skill:* Partition-based binary search.
- [ ] **Q182** [L2] **Hard:** Find the shortest subarray with sum at least k when negative values are allowed.  
  *Expected skill:* Prefix sums + monotonic deque.
- [ ] **Q183** [L2] **Hard:** Count subarrays with exactly k distinct values using two at-most windows.  
  *Expected skill:* Advanced sliding window.
- [ ] **Q184** [L2] **Hard:** Find the maximum length of a repeated subarray between two arrays.  
  *Expected skill:* DP / hashing comparison.
- [ ] **Q185** [L2] **Hard:** Find the longest duplicate substring using rolling hash or suffix-oriented reasoning.  
  *Expected skill:* String search optimization.
- [ ] **Q186** [L2] **Hard:** Count range sums in an array using prefix sums and merge-sort counting.  
  *Expected skill:* Divide-and-conquer counting.
- [ ] **Q187** [L2] **Hard:** Solve a shortest subarray or range-query problem by selecting an appropriate monotonic structure.  
  *Expected skill:* Monotonic data structures.
- [ ] **Q188** [L2] **Hard:** Solve a difficult array problem by coordinate compression and explain why compression preserves order.  
  *Expected skill:* Coordinate compression.

### Phase 16 — Advanced Searching, Sorting & Analysis

- [ ] **Q189** [L2] **Hard:** Find the kth smallest pair distance using binary search on the answer.  
  *Expected skill:* Answer-space binary search.
- [ ] **Q190** [L2] **Hard:** Find the median of a data stream and compare two-heaps with an order-statistics tree.  
  *Expected skill:* Online order statistics.
- [ ] **Q191** [L2] **Hard:** Implement an external merge-sort outline for data too large to fit in memory.  
  *Expected skill:* External sorting.
- [ ] **Q192** [L2] **Hard:** Analyze randomized quicksort's expected complexity and discuss adversarial inputs.  
  *Expected skill:* Expected analysis.
- [ ] **Q193** [L2] **Hard:** Solve a scheduling or allocation problem using parametric search.  
  *Expected skill:* Monotonic feasibility.
- [ ] **Q194** [L2] **Advanced:** Derive a recurrence for merge sort and solve it using a recursion tree or Master Theorem.  
  *Expected skill:* Recurrence analysis.
- [ ] **Q195** [L2] **Advanced:** Perform amortized analysis of a dynamic array that doubles its capacity.  
  *Expected skill:* Amortized analysis.

### Phase 17 — Advanced Trees, Heaps & Ordered Collections

- [ ] **Q196** [L2] **Hard:** Find the lowest common ancestor in a BST and in a general binary tree, comparing assumptions.  
  *Expected skill:* Tree query techniques.
- [ ] **Q197** [L2] **Hard:** Construct a binary tree from preorder and inorder traversals.  
  *Expected skill:* Traversal reconstruction.
- [ ] **Q198** [L2] **Hard:** Find the maximum path sum in a binary tree.  
  *Expected skill:* Tree DP.
- [ ] **Q199** [L2] **Hard:** Implement a balanced BST conceptually and explain AVL or Red-Black rotations.  
  *Expected skill:* Balanced search trees.
- [ ] **Q200** [L2] **Advanced:** Explain why JavaScript has no built-in TreeMap/ordered set; implement an ordered-set interface using a BST or balanced-tree library and document complexity.  
  *Expected skill:* Ordered collection alternatives.
- [ ] **Q201** [L2] **Hard:** Merge k sorted streams lazily using a custom Priority Queue.  
  *Expected skill:* Heap-based streaming.
- [ ] **Q202** [L2] **Hard:** Find the smallest range that includes at least one value from each of k sorted lists.  
  *Expected skill:* Multiway heap.
- [ ] **Q203** [L2] **Hard:** Design a median or percentile tracker for an incoming stream and discuss exact versus approximate approaches.  
  *Expected skill:* Streaming order statistics.

### Phase 18 — Advanced Graph Algorithms

- [ ] **Q204** [L2] **Hard:** Implement shortest paths in a DAG using topological order.  
  *Expected skill:* DAG shortest paths.
- [ ] **Q205** [L2] **Hard:** Implement Floyd-Warshall and detect whether a negative cycle exists.  
  *Expected skill:* All-pairs shortest paths.
- [ ] **Q206** [L2] **Hard:** Implement 0–1 BFS for graphs whose edge weights are only 0 or 1.  
  *Expected skill:* Deque-based shortest paths.
- [ ] **Q207** [L2] **Hard:** Find strongly connected components using Kosaraju's algorithm.  
  *Expected skill:* SCC decomposition.
- [ ] **Q208** [L2] **Hard:** Find strongly connected components using Tarjan's algorithm.  
  *Expected skill:* Low-link values.
- [ ] **Q209** [L2] **Hard:** Find bridges and articulation points in an undirected graph.  
  *Expected skill:* Graph connectivity.
- [ ] **Q210** [L2] **Hard:** Find an Eulerian path or circuit and validate degree/connectivity conditions.  
  *Expected skill:* Eulerian graph traversal.
- [ ] **Q211** [L2] **Hard:** Use a DSU to count successful connectivity operations and detect redundant edges.  
  *Expected skill:* Dynamic connectivity.
- [ ] **Q212** [L2] **Advanced:** Explain Kruskal's and Prim's correctness at a high level and compare their data-structure needs.  
  *Expected skill:* MST reasoning.
- [ ] **Q213** [L2] **Advanced:** Implement A* for a grid with an admissible heuristic and compare it with Dijkstra.  
  *Expected skill:* Heuristic shortest path.
- [ ] **Q214** [L2] **Hard:** Model a dependency problem as a graph and detect the smallest useful cycle explanation.  
  *Expected skill:* Dependency diagnostics.
- [ ] **Q215** [L2] **Hard:** Solve a word-ladder shortest-transformation problem using BFS and an optimized neighbor strategy.  
  *Expected skill:* Implicit graph search.
- [ ] **Q216** [L2] **Hard:** Find the minimum number of edges to reverse or modify to connect two states under given costs.  
  *Expected skill:* Graph modelling.
- [ ] **Q217** [L2] **Hard:** Explain residual graphs and implement a basic augmenting-path max-flow algorithm.  
  *Expected skill:* Flow network foundations.
- [ ] **Q218** [L2] **Advanced:** Choose between BFS, Dijkstra, Bellman-Ford, Floyd-Warshall and DAG shortest paths for a set of weighted-graph scenarios.  
  *Expected skill:* Algorithm selection.

### Phase 19 — Advanced Dynamic Programming

- [ ] **Q219** [L2] **Hard:** Solve 0/1 Knapsack using memoization and tabulation, then optimize space.  
  *Expected skill:* Knapsack DP.
- [ ] **Q220** [L2] **Hard:** Solve unbounded knapsack and compare loop-order effects.  
  *Expected skill:* Unbounded DP.
- [ ] **Q221** [L2] **Hard:** Find the minimum cuts needed for palindrome partitioning.  
  *Expected skill:* Palindrome DP.
- [ ] **Q222** [L2] **Hard:** Solve burst balloons using interval DP.  
  *Expected skill:* Interval dynamic programming.
- [ ] **Q223** [L2] **Hard:** Solve matrix-chain multiplication and derive the state transitions.  
  *Expected skill:* Interval DP.
- [ ] **Q224** [L2] **Hard:** Find the optimal strategy in a two-player picking game.  
  *Expected skill:* Game DP.
- [ ] **Q225** [L2] **Hard:** Implement DP on trees for a maximum independent-set style problem.  
  *Expected skill:* Tree DP.
- [ ] **Q226** [L2] **Hard:** Solve a bitmask DP assignment problem for a small number of workers and tasks.  
  *Expected skill:* Bitmask DP.
- [ ] **Q227** [L2] **Hard:** Solve a digit-DP counting problem with digit restrictions.  
  *Expected skill:* Digit DP.
- [ ] **Q228** [L2] **Advanced:** Explain when DP state compression is valid and implement one compressed-state solution.  
  *Expected skill:* State compression.
- [ ] **Q229** [L2] **Advanced:** Optimize a DP transition using a monotonic queue or deque where applicable.  
  *Expected skill:* DP optimization.
- [ ] **Q230** [L2] **Advanced:** Compare O(n²) LIS DP with the patience-sorting O(n log n) method and reconstruct a sequence.  
  *Expected skill:* DP and binary-search hybrid.
- [ ] **Q231** [L2] **Hard:** Solve a problem requiring two interacting DP dimensions and justify the state definition.  
  *Expected skill:* Multidimensional DP.
- [ ] **Q232** [L2] **Hard:** Reconstruct an optimal solution from a DP table rather than returning only its score.  
  *Expected skill:* DP reconstruction.
- [ ] **Q233** [L2] **Advanced:** Prove or explain why a proposed greedy solution fails and formulate the correct DP state.  
  *Expected skill:* Greedy-versus-DP reasoning.

### Phase 20 — Advanced Tries, Strings, Bits & Number Theory

- [ ] **Q234** [L2] **Hard:** Implement KMP prefix-function/LPS construction and use it for pattern matching.  
  *Expected skill:* KMP.
- [ ] **Q235** [L2] **Hard:** Implement the Z algorithm and use it to find pattern occurrences.  
  *Expected skill:* Z algorithm.
- [ ] **Q236** [L2] **Hard:** Implement Rabin-Karp with collision verification.  
  *Expected skill:* Rolling hash.
- [ ] **Q237** [L2] **Hard:** Find the longest palindromic substring using Manacher's algorithm.  
  *Expected skill:* Linear-time palindrome search.
- [ ] **Q238** [L2] **Advanced:** Build a compressed Trie or explain its space/time trade-offs.  
  *Expected skill:* Trie compression.
- [ ] **Q239** [L2] **Hard:** Solve a maximum-XOR pair problem using a bitwise Trie.  
  *Expected skill:* Binary Trie.
- [ ] **Q240** [L2] **Hard:** Use BigInt bitwise operations to implement a bitmask safely beyond 32-bit signed integer limits.  
  *Expected skill:* JavaScript BigInt bitwise.
- [ ] **Q241** [L2] **Advanced:** Implement fast modular exponentiation and explain safe numeric bounds in JavaScript.  
  *Expected skill:* Number theory and precision.

### Phase 21 — Advanced Data-Structure Design & Mixed Interview Problems

- [ ] **Q242** [L2] **Hard:** Implement a Fenwick Tree supporting point updates and prefix/range sums.  
  *Expected skill:* Binary Indexed Tree.
- [ ] **Q243** [L2] **Hard:** Implement a Segment Tree for range-sum queries and point updates.  
  *Expected skill:* Segment Tree.
- [ ] **Q244** [L2] **Advanced:** Extend a Segment Tree with lazy propagation for range updates.  
  *Expected skill:* Lazy propagation.
- [ ] **Q245** [L2] **Advanced:** Build a Sparse Table for static range-minimum queries.  
  *Expected skill:* Static range queries.
- [ ] **Q246** [L2] **Advanced:** Implement a Treap or explain how randomized priorities support ordered operations.  
  *Expected skill:* Randomized balanced tree.
- [ ] **Q247** [L2] **Hard:** Design an ordered multiset supporting insert, delete, count-less-than and kth-element queries.  
  *Expected skill:* Order-statistics design.
- [ ] **Q248** [L2] **Hard:** Design a Twitter-style feed and analyze the trade-offs between pull and push fan-out.  
  *Expected skill:* System-oriented data-structure design.
- [ ] **Q249** [L2] **Hard:** Design an iterator that supports peek and skip over a stream of nested or paginated data.  
  *Expected skill:* Iterator API design.
- [ ] **Q250** [L2] **Hard:** Design an All O(1) data structure that tracks keys by frequency.  
  *Expected skill:* Linked buckets + hash maps.
- [ ] **Q251** [L2] **Hard:** Solve a mixed-topic unseen problem and justify every data structure choice.  
  *Expected skill:* Pattern selection.
- [ ] **Q252** [L2] **Hard:** Complete a 45-minute mock interview with clarification, brute force, optimization, implementation and tests.  
  *Expected skill:* Interview execution.
- [ ] **Q253** [L2] **Hard:** Explain a solution in a code review: correctness, invariants, complexity, edge cases and trade-offs.  
  *Expected skill:* Technical communication.

### Phase 22 — Specialist / Optional Algorithms

- [ ] **Q254** [L3] **Advanced:** Implement a Segment Tree for range minimum and maximum queries.  
  *Expected skill:* Range-query structures.
- [ ] **Q255** [L3] **Advanced:** Implement a persistent Segment Tree conceptually and explain versioned roots.  
  *Expected skill:* Persistent data structures.
- [ ] **Q256** [L3] **Advanced:** Use Heavy-Light Decomposition to transform tree-path queries into range queries.  
  *Expected skill:* Tree decomposition.
- [ ] **Q257** [L3] **Advanced:** Implement square-root decomposition for a range-query problem.  
  *Expected skill:* Block decomposition.
- [ ] **Q258** [L3] **Advanced:** Implement Dinic's algorithm for maximum flow.  
  *Expected skill:* Advanced network flow.
- [ ] **Q259** [L3] **Advanced:** Explain minimum cut and its relationship to maximum flow.  
  *Expected skill:* Flow duality.
- [ ] **Q260** [L3] **Advanced:** Solve a bipartite matching problem using augmenting paths.  
  *Expected skill:* Matching algorithms.
- [ ] **Q261** [L3] **Advanced:** Implement Min-Cost Max-Flow at a conceptual or coding level.  
  *Expected skill:* Costed flow networks.
- [ ] **Q262** [L3] **Advanced:** Build a suffix array for a string and explain its use in substring queries.  
  *Expected skill:* Suffix arrays.
- [ ] **Q263** [L3] **Advanced:** Explain suffix automata and identify a problem where they are useful.  
  *Expected skill:* Advanced string structures.
- [ ] **Q264** [L3] **Advanced:** Compute a convex hull for a set of 2D points.  
  *Expected skill:* Computational geometry.
- [ ] **Q265** [L3] **Advanced:** Solve a line-segment intersection or sweep-line problem.  
  *Expected skill:* Sweep line geometry.
- [ ] **Q266** [L3] **Advanced:** Use reservoir sampling to sample k items uniformly from a stream of unknown length.  
  *Expected skill:* Randomized algorithms.
- [ ] **Q267** [L3] **Advanced:** Explain P, NP, NP-hard and NP-complete with examples and the idea of polynomial reduction.  
  *Expected skill:* Computational complexity.
- [ ] **Q268** [L3] **Advanced:** Analyze an algorithm using amortized analysis and a potential-function argument.  
  *Expected skill:* Amortized proof.
- [ ] **Q269** [L3] **Advanced:** Evaluate a problem where an exact algorithm is infeasible and discuss approximation or heuristic approaches.  
  *Expected skill:* Approximation algorithms.
- [ ] **Q270** [L3] **Advanced:** Compare exact and probabilistic data-structure ideas such as Bloom filters, including false-positive trade-offs.  
  *Expected skill:* Probabilistic data structures.
- [ ] **Q271** [L3] **Advanced:** Explain randomized quicksort's expected runtime and identify inputs that trigger poor deterministic pivots.  
  *Expected skill:* Randomization and expected analysis.
- [ ] **Q272** [L3] **Advanced:** Design an offline query solution using sorting and coordinate compression.  
  *Expected skill:* Offline processing.
- [ ] **Q273** [L3] **Advanced:** Choose whether a specialist technique is justified for a workload by comparing constraints and simpler alternatives.  
  *Expected skill:* Algorithmic judgement.

## Completion criteria

A problem is **mastered** only when you can:
1. Restate the problem and identify constraints and edge cases.
2. Explain a brute-force solution and why it is too slow or memory-heavy, if applicable.
3. Select and justify the data structure or algorithm pattern.
4. Implement a correct solution in JavaScript without copying a reference solution.
5. Test normal, boundary, empty, duplicate, negative and maximum-size cases as relevant.
6. State time and auxiliary-space complexity accurately.
7. Re-solve after a delay without relying on memorized code.

## Interview practice outside this DSA checklist

DSA is a major coding-interview component, but it is not the whole software-engineering interview. Add separate preparation later for: operating systems, DBMS, computer networks, OOP, concurrency, low-level design, system design (when role/seniority appropriate), behavioral stories and project deep-dives. For frontend roles, also prepare JavaScript, browser APIs, DOM, rendering, accessibility, performance and frontend architecture.

## Reference material

- Princeton COS 226 Fall 2026 syllabus: https://www.cs.princeton.edu/courses/archive/fall26/cos226/syllabus.php — fundamentals, sorting, searching, graphs and performance analysis.
- Princeton COS 226 Fall 2026 precepts: https://www.cs.princeton.edu/courses/archive/fall26/cos226/precepts.php — union-find, stacks/queues, sorting, priority queues, symbol tables, graphs, MSTs, shortest paths, DP and intractability.
- Princeton Algorithms, Part I: https://online.princeton.edu/algorithms-part-i — data types, union-find, stacks/queues, sorting, priority queues, BSTs and hash tables.
- Google technical interview preparation video: https://www.youtube.com/watch?v=we7ba0slWrc — coding, testing, data structures, graphs, recursion and interview communication.
- Meta coding interview preparation guide (public PDF): https://d3no4ktch0fdq4.cloudfront.net/public/course/files/Meta_ML_initial_interview_prep.pdf — clarify requirements, discuss alternatives, explain reasoning, test and analyze complexity.

---

**Checklist integrity:** 273 uniquely numbered tasks; continuous range Q001–Q273. Level 1 = 180, Level 2 = 73, Level 3 = 20.
