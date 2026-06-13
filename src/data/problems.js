const problems = [
  {
    "id": "two-sum",
    "title": "Two Sum",
    "tier": "E",
    "tags": [
      "Array",
      "Hash Map"
    ],
    "desc": "Given an array of integers <code>nums</code> and an integer <code>target</code>, return <em>indices of the two numbers</em> such that they add up to <code>target</code>.<br><br>You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.",
    "examples": [
      {
        "input": "nums = [2,7,11,15], target = 9",
        "output": "[0, 1]",
        "explanation": "nums[0] + nums[1] == 9"
      },
      {
        "input": "nums = [3,2,4], target = 6",
        "output": "[1, 2]"
      },
      {
        "input": "nums = [3,3], target = 6",
        "output": "[0, 1]"
      }
    ],
    "approach": "<p><strong>Brute Force (O(n²)):</strong> Check every pair of numbers using nested loops.</p><p><strong>Optimal — Hash Map (O(n)):</strong></p><ol><li>Create an empty map to store <code>value → index</code>.</li><li>For each element, compute <code>complement = target - nums[i]</code>.</li><li>If the complement is already in the map, return <code>[map[complement], i]</code>.</li><li>Otherwise, add <code>nums[i] → i</code> to the map.</li></ol><p>By the time we reach the second number of the pair, the first is already stored.</p>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "javaCode": "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int complement = target - nums[i];\n            if (map.containsKey(complement)) {\n                return new int[]{map.get(complement), i};\n            }\n            map.put(nums[i], i);\n        }\n        return new int[]{};\n    }\n}",
    "starterCode": "function twoSum(nums, target) {\n  // Return indices of two numbers that add up to target\n  \n}",
    "solutionCode": "function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n  return [];\n}",
    "testCode": "test(\"Example 1\", twoSum([2,7,11,15], 9), [0,1]);\ntest(\"Example 2\", twoSum([3,2,4], 6), [1,2]);\ntest(\"Example 3\", twoSum([3,3], 6), [0,1]);\ntest(\"Negative numbers\", twoSum([-1,0,1,2], 1), [1,2]);"
  },
  {
    "id": "palindrome-number",
    "title": "Palindrome Number",
    "tier": "E",
    "tags": [
      "Math"
    ],
    "desc": "Given an integer <code>x</code>, return <code>true</code> if <code>x</code> is a palindrome, and <code>false</code> otherwise.<br><br>An integer is a palindrome when it reads the same forward and backward. Negative numbers are <strong>not</strong> palindromes.",
    "examples": [
      {
        "input": "x = 121",
        "output": "true",
        "explanation": "121 reads as 121 from left to right and from right to left."
      },
      {
        "input": "x = -121",
        "output": "false",
        "explanation": "From left to right it reads -121, from right to left 121-."
      },
      {
        "input": "x = 10",
        "output": "false"
      }
    ],
    "approach": "<p><strong>String approach:</strong> Convert to string and check if it equals its reverse. Simple but uses O(n) space.</p><p><strong>Optimal — Reverse half the number:</strong></p><ol><li>Negative numbers and numbers ending in 0 (except 0 itself) are not palindromes.</li><li>Reverse only the second half of the number by repeatedly taking <code>x % 10</code> and building the reversed number.</li><li>Stop when the reversed number is ≥ the remaining number.</li><li>Compare: <code>x === reversed</code> (even digits) or <code>x === Math.floor(reversed / 10)</code> (odd digits).</li></ol>",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "javaCode": "class Solution {\n    public boolean isPalindrome(int x) {\n        if (x < 0 || (x % 10 == 0 && x != 0)) return false;\n        int reversed = 0;\n        while (x > reversed) {\n            reversed = reversed * 10 + x % 10;\n            x /= 10;\n        }\n        return x == reversed || x == reversed / 10;\n    }\n}",
    "starterCode": "function isPalindrome(x) {\n  // Return true if x is a palindrome number\n  \n}",
    "solutionCode": "function isPalindrome(x) {\n  if (x < 0 || (x % 10 === 0 && x !== 0)) return false;\n  let reversed = 0;\n  while (x > reversed) {\n    reversed = reversed * 10 + x % 10;\n    x = Math.floor(x / 10);\n  }\n  return x === reversed || x === Math.floor(reversed / 10);\n}",
    "testCode": "test(\"121 is palindrome\", isPalindrome(121), true);\ntest(\"-121 is not\", isPalindrome(-121), false);\ntest(\"10 is not\", isPalindrome(10), false);\ntest(\"0 is palindrome\", isPalindrome(0), true);\ntest(\"12321 is palindrome\", isPalindrome(12321), true);"
  },
  {
    "id": "reverse-linked-list",
    "title": "Reverse Linked List",
    "tier": "E",
    "tags": [
      "Linked List"
    ],
    "desc": "Given the <code>head</code> of a singly linked list, reverse the list and return the reversed list.",
    "examples": [
      {
        "input": "head = [1,2,3,4,5]",
        "output": "[5,4,3,2,1]"
      },
      {
        "input": "head = [1,2]",
        "output": "[2,1]"
      },
      {
        "input": "head = []",
        "output": "[]"
      }
    ],
    "approach": "<p><strong>Iterative (O(n) time, O(1) space):</strong></p><ol><li>Maintain three pointers: <code>prev = null</code>, <code>curr = head</code>, <code>next</code>.</li><li>At each step: save <code>curr.next</code>, point <code>curr.next</code> to <code>prev</code>, advance <code>prev</code> and <code>curr</code>.</li><li>When <code>curr</code> is null, <code>prev</code> is the new head.</li></ol><p><strong>Recursive:</strong> Reverse the rest of the list first, then point <code>head.next.next = head</code> and <code>head.next = null</code>.</p>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "javaCode": "class Solution {\n    public ListNode reverseList(ListNode head) {\n        ListNode prev = null;\n        ListNode curr = head;\n        while (curr != null) {\n            ListNode next = curr.next;\n            curr.next = prev;\n            prev = curr;\n            curr = next;\n        }\n        return prev;\n    }\n}",
    "starterCode": "function reverseList(head) {\n  // Reverse the linked list and return new head\n  // head is a ListNode with .val and .next\n  \n}",
    "solutionCode": "function reverseList(head) {\n  let prev = null;\n  let curr = head;\n  while (curr !== null) {\n    let next = curr.next;\n    curr.next = prev;\n    prev = curr;\n    curr = next;\n  }\n  return prev;\n}",
    "testCode": "test(\"Reverse [1,2,3,4,5]\", listToArray(reverseList(arrayToList([1,2,3,4,5]))), [5,4,3,2,1]);\ntest(\"Reverse [1,2]\", listToArray(reverseList(arrayToList([1,2]))), [2,1]);\ntest(\"Reverse empty\", listToArray(reverseList(arrayToList([]))), []);\ntest(\"Single node\", listToArray(reverseList(arrayToList([1]))), [1]);"
  },
  {
    "id": "contains-duplicate",
    "title": "Contains Duplicate",
    "tier": "E",
    "tags": [
      "Array",
      "Hash Set"
    ],
    "desc": "Given an integer array <code>nums</code>, return <code>true</code> if any value appears <strong>at least twice</strong> in the array, and <code>false</code> if every element is distinct.",
    "examples": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "true"
      },
      {
        "input": "nums = [1,2,3,4]",
        "output": "false"
      },
      {
        "input": "nums = [1,1,1,3,3,4,3,2,4,2]",
        "output": "true"
      }
    ],
    "approach": "<p><strong>Brute Force (O(n²)):</strong> Compare every pair.</p><p><strong>Sort (O(n log n)):</strong> Sort and check adjacent elements.</p><p><strong>Optimal — Hash Set (O(n)):</strong></p><ol><li>Create an empty Set.</li><li>For each number, check if it’s already in the Set.</li><li>If yes, return true. If no, add it to the Set.</li><li>If we finish without finding a duplicate, return false.</li></ol>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "javaCode": "class Solution {\n    public boolean containsDuplicate(int[] nums) {\n        Set<Integer> seen = new HashSet<>();\n        for (int n : nums) {\n            if (!seen.add(n)) return true;\n        }\n        return false;\n    }\n}",
    "starterCode": "function containsDuplicate(nums) {\n  // Return true if any value appears at least twice\n  \n}",
    "solutionCode": "function containsDuplicate(nums) {\n  const seen = new Set();\n  for (const n of nums) {\n    if (seen.has(n)) return true;\n    seen.add(n);\n  }\n  return false;\n}",
    "testCode": "test(\"Has duplicates\", containsDuplicate([1,2,3,1]), true);\ntest(\"All distinct\", containsDuplicate([1,2,3,4]), false);\ntest(\"Many duplicates\", containsDuplicate([1,1,1,3,3,4,3,2,4,2]), true);\ntest(\"Empty array\", containsDuplicate([]), false);\ntest(\"Single element\", containsDuplicate([1]), false);"
  },
  {
    "id": "linked-list-cycle",
    "title": "Linked List Cycle",
    "tier": "E",
    "tags": [
      "Linked List",
      "Two Pointers"
    ],
    "desc": "Given <code>head</code>, the head of a linked list, determine if the linked list has a <strong>cycle</strong> in it.<br><br>A cycle exists if some node can be reached again by continuously following <code>next</code>. Return <code>true</code> if there is a cycle, <code>false</code> otherwise.",
    "examples": [
      {
        "input": "head = [3,2,0,-4], pos = 1",
        "output": "true",
        "explanation": "Tail connects to node at index 1."
      },
      {
        "input": "head = [1,2], pos = 0",
        "output": "true",
        "explanation": "Tail connects to node at index 0."
      },
      {
        "input": "head = [1], pos = -1",
        "output": "false",
        "explanation": "No cycle."
      }
    ],
    "approach": "<p><strong>Hash Set (O(n) time, O(n) space):</strong> Track visited nodes. If we see one again, there’s a cycle.</p><p><strong>Optimal — Floyd’s Tortoise and Hare (O(n) time, O(1) space):</strong></p><ol><li>Use two pointers: <code>slow</code> moves 1 step, <code>fast</code> moves 2 steps.</li><li>If there’s a cycle, <code>fast</code> will eventually meet <code>slow</code>.</li><li>If <code>fast</code> reaches null, there’s no cycle.</li></ol>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "javaCode": "class Solution {\n    public boolean hasCycle(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n            if (slow == fast) return true;\n        }\n        return false;\n    }\n}",
    "starterCode": "function hasCycle(head) {\n  // Return true if the linked list has a cycle\n  // Use Floyd's slow/fast pointer approach\n  \n}",
    "solutionCode": "function hasCycle(head) {\n  let slow = head, fast = head;\n  while (fast !== null && fast.next !== null) {\n    slow = slow.next;\n    fast = fast.next.next;\n    if (slow === fast) return true;\n  }\n  return false;\n}",
    "testCode": "// Create cycle: 3 -> 2 -> 0 -> -4 -> (back to 2)\nvar n1 = new ListNode(3);\nvar n2 = new ListNode(2);\nvar n3 = new ListNode(0);\nvar n4 = new ListNode(-4);\nn1.next = n2; n2.next = n3; n3.next = n4; n4.next = n2;\ntest(\"Cycle at pos 1\", hasCycle(n1), true);\n\n// No cycle\ntest(\"No cycle\", hasCycle(arrayToList([1,2,3])), false);\ntest(\"Empty list\", hasCycle(null), false);\ntest(\"Single node no cycle\", hasCycle(new ListNode(1)), false);\n\n// Single node cycle\nvar s = new ListNode(1); s.next = s;\ntest(\"Single node with cycle\", hasCycle(s), true);"
  },
  {
    "id": "binary-search",
    "title": "Binary Search",
    "tier": "D",
    "tags": [
      "Array",
      "Binary Search"
    ],
    "desc": "Given a sorted array of integers <code>nums</code> and a <code>target</code> value, return the index if the target is found. If not, return <code>-1</code>.<br><br>You must write an algorithm with <code>O(log n)</code> runtime complexity.",
    "examples": [
      {
        "input": "nums = [-1,0,3,5,9,12], target = 9",
        "output": "4"
      },
      {
        "input": "nums = [-1,0,3,5,9,12], target = 2",
        "output": "-1"
      }
    ],
    "approach": "<p><strong>Binary Search</strong> repeatedly halves the search space:</p><ol><li>Set <code>left = 0</code>, <code>right = n - 1</code>.</li><li>Compute <code>mid = left + Math.floor((right - left) / 2)</code> to avoid overflow.</li><li>If <code>nums[mid] === target</code>, return <code>mid</code>.</li><li>If <code>nums[mid] &lt; target</code>, search right half: <code>left = mid + 1</code>.</li><li>Otherwise search left half: <code>right = mid - 1</code>.</li><li>If <code>left > right</code>, the target doesn’t exist — return -1.</li></ol>",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "javaCode": "class Solution {\n    public int search(int[] nums, int target) {\n        int left = 0, right = nums.length - 1;\n        while (left <= right) {\n            int mid = left + (right - left) / 2;\n            if (nums[mid] == target) return mid;\n            else if (nums[mid] < target) left = mid + 1;\n            else right = mid - 1;\n        }\n        return -1;\n    }\n}",
    "starterCode": "function search(nums, target) {\n  // Binary search: return index of target, or -1\n  \n}",
    "solutionCode": "function search(nums, target) {\n  let left = 0, right = nums.length - 1;\n  while (left <= right) {\n    const mid = left + Math.floor((right - left) / 2);\n    if (nums[mid] === target) return mid;\n    else if (nums[mid] < target) left = mid + 1;\n    else right = mid - 1;\n  }\n  return -1;\n}",
    "testCode": "test(\"Found at index 4\", search([-1,0,3,5,9,12], 9), 4);\ntest(\"Not found\", search([-1,0,3,5,9,12], 2), -1);\ntest(\"First element\", search([1,2,3], 1), 0);\ntest(\"Last element\", search([1,2,3], 3), 2);\ntest(\"Single element found\", search([5], 5), 0);\ntest(\"Single element not found\", search([5], 3), -1);"
  },
  {
    "id": "invert-binary-tree",
    "title": "Invert Binary Tree",
    "tier": "D",
    "tags": [
      "Tree",
      "DFS"
    ],
    "desc": "Given the <code>root</code> of a binary tree, invert the tree (mirror it) and return its root.<br><br>Inverting means swapping every left child with its corresponding right child.",
    "examples": [
      {
        "input": "root = [4,2,7,1,3,6,9]",
        "output": "[4,7,2,9,6,3,1]"
      },
      {
        "input": "root = [2,1,3]",
        "output": "[2,3,1]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ],
    "approach": "<p><strong>Recursive DFS:</strong></p><ol><li>Base case: if the node is null, return null.</li><li>Swap the left and right children.</li><li>Recursively invert the left subtree and the right subtree.</li><li>Return the root.</li></ol><p>Every node is visited once, and the swap is O(1).</p>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(h) where h is tree height",
    "javaCode": "class Solution {\n    public TreeNode invertTree(TreeNode root) {\n        if (root == null) return null;\n        TreeNode temp = root.left;\n        root.left = root.right;\n        root.right = temp;\n        invertTree(root.left);\n        invertTree(root.right);\n        return root;\n    }\n}",
    "starterCode": "function invertTree(root) {\n  // Invert (mirror) the binary tree\n  // root is a TreeNode with .val, .left, .right\n  \n}",
    "solutionCode": "function invertTree(root) {\n  if (root === null) return null;\n  var temp = root.left;\n  root.left = root.right;\n  root.right = temp;\n  invertTree(root.left);\n  invertTree(root.right);\n  return root;\n}",
    "testCode": "test(\"Invert [4,2,7,1,3,6,9]\", treeToArray(invertTree(arrayToTree([4,2,7,1,3,6,9]))), [4,7,2,9,6,3,1]);\ntest(\"Invert [2,1,3]\", treeToArray(invertTree(arrayToTree([2,1,3]))), [2,3,1]);\ntest(\"Invert empty\", treeToArray(invertTree(arrayToTree([]))), []);\ntest(\"Single node\", treeToArray(invertTree(arrayToTree([1]))), [1]);"
  },
  {
    "id": "same-tree",
    "title": "Same Tree",
    "tier": "D",
    "tags": [
      "Tree",
      "DFS"
    ],
    "desc": "Given the roots of two binary trees <code>p</code> and <code>q</code>, check if they are the same or not.<br><br>Two binary trees are the same if they are structurally identical and the nodes have the same value.",
    "examples": [
      {
        "input": "p = [1,2,3], q = [1,2,3]",
        "output": "true"
      },
      {
        "input": "p = [1,2], q = [1,null,2]",
        "output": "false"
      },
      {
        "input": "p = [1,2,1], q = [1,1,2]",
        "output": "false"
      }
    ],
    "approach": "<p><strong>Recursive DFS:</strong></p><ol><li>If both nodes are null, they’re the same — return true.</li><li>If one is null and the other isn’t, return false.</li><li>If the values differ, return false.</li><li>Recursively check <code>isSameTree(p.left, q.left) && isSameTree(p.right, q.right)</code>.</li></ol>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(h)",
    "javaCode": "class Solution {\n    public boolean isSameTree(TreeNode p, TreeNode q) {\n        if (p == null && q == null) return true;\n        if (p == null || q == null) return false;\n        if (p.val != q.val) return false;\n        return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);\n    }\n}",
    "starterCode": "function isSameTree(p, q) {\n  // Return true if trees p and q are identical\n  \n}",
    "solutionCode": "function isSameTree(p, q) {\n  if (p === null && q === null) return true;\n  if (p === null || q === null) return false;\n  if (p.val !== q.val) return false;\n  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);\n}",
    "testCode": "test(\"Same trees\", isSameTree(arrayToTree([1,2,3]), arrayToTree([1,2,3])), true);\ntest(\"Different structure\", isSameTree(arrayToTree([1,2]), arrayToTree([1,null,2])), false);\ntest(\"Different values\", isSameTree(arrayToTree([1,2,1]), arrayToTree([1,1,2])), false);\ntest(\"Both empty\", isSameTree(null, null), true);\ntest(\"One empty\", isSameTree(arrayToTree([1]), null), false);"
  },
  {
    "id": "max-depth-binary-tree",
    "title": "Maximum Depth of Binary Tree",
    "tier": "D",
    "tags": [
      "Tree",
      "DFS"
    ],
    "desc": "Given the <code>root</code> of a binary tree, return its <strong>maximum depth</strong>.<br><br>The maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "3"
      },
      {
        "input": "root = [1,null,2]",
        "output": "2"
      }
    ],
    "approach": "<p><strong>Recursive DFS:</strong></p><ol><li>Base case: if node is null, depth is 0.</li><li>Recursively find the depth of the left and right subtrees.</li><li>Return <code>1 + max(leftDepth, rightDepth)</code>.</li></ol><p><strong>BFS alternative:</strong> Level-order traversal, counting levels.</p>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(h)",
    "javaCode": "class Solution {\n    public int maxDepth(TreeNode root) {\n        if (root == null) return 0;\n        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n    }\n}",
    "starterCode": "function maxDepth(root) {\n  // Return the maximum depth of the binary tree\n  \n}",
    "solutionCode": "function maxDepth(root) {\n  if (root === null) return 0;\n  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}",
    "testCode": "test(\"Depth 3\", maxDepth(arrayToTree([3,9,20,null,null,15,7])), 3);\ntest(\"Depth 2\", maxDepth(arrayToTree([1,null,2])), 2);\ntest(\"Empty tree\", maxDepth(null), 0);\ntest(\"Single node\", maxDepth(arrayToTree([1])), 1);\ntest(\"Left-skewed\", maxDepth(arrayToTree([1,2,null,3])), 3);"
  },
  {
    "id": "valid-parentheses",
    "title": "Valid Parentheses",
    "tier": "D",
    "tags": [
      "String",
      "Stack"
    ],
    "desc": "Given a string <code>s</code> containing just the characters <code>(</code>, <code>)</code>, <code>{</code>, <code>}</code>, <code>[</code> and <code>]</code>, determine if the input string is valid.<br><br>A string is valid if: open brackets are closed by the same type, and in the correct order. Every close bracket has a corresponding open bracket.",
    "examples": [
      {
        "input": "s = \"()\"",
        "output": "true"
      },
      {
        "input": "s = \"()[]{}\"",
        "output": "true"
      },
      {
        "input": "s = \"(]\"",
        "output": "false"
      },
      {
        "input": "s = \"([)]\"",
        "output": "false"
      }
    ],
    "approach": "<p><strong>Stack approach:</strong></p><ol><li>Iterate through each character in the string.</li><li>If it’s an opening bracket <code>( [ {</code>, push it onto the stack.</li><li>If it’s a closing bracket, check if the stack is non-empty and the top matches the corresponding opening bracket.</li><li>If it matches, pop. Otherwise return false.</li><li>At the end, the stack should be empty.</li></ol>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "javaCode": "class Solution {\n    public boolean isValid(String s) {\n        Deque<Character> stack = new ArrayDeque<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(') stack.push(')');\n            else if (c == '[') stack.push(']');\n            else if (c == '{') stack.push('}');\n            else if (stack.isEmpty() || stack.pop() != c) return false;\n        }\n        return stack.isEmpty();\n    }\n}",
    "starterCode": "function isValid(s) {\n  // Return true if the parentheses string is valid\n  \n}",
    "solutionCode": "function isValid(s) {\n  var stack = [];\n  var map = { \")\": \"(\", \"]\": \"[\", \"}\": \"{\" };\n  for (var i = 0; i < s.length; i++) {\n    var c = s[i];\n    if (c === \"(\" || c === \"[\" || c === \"{\") {\n      stack.push(c);\n    } else {\n      if (stack.length === 0 || stack[stack.length - 1] !== map[c]) return false;\n      stack.pop();\n    }\n  }\n  return stack.length === 0;\n}",
    "testCode": "test(\"Simple valid\", isValid(\"()\"), true);\ntest(\"Multiple types\", isValid(\"()[]{}\"), true);\ntest(\"Mismatch\", isValid(\"(]\"), false);\ntest(\"Wrong order\", isValid(\"([)]\"), false);\ntest(\"Nested valid\", isValid(\"{[]}\"), true);\ntest(\"Empty string\", isValid(\"\"), true);\ntest(\"Unclosed\", isValid(\"(\"), false);"
  },
  {
    "id": "group-anagrams",
    "title": "Group Anagrams",
    "tier": "C",
    "tags": [
      "Hash Map",
      "String"
    ],
    "desc": "Given an array of strings <code>strs</code>, group the <strong>anagrams</strong> together. You can return the answer in any order.<br><br>An anagram is a word formed by rearranging the letters of another word, using all the original letters exactly once.",
    "examples": [
      {
        "input": "strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]",
        "output": "[[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]"
      },
      {
        "input": "strs = [\"\"]",
        "output": "[[\"\"]]"
      },
      {
        "input": "strs = [\"a\"]",
        "output": "[[\"a\"]]"
      }
    ],
    "approach": "<p><strong>Sorted key approach:</strong></p><ol><li>For each string, sort its characters to get a canonical key (e.g., \"eat\" → \"aet\").</li><li>Use a hash map where the key is the sorted string and the value is a list of original strings.</li><li>All anagrams will produce the same sorted key.</li><li>Return all the values from the map.</li></ol><p><strong>Alternative:</strong> Use a character count array as the key (e.g., \"1a1e1t\") to avoid sorting each string.</p>",
    "timeComplexity": "O(n * k log k) where k is max string length",
    "spaceComplexity": "O(n * k)",
    "javaCode": "class Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        Map<String, List<String>> map = new HashMap<>();\n        for (String s : strs) {\n            char[] chars = s.toCharArray();\n            Arrays.sort(chars);\n            String key = new String(chars);\n            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);\n        }\n        return new ArrayList<>(map.values());\n    }\n}",
    "starterCode": "function groupAnagrams(strs) {\n  // Group anagrams together and return array of groups\n  \n}",
    "solutionCode": "function groupAnagrams(strs) {\n  var map = {};\n  for (var i = 0; i < strs.length; i++) {\n    var key = strs[i].split(\"\").sort().join(\"\");\n    if (!map[key]) map[key] = [];\n    map[key].push(strs[i]);\n  }\n  return Object.values(map);\n}",
    "testCode": "var r1 = groupAnagrams([\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]);\nvar sorted1 = r1.map(function(g) { return g.sort(); }).sort(function(a,b) { return a[0].localeCompare(b[0]); });\ntest(\"Example 1\", sorted1, [[\"ate\",\"eat\",\"tea\"],[\"bat\"],[\"nat\",\"tan\"]]);\ntest(\"Empty string\", groupAnagrams([\"\"]), [[\"\"]]);\ntest(\"Single\", groupAnagrams([\"a\"]), [[\"a\"]]);"
  },
  {
    "id": "best-time-buy-sell-stock",
    "title": "Best Time to Buy and Sell Stock",
    "tier": "C",
    "tags": [
      "Array",
      "DP"
    ],
    "desc": "You are given an array <code>prices</code> where <code>prices[i]</code> is the price of a stock on the <em>i-th</em> day.<br><br>You want to maximize profit by choosing a single day to buy and a different day in the future to sell. Return the maximum profit. If no profit is possible, return <code>0</code>.",
    "examples": [
      {
        "input": "prices = [7,1,5,3,6,4]",
        "output": "5",
        "explanation": "Buy on day 2 (price=1), sell on day 5 (price=6), profit = 5."
      },
      {
        "input": "prices = [7,6,4,3,1]",
        "output": "0",
        "explanation": "No profitable transaction possible."
      }
    ],
    "approach": "<p><strong>Single pass — track minimum price:</strong></p><ol><li>Initialize <code>minPrice = Infinity</code> and <code>maxProfit = 0</code>.</li><li>For each price, update <code>minPrice = min(minPrice, price)</code>.</li><li>Update <code>maxProfit = max(maxProfit, price - minPrice)</code>.</li><li>Return <code>maxProfit</code>.</li></ol><p>At each day, we know the best time to have bought (the minimum so far) and compute the profit if we sold today.</p>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "javaCode": "class Solution {\n    public int maxProfit(int[] prices) {\n        int minPrice = Integer.MAX_VALUE;\n        int maxProfit = 0;\n        for (int price : prices) {\n            minPrice = Math.min(minPrice, price);\n            maxProfit = Math.max(maxProfit, price - minPrice);\n        }\n        return maxProfit;\n    }\n}",
    "starterCode": "function maxProfit(prices) {\n  // Return max profit from one buy and one sell\n  \n}",
    "solutionCode": "function maxProfit(prices) {\n  var minPrice = Infinity;\n  var maxProfit = 0;\n  for (var i = 0; i < prices.length; i++) {\n    if (prices[i] < minPrice) minPrice = prices[i];\n    var profit = prices[i] - minPrice;\n    if (profit > maxProfit) maxProfit = profit;\n  }\n  return maxProfit;\n}",
    "testCode": "test(\"Example 1\", maxProfit([7,1,5,3,6,4]), 5);\ntest(\"Decreasing\", maxProfit([7,6,4,3,1]), 0);\ntest(\"Single day\", maxProfit([5]), 0);\ntest(\"Two days profit\", maxProfit([1,5]), 4);\ntest(\"Best at end\", maxProfit([3,1,4,8,2,9]), 8);"
  },
  {
    "id": "longest-substring-no-repeat",
    "title": "Longest Substring Without Repeating Characters",
    "tier": "C",
    "tags": [
      "Sliding Window",
      "Hash Map"
    ],
    "desc": "Given a string <code>s</code>, find the length of the <strong>longest substring</strong> without repeating characters.",
    "examples": [
      {
        "input": "s = \"abcabcbb\"",
        "output": "3",
        "explanation": "The answer is \"abc\", with length 3."
      },
      {
        "input": "s = \"bbbbb\"",
        "output": "1"
      },
      {
        "input": "s = \"pwwkew\"",
        "output": "3",
        "explanation": "The answer is \"wke\"."
      }
    ],
    "approach": "<p><strong>Sliding window with Hash Map:</strong></p><ol><li>Maintain a window <code>[left, right]</code> and a Map storing each character's most recent index.</li><li>Expand <code>right</code> one character at a time.</li><li>If <code>s[right]</code> is already in the map and its index ≥ <code>left</code>, move <code>left</code> to <code>map[s[right]] + 1</code> to skip past the duplicate.</li><li>Update the map with the current index of <code>s[right]</code>.</li><li>Track <code>maxLen = max(maxLen, right - left + 1)</code>.</li></ol>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(min(n, alphabet size))",
    "javaCode": "class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        Map<Character, Integer> map = new HashMap<>();\n        int maxLen = 0, left = 0;\n        for (int right = 0; right < s.length(); right++) {\n            char c = s.charAt(right);\n            if (map.containsKey(c) && map.get(c) >= left) {\n                left = map.get(c) + 1;\n            }\n            map.put(c, right);\n            maxLen = Math.max(maxLen, right - left + 1);\n        }\n        return maxLen;\n    }\n}",
    "starterCode": "function lengthOfLongestSubstring(s) {\n  // Return length of longest substring without repeating chars\n  \n}",
    "solutionCode": "function lengthOfLongestSubstring(s) {\n  var map = new Map();\n  var maxLen = 0, left = 0;\n  for (var right = 0; right < s.length; right++) {\n    var c = s[right];\n    if (map.has(c) && map.get(c) >= left) {\n      left = map.get(c) + 1;\n    }\n    map.set(c, right);\n    maxLen = Math.max(maxLen, right - left + 1);\n  }\n  return maxLen;\n}",
    "testCode": "test(\"abcabcbb\", lengthOfLongestSubstring(\"abcabcbb\"), 3);\ntest(\"bbbbb\", lengthOfLongestSubstring(\"bbbbb\"), 1);\ntest(\"pwwkew\", lengthOfLongestSubstring(\"pwwkew\"), 3);\ntest(\"Empty\", lengthOfLongestSubstring(\"\"), 0);\ntest(\"All unique\", lengthOfLongestSubstring(\"abcdef\"), 6);"
  },
  {
    "id": "subarray-sum-equals-k",
    "title": "Subarray Sum Equals K",
    "tier": "C",
    "tags": [
      "Hash Map",
      "Prefix Sum"
    ],
    "desc": "Given an array of integers <code>nums</code> and an integer <code>k</code>, return the total number of subarrays whose sum equals to <code>k</code>.<br><br>A subarray is a contiguous non-empty sequence of elements.",
    "examples": [
      {
        "input": "nums = [1,1,1], k = 2",
        "output": "2"
      },
      {
        "input": "nums = [1,2,3], k = 3",
        "output": "2"
      }
    ],
    "approach": "<p><strong>Brute Force (O(n²)):</strong> Check all subarrays.</p><p><strong>Optimal — Prefix Sum + Hash Map:</strong></p><ol><li>Maintain a running <code>prefixSum</code> and a map counting how many times each prefix sum has occurred.</li><li>Initialize the map with <code>{0: 1}</code> (empty prefix).</li><li>At each index, if <code>prefixSum - k</code> exists in the map, those are subarrays ending here that sum to k.</li><li>Add <code>map[prefixSum - k]</code> to the count.</li><li>Increment <code>map[prefixSum]</code>.</li></ol><p>Key insight: if <code>prefix[j] - prefix[i] = k</code>, then the subarray from <code>i+1</code> to <code>j</code> sums to k.</p>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "javaCode": "class Solution {\n    public int subarraySum(int[] nums, int k) {\n        Map<Integer, Integer> map = new HashMap<>();\n        map.put(0, 1);\n        int sum = 0, count = 0;\n        for (int n : nums) {\n            sum += n;\n            count += map.getOrDefault(sum - k, 0);\n            map.merge(sum, 1, Integer::sum);\n        }\n        return count;\n    }\n}",
    "starterCode": "function subarraySum(nums, k) {\n  // Return count of subarrays that sum to k\n  \n}",
    "solutionCode": "function subarraySum(nums, k) {\n  var map = new Map();\n  map.set(0, 1);\n  var sum = 0, count = 0;\n  for (var i = 0; i < nums.length; i++) {\n    sum += nums[i];\n    if (map.has(sum - k)) count += map.get(sum - k);\n    map.set(sum, (map.get(sum) || 0) + 1);\n  }\n  return count;\n}",
    "testCode": "test(\"Example 1\", subarraySum([1,1,1], 2), 2);\ntest(\"Example 2\", subarraySum([1,2,3], 3), 2);\ntest(\"Negative numbers\", subarraySum([1,-1,0], 0), 3);\ntest(\"Single element\", subarraySum([3], 3), 1);\ntest(\"No match\", subarraySum([1,2,3], 7), 0);"
  },
  {
    "id": "sort-colors",
    "title": "Sort Colors",
    "tier": "C",
    "tags": [
      "Array",
      "Two Pointers"
    ],
    "desc": "Given an array <code>nums</code> with <code>n</code> objects colored red (0), white (1), or blue (2), sort them <strong>in-place</strong> so that objects of the same color are adjacent, in the order 0, 1, 2.<br><br>You must solve this without using the library sort function. Try to do it in one pass.",
    "examples": [
      {
        "input": "nums = [2,0,2,1,1,0]",
        "output": "[0,0,1,1,2,2]"
      },
      {
        "input": "nums = [2,0,1]",
        "output": "[0,1,2]"
      }
    ],
    "approach": "<p><strong>Dutch National Flag (One pass, three pointers):</strong></p><ol><li>Maintain three pointers: <code>low = 0</code>, <code>mid = 0</code>, <code>high = n - 1</code>.</li><li>While <code>mid &lt;= high</code>:<ul><li>If <code>nums[mid] === 0</code>: swap with <code>nums[low]</code>, increment both <code>low</code> and <code>mid</code>.</li><li>If <code>nums[mid] === 1</code>: just increment <code>mid</code>.</li><li>If <code>nums[mid] === 2</code>: swap with <code>nums[high]</code>, decrement <code>high</code> (don't increment mid — the swapped element needs checking).</li></ul></li></ol>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "javaCode": "class Solution {\n    public void sortColors(int[] nums) {\n        int low = 0, mid = 0, high = nums.length - 1;\n        while (mid <= high) {\n            if (nums[mid] == 0) {\n                int temp = nums[low]; nums[low] = nums[mid]; nums[mid] = temp;\n                low++; mid++;\n            } else if (nums[mid] == 1) {\n                mid++;\n            } else {\n                int temp = nums[mid]; nums[mid] = nums[high]; nums[high] = temp;\n                high--;\n            }\n        }\n    }\n}",
    "starterCode": "function sortColors(nums) {\n  // Sort in-place: 0s, then 1s, then 2s\n  // Modify the array directly and return it\n  \n  return nums;\n}",
    "solutionCode": "function sortColors(nums) {\n  var low = 0, mid = 0, high = nums.length - 1;\n  while (mid <= high) {\n    if (nums[mid] === 0) {\n      var tmp = nums[low]; nums[low] = nums[mid]; nums[mid] = tmp;\n      low++; mid++;\n    } else if (nums[mid] === 1) {\n      mid++;\n    } else {\n      var tmp2 = nums[mid]; nums[mid] = nums[high]; nums[high] = tmp2;\n      high--;\n    }\n  }\n  return nums;\n}",
    "testCode": "test(\"Example 1\", sortColors([2,0,2,1,1,0]), [0,0,1,1,2,2]);\ntest(\"Example 2\", sortColors([2,0,1]), [0,1,2]);\ntest(\"Already sorted\", sortColors([0,0,1,1,2,2]), [0,0,1,1,2,2]);\ntest(\"All same\", sortColors([1,1,1]), [1,1,1]);\ntest(\"Reverse\", sortColors([2,1,0]), [0,1,2]);"
  },
  {
    "id": "merge-intervals",
    "title": "Merge Intervals",
    "tier": "B",
    "tags": [
      "Array",
      "Sorting"
    ],
    "desc": "Given an array of <code>intervals</code> where <code>intervals[i] = [start_i, end_i]</code>, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
    "examples": [
      {
        "input": "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        "output": "[[1,6],[8,10],[15,18]]"
      },
      {
        "input": "intervals = [[1,4],[4,5]]",
        "output": "[[1,5]]"
      }
    ],
    "approach": "<p><strong>Sort then merge:</strong></p><ol><li>Sort intervals by start time.</li><li>Initialize result with the first interval.</li><li>For each subsequent interval, compare its start with the end of the last merged interval.</li><li>If overlapping (start &lt;= last end), extend the last interval: <code>last[1] = max(last[1], current[1])</code>.</li><li>Otherwise, add the current interval to the result.</li></ol>",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n)",
    "javaCode": "class Solution {\n    public int[][] merge(int[][] intervals) {\n        Arrays.sort(intervals, (a, b) -> a[0] - b[0]);\n        List<int[]> merged = new ArrayList<>();\n        merged.add(intervals[0]);\n        for (int i = 1; i < intervals.length; i++) {\n            int[] last = merged.get(merged.size() - 1);\n            if (intervals[i][0] <= last[1]) {\n                last[1] = Math.max(last[1], intervals[i][1]);\n            } else {\n                merged.add(intervals[i]);\n            }\n        }\n        return merged.toArray(new int[0][]);\n    }\n}",
    "starterCode": "function merge(intervals) {\n  // Merge overlapping intervals\n  \n}",
    "solutionCode": "function merge(intervals) {\n  if (intervals.length <= 1) return intervals;\n  intervals.sort(function(a, b) { return a[0] - b[0]; });\n  var merged = [intervals[0]];\n  for (var i = 1; i < intervals.length; i++) {\n    var last = merged[merged.length - 1];\n    if (intervals[i][0] <= last[1]) {\n      last[1] = Math.max(last[1], intervals[i][1]);\n    } else {\n      merged.push(intervals[i]);\n    }\n  }\n  return merged;\n}",
    "testCode": "test(\"Example 1\", merge([[1,3],[2,6],[8,10],[15,18]]), [[1,6],[8,10],[15,18]]);\ntest(\"Touching\", merge([[1,4],[4,5]]), [[1,5]]);\ntest(\"No overlap\", merge([[1,2],[3,4]]), [[1,2],[3,4]]);\ntest(\"Single\", merge([[1,5]]), [[1,5]]);\ntest(\"All overlap\", merge([[1,4],[2,3],[3,6]]), [[1,6]]);"
  },
  {
    "id": "top-k-frequent",
    "title": "Top K Frequent Elements",
    "tier": "B",
    "tags": [
      "Hash Map",
      "Sorting"
    ],
    "desc": "Given an integer array <code>nums</code> and an integer <code>k</code>, return the <code>k</code> most frequent elements. You may return the answer in any order.",
    "examples": [
      {
        "input": "nums = [1,1,1,2,2,3], k = 2",
        "output": "[1, 2]"
      },
      {
        "input": "nums = [1], k = 1",
        "output": "[1]"
      }
    ],
    "approach": "<p><strong>Frequency map + Bucket sort (O(n)):</strong></p><ol><li>Count frequencies using a hash map.</li><li>Create buckets where index = frequency. Place elements into their frequency bucket.</li><li>Iterate buckets from highest to lowest, collecting elements until we have k.</li></ol><p><strong>Alternative:</strong> Use a min-heap of size k — O(n log k).</p>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "javaCode": "class Solution {\n    public int[] topKFrequent(int[] nums, int k) {\n        Map<Integer, Integer> freq = new HashMap<>();\n        for (int n : nums) freq.merge(n, 1, Integer::sum);\n\n        List<Integer>[] buckets = new List[nums.length + 1];\n        for (var entry : freq.entrySet()) {\n            int f = entry.getValue();\n            if (buckets[f] == null) buckets[f] = new ArrayList<>();\n            buckets[f].add(entry.getKey());\n        }\n\n        int[] result = new int[k];\n        int idx = 0;\n        for (int i = buckets.length - 1; i >= 0 && idx < k; i--) {\n            if (buckets[i] != null) {\n                for (int val : buckets[i]) {\n                    result[idx++] = val;\n                    if (idx == k) break;\n                }\n            }\n        }\n        return result;\n    }\n}",
    "starterCode": "function topKFrequent(nums, k) {\n  // Return the k most frequent elements\n  \n}",
    "solutionCode": "function topKFrequent(nums, k) {\n  var freq = {};\n  for (var i = 0; i < nums.length; i++) {\n    freq[nums[i]] = (freq[nums[i]] || 0) + 1;\n  }\n  var buckets = new Array(nums.length + 1);\n  for (var num in freq) {\n    var f = freq[num];\n    if (!buckets[f]) buckets[f] = [];\n    buckets[f].push(Number(num));\n  }\n  var result = [];\n  for (var j = buckets.length - 1; j >= 0 && result.length < k; j--) {\n    if (buckets[j]) {\n      for (var m = 0; m < buckets[j].length && result.length < k; m++) {\n        result.push(buckets[j][m]);\n      }\n    }\n  }\n  return result;\n}",
    "testCode": "test(\"Example 1\", topKFrequent([1,1,1,2,2,3], 2).sort(), [1,2]);\ntest(\"Single\", topKFrequent([1], 1), [1]);\ntest(\"All same freq\", topKFrequent([1,2,3], 2).sort(), topKFrequent([1,2,3], 2).sort());"
  },
  {
    "id": "kth-largest-element",
    "title": "Kth Largest Element in an Array",
    "tier": "B",
    "tags": [
      "Array",
      "Sorting"
    ],
    "desc": "Given an integer array <code>nums</code> and an integer <code>k</code>, return the <code>k-th</code> largest element in the array.<br><br>Note that it is the k-th largest element in sorted order, not the k-th distinct element.",
    "examples": [
      {
        "input": "nums = [3,2,1,5,6,4], k = 2",
        "output": "5"
      },
      {
        "input": "nums = [3,2,3,1,2,4,5,5,6], k = 4",
        "output": "4"
      }
    ],
    "approach": "<p><strong>Sort (O(n log n)):</strong> Sort descending and return element at index k-1.</p><p><strong>Quickselect (O(n) average):</strong> Partition like quicksort but only recurse into the side containing the k-th element. Expected O(n) but worst case O(n²).</p><p><strong>Min-heap of size k (O(n log k)):</strong> Maintain a heap of the k largest elements seen so far. The root is the k-th largest.</p>",
    "timeComplexity": "O(n log n) with sort",
    "spaceComplexity": "O(1) with sort",
    "javaCode": "class Solution {\n    public int findKthLargest(int[] nums, int k) {\n        Arrays.sort(nums);\n        return nums[nums.length - k];\n    }\n}",
    "starterCode": "function findKthLargest(nums, k) {\n  // Return the k-th largest element\n  \n}",
    "solutionCode": "function findKthLargest(nums, k) {\n  nums.sort(function(a, b) { return b - a; });\n  return nums[k - 1];\n}",
    "testCode": "test(\"Example 1\", findKthLargest([3,2,1,5,6,4], 2), 5);\ntest(\"Example 2\", findKthLargest([3,2,3,1,2,4,5,5,6], 4), 4);\ntest(\"k=1 (max)\", findKthLargest([1], 1), 1);\ntest(\"Duplicates\", findKthLargest([2,2,2], 2), 2);"
  },
  {
    "id": "validate-bst",
    "title": "Validate Binary Search Tree",
    "tier": "B",
    "tags": [
      "Tree",
      "DFS"
    ],
    "desc": "Given the <code>root</code> of a binary tree, determine if it is a valid <strong>binary search tree (BST)</strong>.<br><br>A valid BST has: left subtree values all less than the node, right subtree values all greater, and both subtrees are also valid BSTs.",
    "examples": [
      {
        "input": "root = [2,1,3]",
        "output": "true"
      },
      {
        "input": "root = [5,1,4,null,null,3,6]",
        "output": "false",
        "explanation": "The root's right child is 4, which is less than 5."
      }
    ],
    "approach": "<p><strong>Recursive with bounds:</strong></p><ol><li>Each node must be within a valid range <code>(min, max)</code>.</li><li>The root can be anything: range is <code>(-Infinity, Infinity)</code>.</li><li>For the left child, the max becomes the parent's value.</li><li>For the right child, the min becomes the parent's value.</li><li>If any node violates its range, return false.</li></ol><p><strong>Alternative:</strong> Inorder traversal should produce a strictly increasing sequence.</p>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(h)",
    "javaCode": "class Solution {\n    public boolean isValidBST(TreeNode root) {\n        return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);\n    }\n\n    private boolean validate(TreeNode node, long min, long max) {\n        if (node == null) return true;\n        if (node.val <= min || node.val >= max) return false;\n        return validate(node.left, min, node.val) &&\n               validate(node.right, node.val, max);\n    }\n}",
    "starterCode": "function isValidBST(root) {\n  // Return true if the binary tree is a valid BST\n  \n}",
    "solutionCode": "function isValidBST(root) {\n  function validate(node, min, max) {\n    if (node === null) return true;\n    if (node.val <= min || node.val >= max) return false;\n    return validate(node.left, min, node.val) && validate(node.right, node.val, max);\n  }\n  return validate(root, -Infinity, Infinity);\n}",
    "testCode": "test(\"Valid BST\", isValidBST(arrayToTree([2,1,3])), true);\ntest(\"Invalid BST\", isValidBST(arrayToTree([5,1,4,null,null,3,6])), false);\ntest(\"Empty tree\", isValidBST(null), true);\ntest(\"Single node\", isValidBST(arrayToTree([1])), true);\ntest(\"Equal values invalid\", isValidBST(arrayToTree([2,2,2])), false);"
  },
  {
    "id": "number-of-islands",
    "title": "Number of Islands",
    "tier": "B",
    "tags": [
      "Graph",
      "DFS"
    ],
    "desc": "Given an <code>m x n</code> 2D grid of <code>\"1\"</code>s (land) and <code>\"0\"</code>s (water), return the <strong>number of islands</strong>.<br><br>An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.",
    "examples": [
      {
        "input": "grid = [[\"1\",\"1\",\"1\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"0\",\"0\"]]",
        "output": "1"
      },
      {
        "input": "grid = [[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"1\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"1\",\"1\"]]",
        "output": "3"
      }
    ],
    "approach": "<p><strong>DFS flood fill:</strong></p><ol><li>Iterate through every cell in the grid.</li><li>When you find a <code>\"1\"</code>, increment the island count and start a DFS.</li><li>The DFS marks all connected land cells as <code>\"0\"</code> (visited) by exploring up, down, left, right.</li><li>Each DFS call covers one entire island.</li></ol><p><strong>BFS alternative:</strong> Same idea but use a queue instead of recursion.</p>",
    "timeComplexity": "O(m * n)",
    "spaceComplexity": "O(m * n) worst case for DFS stack",
    "javaCode": "class Solution {\n    public int numIslands(char[][] grid) {\n        int count = 0;\n        for (int i = 0; i < grid.length; i++) {\n            for (int j = 0; j < grid[0].length; j++) {\n                if (grid[i][j] == '1') {\n                    count++;\n                    dfs(grid, i, j);\n                }\n            }\n        }\n        return count;\n    }\n\n    private void dfs(char[][] grid, int r, int c) {\n        if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] == '0') return;\n        grid[r][c] = '0';\n        dfs(grid, r + 1, c);\n        dfs(grid, r - 1, c);\n        dfs(grid, r, c + 1);\n        dfs(grid, r, c - 1);\n    }\n}",
    "starterCode": "function numIslands(grid) {\n  // Return the number of islands in the grid\n  // grid is a 2D array of \"1\" (land) and \"0\" (water)\n  \n}",
    "solutionCode": "function numIslands(grid) {\n  if (!grid || grid.length === 0) return 0;\n  var count = 0;\n  var rows = grid.length, cols = grid[0].length;\n  function dfs(r, c) {\n    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === \"0\") return;\n    grid[r][c] = \"0\";\n    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);\n  }\n  for (var i = 0; i < rows; i++) {\n    for (var j = 0; j < cols; j++) {\n      if (grid[i][j] === \"1\") {\n        count++;\n        dfs(i, j);\n      }\n    }\n  }\n  return count;\n}",
    "testCode": "test(\"One island\", numIslands([[\"1\",\"1\",\"1\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"0\",\"0\"]]), 1);\ntest(\"Three islands\", numIslands([[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"1\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"1\",\"1\"]]), 3);\ntest(\"All water\", numIslands([[\"0\",\"0\"],[\"0\",\"0\"]]), 0);\ntest(\"All land\", numIslands([[\"1\",\"1\"],[\"1\",\"1\"]]), 1);"
  },
  {
    "id": "three-sum",
    "title": "3Sum",
    "tier": "A",
    "tags": [
      "Array",
      "Two Pointers"
    ],
    "desc": "Given an integer array <code>nums</code>, return all the triplets <code>[nums[i], nums[j], nums[k]]</code> such that <code>i != j</code>, <code>i != k</code>, <code>j != k</code>, and <code>nums[i] + nums[j] + nums[k] == 0</code>.<br><br>The solution set must not contain duplicate triplets.",
    "examples": [
      {
        "input": "nums = [-1,0,1,2,-1,-4]",
        "output": "[[-1,-1,2],[-1,0,1]]"
      },
      {
        "input": "nums = [0,1,1]",
        "output": "[]"
      },
      {
        "input": "nums = [0,0,0]",
        "output": "[[0,0,0]]"
      }
    ],
    "approach": "<p><strong>Sort + Two Pointers:</strong></p><ol><li>Sort the array.</li><li>Fix one element <code>nums[i]</code> and use two pointers on the remaining subarray to find pairs that sum to <code>-nums[i]</code>.</li><li>Skip duplicate values for <code>i</code> to avoid duplicate triplets.</li><li>For the two-pointer part: if sum is too small, move left pointer right; if too large, move right pointer left. When found, skip duplicates for both pointers.</li></ol>",
    "timeComplexity": "O(n²)",
    "spaceComplexity": "O(1) excluding output",
    "javaCode": "class Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> result = new ArrayList<>();\n        for (int i = 0; i < nums.length - 2; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;\n            int left = i + 1, right = nums.length - 1;\n            while (left < right) {\n                int sum = nums[i] + nums[left] + nums[right];\n                if (sum == 0) {\n                    result.add(List.of(nums[i], nums[left], nums[right]));\n                    while (left < right && nums[left] == nums[left + 1]) left++;\n                    while (left < right && nums[right] == nums[right - 1]) right--;\n                    left++; right--;\n                } else if (sum < 0) left++;\n                else right--;\n            }\n        }\n        return result;\n    }\n}",
    "starterCode": "function threeSum(nums) {\n  // Return all unique triplets that sum to 0\n  \n}",
    "solutionCode": "function threeSum(nums) {\n  nums.sort(function(a, b) { return a - b; });\n  var result = [];\n  for (var i = 0; i < nums.length - 2; i++) {\n    if (i > 0 && nums[i] === nums[i - 1]) continue;\n    var left = i + 1, right = nums.length - 1;\n    while (left < right) {\n      var sum = nums[i] + nums[left] + nums[right];\n      if (sum === 0) {\n        result.push([nums[i], nums[left], nums[right]]);\n        while (left < right && nums[left] === nums[left + 1]) left++;\n        while (left < right && nums[right] === nums[right - 1]) right--;\n        left++; right--;\n      } else if (sum < 0) left++;\n      else right--;\n    }\n  }\n  return result;\n}",
    "testCode": "test(\"Example 1\", threeSum([-1,0,1,2,-1,-4]), [[-1,-1,2],[-1,0,1]]);\ntest(\"No triplets\", threeSum([0,1,1]), []);\ntest(\"All zeros\", threeSum([0,0,0]), [[0,0,0]]);\ntest(\"Empty\", threeSum([]), []);"
  },
  {
    "id": "four-sum",
    "title": "4Sum",
    "tier": "A",
    "tags": [
      "Array",
      "Two Pointers"
    ],
    "desc": "Given an array <code>nums</code> of <code>n</code> integers, return all unique quadruplets <code>[nums[a], nums[b], nums[c], nums[d]]</code> such that <code>nums[a] + nums[b] + nums[c] + nums[d] == target</code>.<br><br>The solution set must not contain duplicate quadruplets.",
    "examples": [
      {
        "input": "nums = [1,0,-1,0,-2,2], target = 0",
        "output": "[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]"
      },
      {
        "input": "nums = [2,2,2,2,2], target = 8",
        "output": "[[2,2,2,2]]"
      }
    ],
    "approach": "<p><strong>Sort + Two loops + Two Pointers:</strong></p><ol><li>Sort the array.</li><li>Fix two elements with nested loops (indices <code>i</code> and <code>j</code>).</li><li>Use two pointers for the remaining two elements, searching for <code>target - nums[i] - nums[j]</code>.</li><li>Skip duplicates at every level to avoid duplicate quadruplets.</li></ol><p>This extends the 3Sum pattern with one additional loop.</p>",
    "timeComplexity": "O(n³)",
    "spaceComplexity": "O(1) excluding output",
    "javaCode": "class Solution {\n    public List<List<Integer>> fourSum(int[] nums, int target) {\n        Arrays.sort(nums);\n        List<List<Integer>> result = new ArrayList<>();\n        for (int i = 0; i < nums.length - 3; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;\n            for (int j = i + 1; j < nums.length - 2; j++) {\n                if (j > i + 1 && nums[j] == nums[j - 1]) continue;\n                int left = j + 1, right = nums.length - 1;\n                while (left < right) {\n                    long sum = (long) nums[i] + nums[j] + nums[left] + nums[right];\n                    if (sum == target) {\n                        result.add(List.of(nums[i], nums[j], nums[left], nums[right]));\n                        while (left < right && nums[left] == nums[left + 1]) left++;\n                        while (left < right && nums[right] == nums[right - 1]) right--;\n                        left++; right--;\n                    } else if (sum < target) left++;\n                    else right--;\n                }\n            }\n        }\n        return result;\n    }\n}",
    "starterCode": "function fourSum(nums, target) {\n  // Return all unique quadruplets that sum to target\n  \n}",
    "solutionCode": "function fourSum(nums, target) {\n  nums.sort(function(a, b) { return a - b; });\n  var result = [];\n  for (var i = 0; i < nums.length - 3; i++) {\n    if (i > 0 && nums[i] === nums[i - 1]) continue;\n    for (var j = i + 1; j < nums.length - 2; j++) {\n      if (j > i + 1 && nums[j] === nums[j - 1]) continue;\n      var left = j + 1, right = nums.length - 1;\n      while (left < right) {\n        var sum = nums[i] + nums[j] + nums[left] + nums[right];\n        if (sum === target) {\n          result.push([nums[i], nums[j], nums[left], nums[right]]);\n          while (left < right && nums[left] === nums[left + 1]) left++;\n          while (left < right && nums[right] === nums[right - 1]) right--;\n          left++; right--;\n        } else if (sum < target) left++;\n        else right--;\n      }\n    }\n  }\n  return result;\n}",
    "testCode": "test(\"Example 1\", fourSum([1,0,-1,0,-2,2], 0), [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]);\ntest(\"All same\", fourSum([2,2,2,2,2], 8), [[2,2,2,2]]);\ntest(\"Empty\", fourSum([], 0), []);"
  },
  {
    "id": "binary-tree-max-path-sum",
    "title": "Binary Tree Maximum Path Sum",
    "tier": "A",
    "tags": [
      "Tree",
      "DFS"
    ],
    "desc": "A <strong>path</strong> in a binary tree is a sequence of nodes where each pair of adjacent nodes has an edge. A node can only appear in the path at most once. The path does <strong>not</strong> need to pass through the root.<br><br>Find the maximum <strong>path sum</strong> of any non-empty path.",
    "examples": [
      {
        "input": "root = [1,2,3]",
        "output": "6",
        "explanation": "Path: 2 -> 1 -> 3"
      },
      {
        "input": "root = [-10,9,20,null,null,15,7]",
        "output": "42",
        "explanation": "Path: 15 -> 20 -> 7"
      }
    ],
    "approach": "<p><strong>DFS with global max:</strong></p><ol><li>At each node, compute the max \"single path\" sum going down through it (either left or right child, not both).</li><li>The max path <em>through</em> this node (using both children) is <code>node.val + leftGain + rightGain</code> where gains are clamped to 0.</li><li>Update global max with the \"through\" value.</li><li>Return <code>node.val + max(leftGain, rightGain)</code> to the parent (can only extend one way).</li></ol>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(h)",
    "javaCode": "class Solution {\n    int maxSum = Integer.MIN_VALUE;\n\n    public int maxPathSum(TreeNode root) {\n        dfs(root);\n        return maxSum;\n    }\n\n    private int dfs(TreeNode node) {\n        if (node == null) return 0;\n        int left = Math.max(0, dfs(node.left));\n        int right = Math.max(0, dfs(node.right));\n        maxSum = Math.max(maxSum, node.val + left + right);\n        return node.val + Math.max(left, right);\n    }\n}",
    "starterCode": "function maxPathSum(root) {\n  // Return the maximum path sum in the binary tree\n  \n}",
    "solutionCode": "function maxPathSum(root) {\n  var maxSum = -Infinity;\n  function dfs(node) {\n    if (node === null) return 0;\n    var left = Math.max(0, dfs(node.left));\n    var right = Math.max(0, dfs(node.right));\n    maxSum = Math.max(maxSum, node.val + left + right);\n    return node.val + Math.max(left, right);\n  }\n  dfs(root);\n  return maxSum;\n}",
    "testCode": "test(\"Path 2->1->3\", maxPathSum(arrayToTree([1,2,3])), 6);\ntest(\"Path 15->20->7\", maxPathSum(arrayToTree([-10,9,20,null,null,15,7])), 42);\ntest(\"Single negative\", maxPathSum(arrayToTree([-3])), -3);\ntest(\"All negative\", maxPathSum(arrayToTree([-2,-1,-3])), -1);"
  },
  {
    "id": "serialize-deserialize-bt",
    "title": "Serialize and Deserialize Binary Tree",
    "tier": "A",
    "tags": [
      "Tree",
      "BFS"
    ],
    "desc": "Design an algorithm to serialize a binary tree to a string and deserialize that string back to the original tree structure.<br><br>There is no restriction on how the serialization/deserialization algorithm should work — it just needs to ensure that a binary tree can be serialized to a string and this string can be deserialized back.",
    "examples": [
      {
        "input": "root = [1,2,3,null,null,4,5]",
        "output": "[1,2,3,null,null,4,5]"
      }
    ],
    "approach": "<p><strong>Level-order (BFS) approach:</strong></p><p><strong>Serialize:</strong></p><ol><li>BFS traversal, recording each node's value. Use \"null\" for missing children.</li><li>Join values with commas.</li></ol><p><strong>Deserialize:</strong></p><ol><li>Split the string by commas.</li><li>Create the root from the first value.</li><li>Use a queue: for each node, the next two values are its left and right children.</li></ol>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "javaCode": "public class Codec {\n    public String serialize(TreeNode root) {\n        if (root == null) return \"\";\n        StringBuilder sb = new StringBuilder();\n        Queue<TreeNode> queue = new LinkedList<>();\n        queue.add(root);\n        while (!queue.isEmpty()) {\n            TreeNode node = queue.poll();\n            if (node == null) { sb.append(\"null,\"); continue; }\n            sb.append(node.val).append(\",\");\n            queue.add(node.left);\n            queue.add(node.right);\n        }\n        return sb.toString();\n    }\n\n    public TreeNode deserialize(String data) {\n        if (data.isEmpty()) return null;\n        String[] vals = data.split(\",\");\n        TreeNode root = new TreeNode(Integer.parseInt(vals[0]));\n        Queue<TreeNode> queue = new LinkedList<>();\n        queue.add(root);\n        int i = 1;\n        while (!queue.isEmpty() && i < vals.length) {\n            TreeNode node = queue.poll();\n            if (!vals[i].equals(\"null\")) {\n                node.left = new TreeNode(Integer.parseInt(vals[i]));\n                queue.add(node.left);\n            }\n            i++;\n            if (i < vals.length && !vals[i].equals(\"null\")) {\n                node.right = new TreeNode(Integer.parseInt(vals[i]));\n                queue.add(node.right);\n            }\n            i++;\n        }\n        return root;\n    }\n}",
    "starterCode": "function serialize(root) {\n  // Convert tree to string\n  \n}\n\nfunction deserialize(data) {\n  // Convert string back to tree\n  \n}",
    "solutionCode": "function serialize(root) {\n  if (!root) return \"\";\n  var result = [];\n  var queue = [root];\n  while (queue.length) {\n    var node = queue.shift();\n    if (node === null) { result.push(\"null\"); continue; }\n    result.push(String(node.val));\n    queue.push(node.left);\n    queue.push(node.right);\n  }\n  return result.join(\",\");\n}\n\nfunction deserialize(data) {\n  if (!data) return null;\n  var vals = data.split(\",\");\n  var root = new TreeNode(parseInt(vals[0]));\n  var queue = [root];\n  var i = 1;\n  while (queue.length && i < vals.length) {\n    var node = queue.shift();\n    if (vals[i] !== \"null\") {\n      node.left = new TreeNode(parseInt(vals[i]));\n      queue.push(node.left);\n    }\n    i++;\n    if (i < vals.length && vals[i] !== \"null\") {\n      node.right = new TreeNode(parseInt(vals[i]));\n      queue.push(node.right);\n    }\n    i++;\n  }\n  return root;\n}",
    "testCode": "var t1 = arrayToTree([1,2,3,null,null,4,5]);\ntest(\"Round-trip\", treeToArray(deserialize(serialize(t1))), [1,2,3,null,null,4,5]);\ntest(\"Empty tree\", deserialize(serialize(null)), null);\ntest(\"Single node\", treeToArray(deserialize(serialize(arrayToTree([1])))), [1]);"
  },
  {
    "id": "course-schedule",
    "title": "Course Schedule",
    "tier": "A",
    "tags": [
      "Graph",
      "Topological Sort"
    ],
    "desc": "There are <code>numCourses</code> courses labeled <code>0</code> to <code>numCourses - 1</code>. You are given an array <code>prerequisites</code> where <code>prerequisites[i] = [a, b]</code> means you must take course <code>b</code> before course <code>a</code>.<br><br>Return <code>true</code> if you can finish all courses (no circular dependency).",
    "examples": [
      {
        "input": "numCourses = 2, prerequisites = [[1,0]]",
        "output": "true",
        "explanation": "Take course 0 then 1."
      },
      {
        "input": "numCourses = 2, prerequisites = [[1,0],[0,1]]",
        "output": "false",
        "explanation": "Circular dependency."
      }
    ],
    "approach": "<p><strong>Topological Sort (BFS — Kahn's Algorithm):</strong></p><ol><li>Build adjacency list and compute in-degrees for each node.</li><li>Add all nodes with in-degree 0 to a queue.</li><li>Process the queue: for each node, decrement in-degrees of its neighbors. If a neighbor reaches 0, add to queue.</li><li>Count processed nodes. If count equals numCourses, all courses can be finished (no cycle).</li></ol><p><strong>DFS alternative:</strong> Detect a cycle using three states: unvisited, visiting, visited.</p>",
    "timeComplexity": "O(V + E)",
    "spaceComplexity": "O(V + E)",
    "javaCode": "class Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        List<List<Integer>> adj = new ArrayList<>();\n        int[] inDegree = new int[numCourses];\n        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());\n        for (int[] pre : prerequisites) {\n            adj.get(pre[1]).add(pre[0]);\n            inDegree[pre[0]]++;\n        }\n        Queue<Integer> queue = new LinkedList<>();\n        for (int i = 0; i < numCourses; i++) {\n            if (inDegree[i] == 0) queue.add(i);\n        }\n        int count = 0;\n        while (!queue.isEmpty()) {\n            int course = queue.poll();\n            count++;\n            for (int next : adj.get(course)) {\n                if (--inDegree[next] == 0) queue.add(next);\n            }\n        }\n        return count == numCourses;\n    }\n}",
    "starterCode": "function canFinish(numCourses, prerequisites) {\n  // Return true if all courses can be finished\n  \n}",
    "solutionCode": "function canFinish(numCourses, prerequisites) {\n  var adj = [];\n  var inDegree = new Array(numCourses).fill(0);\n  for (var i = 0; i < numCourses; i++) adj.push([]);\n  for (var k = 0; k < prerequisites.length; k++) {\n    adj[prerequisites[k][1]].push(prerequisites[k][0]);\n    inDegree[prerequisites[k][0]]++;\n  }\n  var queue = [];\n  for (var j = 0; j < numCourses; j++) {\n    if (inDegree[j] === 0) queue.push(j);\n  }\n  var count = 0;\n  while (queue.length) {\n    var course = queue.shift();\n    count++;\n    for (var m = 0; m < adj[course].length; m++) {\n      inDegree[adj[course][m]]--;\n      if (inDegree[adj[course][m]] === 0) queue.push(adj[course][m]);\n    }\n  }\n  return count === numCourses;\n}",
    "testCode": "test(\"Can finish\", canFinish(2, [[1,0]]), true);\ntest(\"Cycle\", canFinish(2, [[1,0],[0,1]]), false);\ntest(\"No prereqs\", canFinish(3, []), true);\ntest(\"Chain\", canFinish(3, [[1,0],[2,1]]), true);\ntest(\"Complex cycle\", canFinish(4, [[1,0],[2,1],[3,2],[1,3]]), false);"
  },
  {
    "id": "longest-palindromic-substring",
    "title": "Longest Palindromic Substring",
    "tier": "A+",
    "tags": [
      "String",
      "DP"
    ],
    "desc": "Given a string <code>s</code>, return the <strong>longest palindromic substring</strong> in <code>s</code>.",
    "examples": [
      {
        "input": "s = \"babad\"",
        "output": "\"bab\"",
        "explanation": "\"aba\" is also a valid answer."
      },
      {
        "input": "s = \"cbbd\"",
        "output": "\"bb\""
      }
    ],
    "approach": "<p><strong>Expand Around Center (O(n²)):</strong></p><ol><li>A palindrome mirrors around its center. There are <code>2n - 1</code> possible centers (each character, and each gap between characters).</li><li>For each center, expand outward while characters match.</li><li>Check both odd-length (single center) and even-length (two-char center) palindromes.</li><li>Track the longest palindrome found.</li></ol><p><strong>DP alternative:</strong> <code>dp[i][j] = true</code> if <code>s[i..j]</code> is a palindrome. Fill diagonally.</p>",
    "timeComplexity": "O(n²)",
    "spaceComplexity": "O(1)",
    "javaCode": "class Solution {\n    public String longestPalindrome(String s) {\n        int start = 0, maxLen = 0;\n        for (int i = 0; i < s.length(); i++) {\n            int len1 = expand(s, i, i);\n            int len2 = expand(s, i, i + 1);\n            int len = Math.max(len1, len2);\n            if (len > maxLen) {\n                maxLen = len;\n                start = i - (len - 1) / 2;\n            }\n        }\n        return s.substring(start, start + maxLen);\n    }\n\n    private int expand(String s, int left, int right) {\n        while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {\n            left--; right++;\n        }\n        return right - left - 1;\n    }\n}",
    "starterCode": "function longestPalindrome(s) {\n  // Return the longest palindromic substring\n  \n}",
    "solutionCode": "function longestPalindrome(s) {\n  var start = 0, maxLen = 0;\n  function expand(l, r) {\n    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }\n    return r - l - 1;\n  }\n  for (var i = 0; i < s.length; i++) {\n    var len1 = expand(i, i);\n    var len2 = expand(i, i + 1);\n    var len = Math.max(len1, len2);\n    if (len > maxLen) {\n      maxLen = len;\n      start = i - Math.floor((len - 1) / 2);\n    }\n  }\n  return s.substring(start, start + maxLen);\n}",
    "testCode": "var r1 = longestPalindrome(\"babad\");\ntest(\"babad\", r1 === \"bab\" || r1 === \"aba\", true);\ntest(\"cbbd\", longestPalindrome(\"cbbd\"), \"bb\");\ntest(\"Single char\", longestPalindrome(\"a\"), \"a\");\ntest(\"All same\", longestPalindrome(\"aaaa\"), \"aaaa\");"
  },
  {
    "id": "wildcard-matching",
    "title": "Wildcard Matching",
    "tier": "A+",
    "tags": [
      "String",
      "DP"
    ],
    "desc": "Given a string <code>s</code> and a pattern <code>p</code>, implement wildcard pattern matching:<br><ul><li><code>?</code> matches any single character.</li><li><code>*</code> matches any sequence of characters (including empty).</li></ul>The matching should cover the <strong>entire</strong> input string.",
    "examples": [
      {
        "input": "s = \"aa\", p = \"a\"",
        "output": "false"
      },
      {
        "input": "s = \"aa\", p = \"*\"",
        "output": "true"
      },
      {
        "input": "s = \"cb\", p = \"?a\"",
        "output": "false"
      },
      {
        "input": "s = \"adceb\", p = \"*a*b\"",
        "output": "true"
      }
    ],
    "approach": "<p><strong>2D DP:</strong></p><ol><li><code>dp[i][j]</code> = does <code>s[0..i-1]</code> match <code>p[0..j-1]</code>.</li><li>Base: <code>dp[0][0] = true</code>. <code>dp[0][j] = true</code> only if <code>p[0..j-1]</code> is all <code>*</code>s.</li><li>Transitions:<ul><li>If <code>p[j-1]</code> is a letter or <code>?</code>: <code>dp[i][j] = dp[i-1][j-1] && (s[i-1] === p[j-1] || p[j-1] === \"?\")</code>.</li><li>If <code>p[j-1] === \"*\"</code>: <code>dp[i][j] = dp[i][j-1]</code> (match empty) <code>|| dp[i-1][j]</code> (match one more char).</li></ul></li></ol>",
    "timeComplexity": "O(m * n)",
    "spaceComplexity": "O(m * n)",
    "javaCode": "class Solution {\n    public boolean isMatch(String s, String p) {\n        int m = s.length(), n = p.length();\n        boolean[][] dp = new boolean[m + 1][n + 1];\n        dp[0][0] = true;\n        for (int j = 1; j <= n; j++) {\n            dp[0][j] = dp[0][j - 1] && p.charAt(j - 1) == '*';\n        }\n        for (int i = 1; i <= m; i++) {\n            for (int j = 1; j <= n; j++) {\n                if (p.charAt(j - 1) == '*') {\n                    dp[i][j] = dp[i][j - 1] || dp[i - 1][j];\n                } else {\n                    dp[i][j] = dp[i - 1][j - 1] && (s.charAt(i - 1) == p.charAt(j - 1) || p.charAt(j - 1) == '?');\n                }\n            }\n        }\n        return dp[m][n];\n    }\n}",
    "starterCode": "function isMatch(s, p) {\n  // Return true if s matches pattern p\n  // ? matches single char, * matches any sequence\n  \n}",
    "solutionCode": "function isMatch(s, p) {\n  var m = s.length, n = p.length;\n  var dp = [];\n  for (var i = 0; i <= m; i++) {\n    dp[i] = new Array(n + 1).fill(false);\n  }\n  dp[0][0] = true;\n  for (var j = 1; j <= n; j++) {\n    dp[0][j] = dp[0][j - 1] && p[j - 1] === \"*\";\n  }\n  for (var i2 = 1; i2 <= m; i2++) {\n    for (var j2 = 1; j2 <= n; j2++) {\n      if (p[j2 - 1] === \"*\") {\n        dp[i2][j2] = dp[i2][j2 - 1] || dp[i2 - 1][j2];\n      } else {\n        dp[i2][j2] = dp[i2 - 1][j2 - 1] && (s[i2 - 1] === p[j2 - 1] || p[j2 - 1] === \"?\");\n      }\n    }\n  }\n  return dp[m][n];\n}",
    "testCode": "test(\"No match\", isMatch(\"aa\", \"a\"), false);\ntest(\"Star matches all\", isMatch(\"aa\", \"*\"), true);\ntest(\"? mismatch\", isMatch(\"cb\", \"?a\"), false);\ntest(\"Complex match\", isMatch(\"adceb\", \"*a*b\"), true);\ntest(\"Empty both\", isMatch(\"\", \"\"), true);\ntest(\"Empty s star p\", isMatch(\"\", \"*\"), true);"
  },
  {
    "id": "different-ways-add-parentheses",
    "title": "Different Ways to Add Parentheses",
    "tier": "A+",
    "tags": [
      "Recursion",
      "Divide and Conquer"
    ],
    "desc": "Given a string <code>expression</code> of numbers and operators (<code>+</code>, <code>-</code>, <code>*</code>), return all possible results from computing all different ways to group numbers and operators using parentheses.",
    "examples": [
      {
        "input": "expression = \"2-1-1\"",
        "output": "[0, 2]",
        "explanation": "((2-1)-1) = 0 and (2-(1-1)) = 2"
      },
      {
        "input": "expression = \"2*3-4*5\"",
        "output": "[-34, -14, -10, -10, 10]"
      }
    ],
    "approach": "<p><strong>Divide and Conquer:</strong></p><ol><li>For each operator in the expression, split into left and right sub-expressions.</li><li>Recursively compute all results for both sides.</li><li>Combine each left result with each right result using the operator.</li><li>Base case: if the expression is just a number, return it as the only result.</li></ol><p>This naturally explores all possible parenthesizations.</p>",
    "timeComplexity": "O(Catalan number * n)",
    "spaceComplexity": "O(Catalan number)",
    "javaCode": "class Solution {\n    public List<Integer> diffWaysToCompute(String expression) {\n        List<Integer> result = new ArrayList<>();\n        for (int i = 0; i < expression.length(); i++) {\n            char c = expression.charAt(i);\n            if (c == '+' || c == '-' || c == '*') {\n                List<Integer> left = diffWaysToCompute(expression.substring(0, i));\n                List<Integer> right = diffWaysToCompute(expression.substring(i + 1));\n                for (int l : left) {\n                    for (int r : right) {\n                        if (c == '+') result.add(l + r);\n                        else if (c == '-') result.add(l - r);\n                        else result.add(l * r);\n                    }\n                }\n            }\n        }\n        if (result.isEmpty()) result.add(Integer.parseInt(expression));\n        return result;\n    }\n}",
    "starterCode": "function diffWaysToCompute(expression) {\n  // Return all possible results from different groupings\n  \n}",
    "solutionCode": "function diffWaysToCompute(expression) {\n  var result = [];\n  for (var i = 0; i < expression.length; i++) {\n    var c = expression[i];\n    if (c === \"+\" || c === \"-\" || c === \"*\") {\n      var left = diffWaysToCompute(expression.substring(0, i));\n      var right = diffWaysToCompute(expression.substring(i + 1));\n      for (var l = 0; l < left.length; l++) {\n        for (var r = 0; r < right.length; r++) {\n          if (c === \"+\") result.push(left[l] + right[r]);\n          else if (c === \"-\") result.push(left[l] - right[r]);\n          else result.push(left[l] * right[r]);\n        }\n      }\n    }\n  }\n  if (result.length === 0) result.push(parseInt(expression));\n  return result;\n}",
    "testCode": "test(\"2-1-1\", diffWaysToCompute(\"2-1-1\").sort(function(a,b){return a-b;}), [0,2]);\ntest(\"2*3-4*5\", diffWaysToCompute(\"2*3-4*5\").sort(function(a,b){return a-b;}), [-34,-14,-10,-10,10]);\ntest(\"Single number\", diffWaysToCompute(\"3\"), [3]);"
  },
  {
    "id": "edit-distance",
    "title": "Edit Distance",
    "tier": "A+",
    "tags": [
      "String",
      "DP"
    ],
    "desc": "Given two strings <code>word1</code> and <code>word2</code>, return the minimum number of operations required to convert <code>word1</code> to <code>word2</code>.<br><br>You have three operations: <strong>Insert</strong>, <strong>Delete</strong>, or <strong>Replace</strong> a character.",
    "examples": [
      {
        "input": "word1 = \"horse\", word2 = \"ros\"",
        "output": "3",
        "explanation": "horse -> rorse -> rose -> ros"
      },
      {
        "input": "word1 = \"intention\", word2 = \"execution\"",
        "output": "5"
      }
    ],
    "approach": "<p><strong>2D DP:</strong></p><ol><li><code>dp[i][j]</code> = min operations to convert <code>word1[0..i-1]</code> to <code>word2[0..j-1]</code>.</li><li>Base cases: <code>dp[i][0] = i</code> (delete all), <code>dp[0][j] = j</code> (insert all).</li><li>If <code>word1[i-1] === word2[j-1]</code>: <code>dp[i][j] = dp[i-1][j-1]</code> (no operation needed).</li><li>Otherwise: <code>dp[i][j] = 1 + min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1])</code> — replace, delete, or insert.</li></ol>",
    "timeComplexity": "O(m * n)",
    "spaceComplexity": "O(m * n)",
    "javaCode": "class Solution {\n    public int minDistance(String word1, String word2) {\n        int m = word1.length(), n = word2.length();\n        int[][] dp = new int[m + 1][n + 1];\n        for (int i = 0; i <= m; i++) dp[i][0] = i;\n        for (int j = 0; j <= n; j++) dp[0][j] = j;\n        for (int i = 1; i <= m; i++) {\n            for (int j = 1; j <= n; j++) {\n                if (word1.charAt(i - 1) == word2.charAt(j - 1)) {\n                    dp[i][j] = dp[i - 1][j - 1];\n                } else {\n                    dp[i][j] = 1 + Math.min(dp[i - 1][j - 1],\n                                   Math.min(dp[i - 1][j], dp[i][j - 1]));\n                }\n            }\n        }\n        return dp[m][n];\n    }\n}",
    "starterCode": "function minDistance(word1, word2) {\n  // Return minimum edit distance between word1 and word2\n  \n}",
    "solutionCode": "function minDistance(word1, word2) {\n  var m = word1.length, n = word2.length;\n  var dp = [];\n  for (var i = 0; i <= m; i++) {\n    dp[i] = new Array(n + 1).fill(0);\n    dp[i][0] = i;\n  }\n  for (var j = 0; j <= n; j++) dp[0][j] = j;\n  for (var i2 = 1; i2 <= m; i2++) {\n    for (var j2 = 1; j2 <= n; j2++) {\n      if (word1[i2 - 1] === word2[j2 - 1]) {\n        dp[i2][j2] = dp[i2 - 1][j2 - 1];\n      } else {\n        dp[i2][j2] = 1 + Math.min(dp[i2 - 1][j2 - 1], Math.min(dp[i2 - 1][j2], dp[i2][j2 - 1]));\n      }\n    }\n  }\n  return dp[m][n];\n}",
    "testCode": "test(\"horse -> ros\", minDistance(\"horse\", \"ros\"), 3);\ntest(\"intention -> execution\", minDistance(\"intention\", \"execution\"), 5);\ntest(\"Empty to abc\", minDistance(\"\", \"abc\"), 3);\ntest(\"Same string\", minDistance(\"abc\", \"abc\"), 0);\ntest(\"abc to empty\", minDistance(\"abc\", \"\"), 3);"
  },
  {
    "id": "expression-add-operators",
    "title": "Expression Add Operators",
    "tier": "A+",
    "tags": [
      "String",
      "Backtracking"
    ],
    "desc": "Given a string <code>num</code> that contains only digits and an integer <code>target</code>, return <em>all possibilities</em> to insert the binary operators <code>+</code>, <code>-</code>, and <code>*</code> between the digits so that the expression evaluates to <code>target</code>.<br><br>Operands should not contain leading zeros.",
    "examples": [
      {
        "input": "num = \"123\", target = 6",
        "output": "[\"1*2*3\",\"1+2+3\"]"
      },
      {
        "input": "num = \"232\", target = 8",
        "output": "[\"2*3+2\",\"2+3*2\"]"
      },
      {
        "input": "num = \"3456237490\", target = 9191",
        "output": "[]"
      }
    ],
    "approach": "<p><strong>Backtracking with multiplication tracking:</strong></p><ol><li>At each position, try all possible operand lengths (1 digit, 2 digits, etc.).</li><li>Try inserting <code>+</code>, <code>-</code>, or <code>*</code> before the operand.</li><li>To handle <code>*</code> operator precedence, track the <code>prevOperand</code>: when multiplying, undo the previous addition/subtraction and apply multiplication instead.</li><li>Skip operands with leading zeros (except \"0\" itself).</li></ol>",
    "timeComplexity": "O(4^n)",
    "spaceComplexity": "O(n)",
    "javaCode": "class Solution {\n    List<String> result = new ArrayList<>();\n\n    public List<String> addOperators(String num, int target) {\n        backtrack(num, target, 0, 0, 0, \"\");\n        return result;\n    }\n\n    void backtrack(String num, int target, int idx, long eval, long prev, String expr) {\n        if (idx == num.length()) {\n            if (eval == target) result.add(expr);\n            return;\n        }\n        for (int i = idx; i < num.length(); i++) {\n            if (i > idx && num.charAt(idx) == '0') break;\n            long curr = Long.parseLong(num.substring(idx, i + 1));\n            if (idx == 0) {\n                backtrack(num, target, i + 1, curr, curr, \"\" + curr);\n            } else {\n                backtrack(num, target, i + 1, eval + curr, curr, expr + \"+\" + curr);\n                backtrack(num, target, i + 1, eval - curr, -curr, expr + \"-\" + curr);\n                backtrack(num, target, i + 1, eval - prev + prev * curr, prev * curr, expr + \"*\" + curr);\n            }\n        }\n    }\n}",
    "starterCode": "function addOperators(num, target) {\n  // Return all expressions that evaluate to target\n  \n}",
    "solutionCode": "function addOperators(num, target) {\n  var result = [];\n  function backtrack(idx, eval, prev, expr) {\n    if (idx === num.length) {\n      if (eval === target) result.push(expr);\n      return;\n    }\n    for (var i = idx; i < num.length; i++) {\n      if (i > idx && num[idx] === \"0\") break;\n      var currStr = num.substring(idx, i + 1);\n      var curr = parseInt(currStr);\n      if (idx === 0) {\n        backtrack(i + 1, curr, curr, currStr);\n      } else {\n        backtrack(i + 1, eval + curr, curr, expr + \"+\" + currStr);\n        backtrack(i + 1, eval - curr, -curr, expr + \"-\" + currStr);\n        backtrack(i + 1, eval - prev + prev * curr, prev * curr, expr + \"*\" + currStr);\n      }\n    }\n  }\n  backtrack(0, 0, 0, \"\");\n  return result;\n}",
    "testCode": "test(\"123 target 6\", addOperators(\"123\", 6).sort(), [\"1*2*3\",\"1+2+3\"]);\ntest(\"232 target 8\", addOperators(\"232\", 8).sort(), [\"2*3+2\",\"2+3*2\"]);\ntest(\"No solution\", addOperators(\"3456237490\", 9191), []);\ntest(\"105 target 5\", addOperators(\"105\", 5).sort(), [\"1*0+5\",\"10-5\"]);"
  },
  {
    "id": "burst-balloons",
    "title": "Burst Balloons",
    "tier": "S",
    "tags": [
      "Array",
      "DP"
    ],
    "desc": "You are given <code>n</code> balloons indexed <code>0</code> to <code>n-1</code>. Each balloon is painted with a number on it represented by <code>nums</code>. You are asked to burst all the balloons.<br><br>If you burst balloon <code>i</code>, you will get <code>nums[i-1] * nums[i] * nums[i+1]</code> coins. If <code>i-1</code> or <code>i+1</code> goes out of bounds, treat it as a balloon with value <code>1</code>.<br><br>Return the <strong>maximum</strong> coins you can collect.",
    "examples": [
      {
        "input": "nums = [3,1,5,8]",
        "output": "167",
        "explanation": "Burst order: 1, 5, 3, 8 => 3*1*5 + 3*5*8 + 1*3*8 + 1*8*1 = 167"
      },
      {
        "input": "nums = [1,5]",
        "output": "10"
      }
    ],
    "approach": "<p><strong>Interval DP — think about which balloon is burst LAST:</strong></p><ol><li>Add boundary balloons with value 1: <code>[1, ...nums, 1]</code>.</li><li><code>dp[i][j]</code> = max coins from bursting all balloons between index <code>i</code> and <code>j</code> (exclusive).</li><li>For each interval length, try each balloon <code>k</code> as the <em>last</em> to burst in the range <code>(i, j)</code>.</li><li>If <code>k</code> is last, its neighbors are <code>i</code> and <code>j</code> (everything else is already burst).</li><li>Recurrence: <code>dp[i][j] = max(dp[i][k] + arr[i]*arr[k]*arr[j] + dp[k][j])</code> for all k in (i,j).</li></ol>",
    "timeComplexity": "O(n³)",
    "spaceComplexity": "O(n²)",
    "javaCode": "class Solution {\n    public int maxCoins(int[] nums) {\n        int n = nums.length;\n        int[] arr = new int[n + 2];\n        arr[0] = arr[n + 1] = 1;\n        for (int i = 0; i < n; i++) arr[i + 1] = nums[i];\n        int[][] dp = new int[n + 2][n + 2];\n        for (int len = 2; len <= n + 1; len++) {\n            for (int i = 0; i + len <= n + 1; i++) {\n                int j = i + len;\n                for (int k = i + 1; k < j; k++) {\n                    dp[i][j] = Math.max(dp[i][j],\n                        dp[i][k] + arr[i] * arr[k] * arr[j] + dp[k][j]);\n                }\n            }\n        }\n        return dp[0][n + 1];\n    }\n}",
    "starterCode": "function maxCoins(nums) {\n  // Return max coins from bursting all balloons\n  \n}",
    "solutionCode": "function maxCoins(nums) {\n  var n = nums.length;\n  var arr = [1].concat(nums).concat([1]);\n  var dp = [];\n  for (var i = 0; i < n + 2; i++) dp[i] = new Array(n + 2).fill(0);\n  for (var len = 2; len <= n + 1; len++) {\n    for (var l = 0; l + len <= n + 1; l++) {\n      var r = l + len;\n      for (var k = l + 1; k < r; k++) {\n        dp[l][r] = Math.max(dp[l][r], dp[l][k] + arr[l] * arr[k] * arr[r] + dp[k][r]);\n      }\n    }\n  }\n  return dp[0][n + 1];\n}",
    "testCode": "test(\"[3,1,5,8]\", maxCoins([3,1,5,8]), 167);\ntest(\"[1,5]\", maxCoins([1,5]), 10);\ntest(\"Single\", maxCoins([5]), 5);\ntest(\"[1,2,3]\", maxCoins([1,2,3]), 12);"
  },
  {
    "id": "regular-expression-matching",
    "title": "Regular Expression Matching",
    "tier": "S",
    "tags": [
      "String",
      "DP"
    ],
    "desc": "Given a string <code>s</code> and a pattern <code>p</code>, implement regular expression matching with support for:<br><ul><li><code>.</code> matches any single character.</li><li><code>*</code> matches zero or more of the <strong>preceding</strong> element.</li></ul>The matching should cover the <strong>entire</strong> string.",
    "examples": [
      {
        "input": "s = \"aa\", p = \"a\"",
        "output": "false"
      },
      {
        "input": "s = \"aa\", p = \"a*\"",
        "output": "true"
      },
      {
        "input": "s = \"ab\", p = \".*\"",
        "output": "true"
      }
    ],
    "approach": "<p><strong>2D DP:</strong></p><ol><li><code>dp[i][j]</code> = does <code>s[0..i-1]</code> match <code>p[0..j-1]</code>.</li><li>Base: <code>dp[0][0] = true</code>. For <code>dp[0][j]</code>, patterns like <code>a*b*</code> can match empty string.</li><li>If <code>p[j-1]</code> is a letter or <code>.</code>: <code>dp[i][j] = dp[i-1][j-1] && (match)</code>.</li><li>If <code>p[j-1] === \"*\"</code>: consider the preceding char <code>p[j-2]</code>:<ul><li>Zero occurrences: <code>dp[i][j-2]</code></li><li>One+ occurrences: <code>dp[i-1][j] && (s[i-1] matches p[j-2])</code></li></ul></li></ol>",
    "timeComplexity": "O(m * n)",
    "spaceComplexity": "O(m * n)",
    "javaCode": "class Solution {\n    public boolean isMatch(String s, String p) {\n        int m = s.length(), n = p.length();\n        boolean[][] dp = new boolean[m + 1][n + 1];\n        dp[0][0] = true;\n        for (int j = 2; j <= n; j++) {\n            if (p.charAt(j - 1) == '*') dp[0][j] = dp[0][j - 2];\n        }\n        for (int i = 1; i <= m; i++) {\n            for (int j = 1; j <= n; j++) {\n                if (p.charAt(j - 1) == '*') {\n                    dp[i][j] = dp[i][j - 2];\n                    if (p.charAt(j - 2) == '.' || p.charAt(j - 2) == s.charAt(i - 1)) {\n                        dp[i][j] = dp[i][j] || dp[i - 1][j];\n                    }\n                } else if (p.charAt(j - 1) == '.' || p.charAt(j - 1) == s.charAt(i - 1)) {\n                    dp[i][j] = dp[i - 1][j - 1];\n                }\n            }\n        }\n        return dp[m][n];\n    }\n}",
    "starterCode": "function isMatch(s, p) {\n  // Return true if s matches regex pattern p\n  // . = any char, * = zero or more of preceding\n  \n}",
    "solutionCode": "function isMatch(s, p) {\n  var m = s.length, n = p.length;\n  var dp = [];\n  for (var i = 0; i <= m; i++) dp[i] = new Array(n + 1).fill(false);\n  dp[0][0] = true;\n  for (var j = 2; j <= n; j++) {\n    if (p[j - 1] === \"*\") dp[0][j] = dp[0][j - 2];\n  }\n  for (var i2 = 1; i2 <= m; i2++) {\n    for (var j2 = 1; j2 <= n; j2++) {\n      if (p[j2 - 1] === \"*\") {\n        dp[i2][j2] = dp[i2][j2 - 2];\n        if (p[j2 - 2] === \".\" || p[j2 - 2] === s[i2 - 1]) {\n          dp[i2][j2] = dp[i2][j2] || dp[i2 - 1][j2];\n        }\n      } else if (p[j2 - 1] === \".\" || p[j2 - 1] === s[i2 - 1]) {\n        dp[i2][j2] = dp[i2 - 1][j2 - 1];\n      }\n    }\n  }\n  return dp[m][n];\n}",
    "testCode": "test(\"aa vs a\", isMatch(\"aa\", \"a\"), false);\ntest(\"aa vs a*\", isMatch(\"aa\", \"a*\"), true);\ntest(\"ab vs .*\", isMatch(\"ab\", \".*\"), true);\ntest(\"aab vs c*a*b\", isMatch(\"aab\", \"c*a*b\"), true);\ntest(\"empty vs empty\", isMatch(\"\", \"\"), true);\ntest(\"empty vs a*\", isMatch(\"\", \"a*\"), true);"
  },
  {
    "id": "scramble-string",
    "title": "Scramble String",
    "tier": "S",
    "tags": [
      "String",
      "DP"
    ],
    "desc": "We can scramble a string by splitting it into two non-empty substrings and either swapping them or keeping them in order, then recursively doing the same for the substrings.<br><br>Given two strings <code>s1</code> and <code>s2</code> of the same length, return <code>true</code> if <code>s2</code> is a scrambled string of <code>s1</code>.",
    "examples": [
      {
        "input": "s1 = \"great\", s2 = \"rgeat\"",
        "output": "true"
      },
      {
        "input": "s1 = \"abcde\", s2 = \"caebd\"",
        "output": "false"
      },
      {
        "input": "s1 = \"a\", s2 = \"a\"",
        "output": "true"
      }
    ],
    "approach": "<p><strong>Recursion with memoization:</strong></p><ol><li>If <code>s1 === s2</code>, return true.</li><li>If they have different character frequencies, return false (prune).</li><li>Try every split point <code>i</code> (1 to n-1):</li><li>Case 1 (no swap): first <code>i</code> chars of s1 match first <code>i</code> chars of s2, AND rest matches rest.</li><li>Case 2 (swap): first <code>i</code> chars of s1 match last <code>i</code> chars of s2, AND rest matches rest.</li><li>Memoize results using a key of <code>s1 + \",\" + s2</code>.</li></ol>",
    "timeComplexity": "O(n⁴)",
    "spaceComplexity": "O(n³)",
    "javaCode": "class Solution {\n    Map<String, Boolean> memo = new HashMap<>();\n\n    public boolean isScramble(String s1, String s2) {\n        if (s1.equals(s2)) return true;\n        if (s1.length() != s2.length()) return false;\n        String key = s1 + \",\" + s2;\n        if (memo.containsKey(key)) return memo.get(key);\n        int n = s1.length();\n        int[] count = new int[26];\n        for (int i = 0; i < n; i++) {\n            count[s1.charAt(i) - 'a']++;\n            count[s2.charAt(i) - 'a']--;\n        }\n        for (int c : count) if (c != 0) { memo.put(key, false); return false; }\n        for (int i = 1; i < n; i++) {\n            if (isScramble(s1.substring(0, i), s2.substring(0, i)) &&\n                isScramble(s1.substring(i), s2.substring(i))) {\n                memo.put(key, true); return true;\n            }\n            if (isScramble(s1.substring(0, i), s2.substring(n - i)) &&\n                isScramble(s1.substring(i), s2.substring(0, n - i))) {\n                memo.put(key, true); return true;\n            }\n        }\n        memo.put(key, false);\n        return false;\n    }\n}",
    "starterCode": "function isScramble(s1, s2) {\n  // Return true if s2 is a scrambled string of s1\n  \n}",
    "solutionCode": "function isScramble(s1, s2) {\n  var memo = {};\n  function solve(a, b) {\n    if (a === b) return true;\n    if (a.length !== b.length) return false;\n    var key = a + \",\" + b;\n    if (key in memo) return memo[key];\n    var n = a.length;\n    var count = new Array(26).fill(0);\n    for (var i = 0; i < n; i++) {\n      count[a.charCodeAt(i) - 97]++;\n      count[b.charCodeAt(i) - 97]--;\n    }\n    for (var j = 0; j < 26; j++) {\n      if (count[j] !== 0) { memo[key] = false; return false; }\n    }\n    for (var k = 1; k < n; k++) {\n      if ((solve(a.substring(0, k), b.substring(0, k)) && solve(a.substring(k), b.substring(k))) ||\n          (solve(a.substring(0, k), b.substring(n - k)) && solve(a.substring(k), b.substring(0, n - k)))) {\n        memo[key] = true; return true;\n      }\n    }\n    memo[key] = false;\n    return false;\n  }\n  return solve(s1, s2);\n}",
    "testCode": "test(\"great/rgeat\", isScramble(\"great\", \"rgeat\"), true);\ntest(\"abcde/caebd\", isScramble(\"abcde\", \"caebd\"), false);\ntest(\"Single char\", isScramble(\"a\", \"a\"), true);\ntest(\"ab/ba\", isScramble(\"ab\", \"ba\"), true);"
  },
  {
    "id": "shortest-path-binary-matrix",
    "title": "Shortest Path in Binary Matrix",
    "tier": "S",
    "tags": [
      "Graph",
      "BFS"
    ],
    "desc": "Given an <code>n x n</code> binary matrix <code>grid</code>, return the length of the shortest <strong>clear path</strong> from top-left <code>(0,0)</code> to bottom-right <code>(n-1,n-1)</code>. A clear path consists of cells with value <code>0</code>, connected 8-directionally (including diagonals). Return <code>-1</code> if no such path exists.",
    "examples": [
      {
        "input": "grid = [[0,1],[1,0]]",
        "output": "2"
      },
      {
        "input": "grid = [[0,0,0],[1,1,0],[1,1,0]]",
        "output": "4"
      },
      {
        "input": "grid = [[1,0,0],[1,1,0],[1,1,0]]",
        "output": "-1"
      }
    ],
    "approach": "<p><strong>BFS (shortest path in unweighted graph):</strong></p><ol><li>If start or end cell is 1, return -1.</li><li>Use BFS starting from <code>(0,0)</code> with initial path length 1.</li><li>Explore all 8 directions (including diagonals).</li><li>Mark cells as visited by setting them to 1.</li><li>When we reach <code>(n-1, n-1)</code>, return the path length.</li></ol>",
    "timeComplexity": "O(n²)",
    "spaceComplexity": "O(n²)",
    "javaCode": "class Solution {\n    public int shortestPathBinaryMatrix(int[][] grid) {\n        int n = grid.length;\n        if (grid[0][0] == 1 || grid[n-1][n-1] == 1) return -1;\n        int[][] dirs = {{-1,-1},{-1,0},{-1,1},{0,-1},{0,1},{1,-1},{1,0},{1,1}};\n        Queue<int[]> queue = new LinkedList<>();\n        queue.add(new int[]{0, 0, 1});\n        grid[0][0] = 1;\n        while (!queue.isEmpty()) {\n            int[] curr = queue.poll();\n            if (curr[0] == n-1 && curr[1] == n-1) return curr[2];\n            for (int[] d : dirs) {\n                int nr = curr[0] + d[0], nc = curr[1] + d[1];\n                if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 0) {\n                    grid[nr][nc] = 1;\n                    queue.add(new int[]{nr, nc, curr[2] + 1});\n                }\n            }\n        }\n        return -1;\n    }\n}",
    "starterCode": "function shortestPathBinaryMatrix(grid) {\n  // Return shortest path length from (0,0) to (n-1,n-1)\n  // Move 8-directionally through 0-cells. Return -1 if impossible.\n  \n}",
    "solutionCode": "function shortestPathBinaryMatrix(grid) {\n  var n = grid.length;\n  if (grid[0][0] === 1 || grid[n-1][n-1] === 1) return -1;\n  var dirs = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];\n  var queue = [[0, 0, 1]];\n  grid[0][0] = 1;\n  while (queue.length) {\n    var curr = queue.shift();\n    if (curr[0] === n-1 && curr[1] === n-1) return curr[2];\n    for (var d = 0; d < dirs.length; d++) {\n      var nr = curr[0] + dirs[d][0], nc = curr[1] + dirs[d][1];\n      if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] === 0) {\n        grid[nr][nc] = 1;\n        queue.push([nr, nc, curr[2] + 1]);\n      }\n    }\n  }\n  return -1;\n}",
    "testCode": "test(\"2x2\", shortestPathBinaryMatrix([[0,1],[1,0]]), 2);\ntest(\"3x3\", shortestPathBinaryMatrix([[0,0,0],[1,1,0],[1,1,0]]), 4);\ntest(\"Blocked start\", shortestPathBinaryMatrix([[1,0,0],[1,1,0],[1,1,0]]), -1);\ntest(\"1x1\", shortestPathBinaryMatrix([[0]]), 1);"
  },
  {
    "id": "sliding-window-maximum",
    "title": "Sliding Window Maximum",
    "tier": "S",
    "tags": [
      "Array",
      "Deque"
    ],
    "desc": "Given an array <code>nums</code> and a sliding window of size <code>k</code> moving from left to right, return the max value in each window position.",
    "examples": [
      {
        "input": "nums = [1,3,-1,-3,5,3,6,7], k = 3",
        "output": "[3,3,5,5,6,7]"
      },
      {
        "input": "nums = [1], k = 1",
        "output": "[1]"
      }
    ],
    "approach": "<p><strong>Monotonic Deque:</strong></p><ol><li>Maintain a deque storing <em>indices</em> of potentially maximum elements.</li><li>The deque is monotonically decreasing (front has the largest value).</li><li>For each element:<ul><li>Remove indices from the back while they point to values smaller than current (they can never be the max).</li><li>Add current index to back.</li><li>Remove front if it's outside the window.</li><li>Once window is full, the front of deque is the max.</li></ul></li></ol>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(k)",
    "javaCode": "class Solution {\n    public int[] maxSlidingWindow(int[] nums, int k) {\n        Deque<Integer> deque = new ArrayDeque<>();\n        int[] result = new int[nums.length - k + 1];\n        for (int i = 0; i < nums.length; i++) {\n            while (!deque.isEmpty() && deque.peekFirst() < i - k + 1) deque.pollFirst();\n            while (!deque.isEmpty() && nums[deque.peekLast()] < nums[i]) deque.pollLast();\n            deque.addLast(i);\n            if (i >= k - 1) result[i - k + 1] = nums[deque.peekFirst()];\n        }\n        return result;\n    }\n}",
    "starterCode": "function maxSlidingWindow(nums, k) {\n  // Return array of max values for each window of size k\n  \n}",
    "solutionCode": "function maxSlidingWindow(nums, k) {\n  var deque = [];\n  var result = [];\n  for (var i = 0; i < nums.length; i++) {\n    while (deque.length && deque[0] < i - k + 1) deque.shift();\n    while (deque.length && nums[deque[deque.length - 1]] < nums[i]) deque.pop();\n    deque.push(i);\n    if (i >= k - 1) result.push(nums[deque[0]]);\n  }\n  return result;\n}",
    "testCode": "test(\"Example 1\", maxSlidingWindow([1,3,-1,-3,5,3,6,7], 3), [3,3,5,5,6,7]);\ntest(\"Single\", maxSlidingWindow([1], 1), [1]);\ntest(\"k=1\", maxSlidingWindow([1,3,2], 1), [1,3,2]);\ntest(\"k=n\", maxSlidingWindow([4,2,5,1], 4), [5]);"
  },
  {
    "id": "median-of-two-sorted-arrays",
    "title": "Median of Two Sorted Arrays",
    "tier": "S+",
    "tags": [
      "Array",
      "Binary Search"
    ],
    "desc": "Given two sorted arrays <code>nums1</code> and <code>nums2</code>, return the <strong>median</strong> of the two sorted arrays.<br><br>The overall run time complexity should be <code>O(log(m+n))</code>.",
    "examples": [
      {
        "input": "nums1 = [1,3], nums2 = [2]",
        "output": "2.0"
      },
      {
        "input": "nums1 = [1,2], nums2 = [3,4]",
        "output": "2.5"
      }
    ],
    "approach": "<p><strong>Binary search on the shorter array:</strong></p><ol><li>Ensure nums1 is the shorter array.</li><li>Binary search for a partition point <code>i</code> in nums1. The corresponding partition in nums2 is <code>j = (m+n+1)/2 - i</code>.</li><li>The partition is correct when <code>maxLeft1 &lt;= minRight2</code> and <code>maxLeft2 &lt;= minRight1</code>.</li><li>If total length is odd, median = <code>max(maxLeft1, maxLeft2)</code>.</li><li>If even, median = <code>(max(maxLeft1, maxLeft2) + min(minRight1, minRight2)) / 2</code>.</li></ol>",
    "timeComplexity": "O(log(min(m, n)))",
    "spaceComplexity": "O(1)",
    "javaCode": "class Solution {\n    public double findMedianSortedArrays(int[] nums1, int[] nums2) {\n        if (nums1.length > nums2.length) return findMedianSortedArrays(nums2, nums1);\n        int m = nums1.length, n = nums2.length;\n        int lo = 0, hi = m;\n        while (lo <= hi) {\n            int i = (lo + hi) / 2;\n            int j = (m + n + 1) / 2 - i;\n            int maxLeft1 = (i == 0) ? Integer.MIN_VALUE : nums1[i - 1];\n            int minRight1 = (i == m) ? Integer.MAX_VALUE : nums1[i];\n            int maxLeft2 = (j == 0) ? Integer.MIN_VALUE : nums2[j - 1];\n            int minRight2 = (j == n) ? Integer.MAX_VALUE : nums2[j];\n            if (maxLeft1 <= minRight2 && maxLeft2 <= minRight1) {\n                if ((m + n) % 2 == 1) return Math.max(maxLeft1, maxLeft2);\n                return (Math.max(maxLeft1, maxLeft2) + Math.min(minRight1, minRight2)) / 2.0;\n            } else if (maxLeft1 > minRight2) hi = i - 1;\n            else lo = i + 1;\n        }\n        return 0;\n    }\n}",
    "starterCode": "function findMedianSortedArrays(nums1, nums2) {\n  // Return the median of two sorted arrays\n  \n}",
    "solutionCode": "function findMedianSortedArrays(nums1, nums2) {\n  if (nums1.length > nums2.length) return findMedianSortedArrays(nums2, nums1);\n  var m = nums1.length, n = nums2.length;\n  var lo = 0, hi = m;\n  while (lo <= hi) {\n    var i = Math.floor((lo + hi) / 2);\n    var j = Math.floor((m + n + 1) / 2) - i;\n    var maxLeft1 = (i === 0) ? -Infinity : nums1[i - 1];\n    var minRight1 = (i === m) ? Infinity : nums1[i];\n    var maxLeft2 = (j === 0) ? -Infinity : nums2[j - 1];\n    var minRight2 = (j === n) ? Infinity : nums2[j];\n    if (maxLeft1 <= minRight2 && maxLeft2 <= minRight1) {\n      if ((m + n) % 2 === 1) return Math.max(maxLeft1, maxLeft2);\n      return (Math.max(maxLeft1, maxLeft2) + Math.min(minRight1, minRight2)) / 2;\n    } else if (maxLeft1 > minRight2) hi = i - 1;\n    else lo = i + 1;\n  }\n  return 0;\n}",
    "testCode": "test(\"[1,3] [2]\", findMedianSortedArrays([1,3], [2]), 2);\ntest(\"[1,2] [3,4]\", findMedianSortedArrays([1,2], [3,4]), 2.5);\ntest(\"Empty + [1]\", findMedianSortedArrays([], [1]), 1);\ntest(\"[2] []\", findMedianSortedArrays([2], []), 2);"
  },
  {
    "id": "trapping-rain-water",
    "title": "Trapping Rain Water",
    "tier": "S+",
    "tags": [
      "Array",
      "Two Pointers"
    ],
    "desc": "Given <code>n</code> non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
    "examples": [
      {
        "input": "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
        "output": "6"
      },
      {
        "input": "height = [4,2,0,3,2,5]",
        "output": "9"
      }
    ],
    "approach": "<p><strong>Two Pointers (O(n) time, O(1) space):</strong></p><ol><li>Use two pointers <code>left = 0</code> and <code>right = n - 1</code>.</li><li>Track <code>leftMax</code> and <code>rightMax</code>.</li><li>The shorter side determines the water level: process the pointer with the smaller max.</li><li>If <code>leftMax &lt;= rightMax</code>: water at left = <code>leftMax - height[left]</code>, move left right.</li><li>Otherwise: water at right = <code>rightMax - height[right]</code>, move right left.</li></ol>",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "javaCode": "class Solution {\n    public int trap(int[] height) {\n        int left = 0, right = height.length - 1;\n        int leftMax = 0, rightMax = 0, water = 0;\n        while (left < right) {\n            if (height[left] < height[right]) {\n                leftMax = Math.max(leftMax, height[left]);\n                water += leftMax - height[left];\n                left++;\n            } else {\n                rightMax = Math.max(rightMax, height[right]);\n                water += rightMax - height[right];\n                right--;\n            }\n        }\n        return water;\n    }\n}",
    "starterCode": "function trap(height) {\n  // Return total trapped rain water\n  \n}",
    "solutionCode": "function trap(height) {\n  var left = 0, right = height.length - 1;\n  var leftMax = 0, rightMax = 0, water = 0;\n  while (left < right) {\n    if (height[left] < height[right]) {\n      leftMax = Math.max(leftMax, height[left]);\n      water += leftMax - height[left];\n      left++;\n    } else {\n      rightMax = Math.max(rightMax, height[right]);\n      water += rightMax - height[right];\n      right--;\n    }\n  }\n  return water;\n}",
    "testCode": "test(\"Example 1\", trap([0,1,0,2,1,0,1,3,2,1,2,1]), 6);\ntest(\"Example 2\", trap([4,2,0,3,2,5]), 9);\ntest(\"Flat\", trap([1,1,1]), 0);\ntest(\"Empty\", trap([]), 0);\ntest(\"Single\", trap([5]), 0);"
  },
  {
    "id": "n-queens",
    "title": "N-Queens",
    "tier": "S+",
    "tags": [
      "Backtracking"
    ],
    "desc": "The <strong>n-queens</strong> puzzle is the problem of placing <code>n</code> queens on an <code>n x n</code> chessboard such that no two queens attack each other.<br><br>Return <em>all distinct solutions</em>. Each solution is a board configuration where <code>\"Q\"</code> is a queen and <code>\".\"</code> is empty.",
    "examples": [
      {
        "input": "n = 4",
        "output": "[[\".Q..\",\"...Q\",\"Q...\",\"..Q.\"],[\"..Q.\",\"Q...\",\"...Q\",\".Q..\"]]"
      },
      {
        "input": "n = 1",
        "output": "[[\"Q\"]]"
      }
    ],
    "approach": "<p><strong>Backtracking row by row:</strong></p><ol><li>Place queens one row at a time.</li><li>For each row, try each column. Check if the position is safe (no queen in the same column, diagonal, or anti-diagonal).</li><li>Use sets to track occupied columns, diagonals (<code>row - col</code>), and anti-diagonals (<code>row + col</code>).</li><li>If all n queens are placed, add the board to results.</li><li>Backtrack by removing the queen and trying the next column.</li></ol>",
    "timeComplexity": "O(n!)",
    "spaceComplexity": "O(n²)",
    "javaCode": "class Solution {\n    List<List<String>> result = new ArrayList<>();\n\n    public List<List<String>> solveNQueens(int n) {\n        char[][] board = new char[n][n];\n        for (char[] row : board) Arrays.fill(row, '.');\n        backtrack(board, 0, new HashSet<>(), new HashSet<>(), new HashSet<>());\n        return result;\n    }\n\n    void backtrack(char[][] board, int row, Set<Integer> cols, Set<Integer> diags, Set<Integer> antiDiags) {\n        if (row == board.length) {\n            List<String> snapshot = new ArrayList<>();\n            for (char[] r : board) snapshot.add(new String(r));\n            result.add(snapshot);\n            return;\n        }\n        for (int col = 0; col < board.length; col++) {\n            int diag = row - col, antiDiag = row + col;\n            if (cols.contains(col) || diags.contains(diag) || antiDiags.contains(antiDiag)) continue;\n            board[row][col] = 'Q';\n            cols.add(col); diags.add(diag); antiDiags.add(antiDiag);\n            backtrack(board, row + 1, cols, diags, antiDiags);\n            board[row][col] = '.';\n            cols.remove(col); diags.remove(diag); antiDiags.remove(antiDiag);\n        }\n    }\n}",
    "starterCode": "function solveNQueens(n) {\n  // Return all valid n-queens board configurations\n  // Each solution is an array of strings\n  \n}",
    "solutionCode": "function solveNQueens(n) {\n  var result = [];\n  var board = [];\n  for (var i = 0; i < n; i++) board.push(new Array(n).fill(\".\"));\n  var cols = {}, diags = {}, antiDiags = {};\n  function backtrack(row) {\n    if (row === n) {\n      result.push(board.map(function(r) { return r.join(\"\"); }));\n      return;\n    }\n    for (var col = 0; col < n; col++) {\n      var d = row - col, ad = row + col;\n      if (cols[col] || diags[d] || antiDiags[ad]) continue;\n      board[row][col] = \"Q\";\n      cols[col] = diags[d] = antiDiags[ad] = true;\n      backtrack(row + 1);\n      board[row][col] = \".\";\n      delete cols[col]; delete diags[d]; delete antiDiags[ad];\n    }\n  }\n  backtrack(0);\n  return result;\n}",
    "testCode": "test(\"4-queens count\", solveNQueens(4).length, 2);\ntest(\"1-queen\", solveNQueens(1), [[\"Q\"]]);\ntest(\"8-queens count\", solveNQueens(8).length, 92);"
  },
  {
    "id": "minimum-window-substring",
    "title": "Minimum Window Substring",
    "tier": "S+",
    "tags": [
      "String",
      "Sliding Window"
    ],
    "desc": "Given two strings <code>s</code> and <code>t</code>, return the minimum window substring of <code>s</code> such that every character in <code>t</code> (including duplicates) is included in the window. If no such substring exists, return <code>\"\"</code>.",
    "examples": [
      {
        "input": "s = \"ADOBECODEBANC\", t = \"ABC\"",
        "output": "\"BANC\""
      },
      {
        "input": "s = \"a\", t = \"a\"",
        "output": "\"a\""
      },
      {
        "input": "s = \"a\", t = \"aa\"",
        "output": "\"\""
      }
    ],
    "approach": "<p><strong>Sliding Window with two pointers:</strong></p><ol><li>Count character frequencies in <code>t</code>.</li><li>Expand the right pointer, decrementing counts. Track how many distinct characters are fully satisfied (<code>formed</code>).</li><li>When all characters are satisfied, shrink from the left to minimize the window.</li><li>Track the minimum window seen.</li><li>When shrinking makes a character unsatisfied, expand right again.</li></ol>",
    "timeComplexity": "O(|s| + |t|)",
    "spaceComplexity": "O(|s| + |t|)",
    "javaCode": "class Solution {\n    public String minWindow(String s, String t) {\n        Map<Character, Integer> need = new HashMap<>(), have = new HashMap<>();\n        for (char c : t.toCharArray()) need.merge(c, 1, Integer::sum);\n        int required = need.size(), formed = 0;\n        int left = 0, minLen = Integer.MAX_VALUE, minStart = 0;\n        for (int right = 0; right < s.length(); right++) {\n            char c = s.charAt(right);\n            have.merge(c, 1, Integer::sum);\n            if (need.containsKey(c) && have.get(c).intValue() == need.get(c).intValue()) formed++;\n            while (formed == required) {\n                if (right - left + 1 < minLen) {\n                    minLen = right - left + 1;\n                    minStart = left;\n                }\n                char lc = s.charAt(left);\n                have.merge(lc, -1, Integer::sum);\n                if (need.containsKey(lc) && have.get(lc) < need.get(lc)) formed--;\n                left++;\n            }\n        }\n        return minLen == Integer.MAX_VALUE ? \"\" : s.substring(minStart, minStart + minLen);\n    }\n}",
    "starterCode": "function minWindow(s, t) {\n  // Return minimum window substring of s containing all chars of t\n  \n}",
    "solutionCode": "function minWindow(s, t) {\n  var need = {};\n  for (var i = 0; i < t.length; i++) need[t[i]] = (need[t[i]] || 0) + 1;\n  var required = Object.keys(need).length;\n  var have = {}, formed = 0;\n  var left = 0, minLen = Infinity, minStart = 0;\n  for (var right = 0; right < s.length; right++) {\n    var c = s[right];\n    have[c] = (have[c] || 0) + 1;\n    if (need[c] !== undefined && have[c] === need[c]) formed++;\n    while (formed === required) {\n      if (right - left + 1 < minLen) {\n        minLen = right - left + 1;\n        minStart = left;\n      }\n      var lc = s[left];\n      have[lc]--;\n      if (need[lc] !== undefined && have[lc] < need[lc]) formed--;\n      left++;\n    }\n  }\n  return minLen === Infinity ? \"\" : s.substring(minStart, minStart + minLen);\n}",
    "testCode": "test(\"BANC\", minWindow(\"ADOBECODEBANC\", \"ABC\"), \"BANC\");\ntest(\"Single match\", minWindow(\"a\", \"a\"), \"a\");\ntest(\"No match\", minWindow(\"a\", \"aa\"), \"\");\ntest(\"Exact match\", minWindow(\"abc\", \"abc\"), \"abc\");"
  },
  {
    "id": "word-ladder",
    "title": "Word Ladder",
    "tier": "S+",
    "tags": [
      "String",
      "BFS"
    ],
    "desc": "Given <code>beginWord</code>, <code>endWord</code>, and a <code>wordList</code>, find the length of the <strong>shortest transformation sequence</strong> from beginWord to endWord, such that each step changes exactly one letter, and each intermediate word exists in wordList.<br><br>Return <code>0</code> if no such sequence exists.",
    "examples": [
      {
        "input": "beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]",
        "output": "5",
        "explanation": "hit -> hot -> dot -> dog -> cog"
      },
      {
        "input": "beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\"]",
        "output": "0"
      }
    ],
    "approach": "<p><strong>BFS — shortest path in an implicit graph:</strong></p><ol><li>Put all words from wordList into a Set for O(1) lookup.</li><li>Start BFS from beginWord with level 1.</li><li>For each word, try changing each character to every letter a-z.</li><li>If the new word is in the set, add it to the queue and remove from set (marks as visited).</li><li>When we reach endWord, return the current level.</li></ol><p>Each word has 26 * L neighbors to check, where L is word length.</p>",
    "timeComplexity": "O(M² * N) where M = word length, N = wordList size",
    "spaceComplexity": "O(M * N)",
    "javaCode": "class Solution {\n    public int ladderLength(String beginWord, String endWord, List<String> wordList) {\n        Set<String> wordSet = new HashSet<>(wordList);\n        if (!wordSet.contains(endWord)) return 0;\n        Queue<String> queue = new LinkedList<>();\n        queue.add(beginWord);\n        int level = 1;\n        while (!queue.isEmpty()) {\n            int size = queue.size();\n            for (int i = 0; i < size; i++) {\n                String word = queue.poll();\n                char[] chars = word.toCharArray();\n                for (int j = 0; j < chars.length; j++) {\n                    char orig = chars[j];\n                    for (char c = 'a'; c <= 'z'; c++) {\n                        chars[j] = c;\n                        String newWord = new String(chars);\n                        if (newWord.equals(endWord)) return level + 1;\n                        if (wordSet.contains(newWord)) {\n                            queue.add(newWord);\n                            wordSet.remove(newWord);\n                        }\n                    }\n                    chars[j] = orig;\n                }\n            }\n            level++;\n        }\n        return 0;\n    }\n}",
    "starterCode": "function ladderLength(beginWord, endWord, wordList) {\n  // Return shortest transformation sequence length\n  // Return 0 if no valid sequence exists\n  \n}",
    "solutionCode": "function ladderLength(beginWord, endWord, wordList) {\n  var wordSet = new Set(wordList);\n  if (!wordSet.has(endWord)) return 0;\n  var queue = [beginWord];\n  var level = 1;\n  while (queue.length) {\n    var size = queue.length;\n    for (var i = 0; i < size; i++) {\n      var word = queue.shift();\n      for (var j = 0; j < word.length; j++) {\n        for (var c = 0; c < 26; c++) {\n          var ch = String.fromCharCode(97 + c);\n          var newWord = word.substring(0, j) + ch + word.substring(j + 1);\n          if (newWord === endWord) return level + 1;\n          if (wordSet.has(newWord)) {\n            queue.push(newWord);\n            wordSet.delete(newWord);\n          }\n        }\n      }\n    }\n    level++;\n  }\n  return 0;\n}",
    "testCode": "test(\"hit->cog\", ladderLength(\"hit\", \"cog\", [\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]), 5);\ntest(\"No path\", ladderLength(\"hit\", \"cog\", [\"hot\",\"dot\",\"dog\",\"lot\",\"log\"]), 0);\ntest(\"One step\", ladderLength(\"a\", \"c\", [\"a\",\"b\",\"c\"]), 2);"
  }
];

export default problems;
