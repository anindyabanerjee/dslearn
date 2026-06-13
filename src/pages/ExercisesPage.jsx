import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/layout/SectionHeader';
import CodeBlock from '../components/shared/CodeBlock';

// ─── Exercise Data ───

const exercises = [
  // ═══════════ QUICK SORT EXERCISES ═══════════
  {
    id: 1,
    title: 'Trace the Partition',
    topic: 'quicksort',
    difficulty: 'easy',
    desc: 'Given the array [10, 80, 30, 90, 40, 50, 70] with pivot = 70 (last element), manually trace the Lomuto partition. Write a Java program that prints the array state after each swap during partitioning.',
    solutionCode: `public class TracePartition {
    public static int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        System.out.println("Pivot: " + pivot);

        for (int j = low; j < high; j++) {
            System.out.printf("  Compare arr[%d]=%d with pivot %d: ", j, arr[j], pivot);
            if (arr[j] <= pivot) {
                i++;
                int temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
                System.out.println("SWAP -> " + java.util.Arrays.toString(arr));
            } else {
                System.out.println("no swap");
            }
        }
        int temp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = temp;
        System.out.println("Place pivot -> " + java.util.Arrays.toString(arr));
        return i + 1;
    }

    public static void main(String[] args) {
        int[] arr = {10, 80, 30, 90, 40, 50, 70};
        System.out.println("Before: " + java.util.Arrays.toString(arr));
        int pi = partition(arr, 0, arr.length - 1);
        System.out.println("Pivot index: " + pi);
        // Result: [10, 30, 40, 50, 70, 90, 80], pivot at index 4
    }
}`,
    solutionText: 'The partition places 70 at index 4. Elements ≤ 70 end up on the left, > 70 on the right.',
  },
  {
    id: 2,
    title: 'Quick Sort with Comparisons Counter',
    topic: 'quicksort',
    difficulty: 'easy',
    desc: 'Modify the Quick Sort implementation to count and return the total number of comparisons made during sorting. Test with arrays of size 10, 100, and 1000.',
    solutionCode: `public class QuickSortCounter {
    static int comparisons = 0;

    public static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pi = partition(arr, low, high);
            quickSort(arr, low, pi - 1);
            quickSort(arr, pi + 1, high);
        }
    }

    static int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        for (int j = low; j < high; j++) {
            comparisons++;  // Count each comparison
            if (arr[j] <= pivot) {
                i++;
                int temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
            }
        }
        int temp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = temp;
        return i + 1;
    }

    public static void main(String[] args) {
        for (int size : new int[]{10, 100, 1000}) {
            int[] arr = new java.util.Random().ints(size, 1, 10000).toArray();
            comparisons = 0;
            quickSort(arr, 0, arr.length - 1);
            System.out.printf("Size %4d -> %d comparisons%n", size, comparisons);
        }
    }
}`,
    solutionText: "You'll observe that comparisons grow roughly as O(n log n) for random data. Try a sorted array to see worst-case O(n²) behavior.",
  },
  {
    id: 3,
    title: 'Random Pivot Quick Sort',
    topic: 'quicksort',
    difficulty: 'easy',
    desc: 'Implement Quick Sort using a random pivot instead of always choosing the last element. Compare the number of comparisons on an already-sorted array of size 1000 vs the standard Lomuto version.',
    solutionCode: `import java.util.*;

public class RandomPivotQuickSort {
    static int comparisons = 0;
    static Random rand = new Random();

    public static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pi = randomPartition(arr, low, high);
            quickSort(arr, low, pi - 1);
            quickSort(arr, pi + 1, high);
        }
    }

    static int randomPartition(int[] arr, int low, int high) {
        int randomIdx = low + rand.nextInt(high - low + 1);
        int temp = arr[randomIdx]; arr[randomIdx] = arr[high]; arr[high] = temp;
        return partition(arr, low, high);
    }

    static int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        for (int j = low; j < high; j++) {
            comparisons++;
            if (arr[j] <= pivot) {
                i++;
                int t = arr[i]; arr[i] = arr[j]; arr[j] = t;
            }
        }
        int t = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = t;
        return i + 1;
    }

    public static void main(String[] args) {
        int[] sorted = new int[1000];
        for (int i = 0; i < 1000; i++) sorted[i] = i;

        comparisons = 0;
        quickSort(sorted.clone(), 0, 999);
        System.out.println("Random pivot on sorted: " + comparisons);
    }
}`,
    solutionText: "Random pivot avoids the O(n²) worst case on sorted input, bringing it back to ~O(n log n) on average.",
  },
  {
    id: 4,
    title: 'Quick Sort for Strings',
    topic: 'quicksort',
    difficulty: 'medium',
    desc: 'Adapt Quick Sort to sort an array of strings in lexicographic order. Use compareTo() for comparisons. Sort: ["banana", "apple", "cherry", "date", "fig", "elderberry", "grape"].',
    solutionCode: `import java.util.Arrays;

public class StringQuickSort {

    public static void quickSort(String[] arr, int low, int high) {
        if (low < high) {
            int pi = partition(arr, low, high);
            quickSort(arr, low, pi - 1);
            quickSort(arr, pi + 1, high);
        }
    }

    static int partition(String[] arr, int low, int high) {
        String pivot = arr[high];
        int i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j].compareTo(pivot) <= 0) {
                i++;
                String temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
            }
        }
        String temp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = temp;
        return i + 1;
    }

    public static void main(String[] args) {
        String[] fruits = {"banana", "apple", "cherry", "date",
                           "fig", "elderberry", "grape"};
        System.out.println("Before: " + Arrays.toString(fruits));
        quickSort(fruits, 0, fruits.length - 1);
        System.out.println("After:  " + Arrays.toString(fruits));
    }
}`,
    solutionText: "The only change is swapping int comparisons for String.compareTo(). This same pattern works with any Comparable<T>.",
  },
  {
    id: 5,
    title: 'Hoare Partition Scheme',
    topic: 'quicksort',
    difficulty: 'medium',
    desc: 'Implement Quick Sort using the Hoare partition scheme (two pointers from both ends). Compare swap counts against Lomuto on a random array of 1000 elements.',
    solutionCode: `import java.util.*;

public class HoareQuickSort {
    static int swaps = 0;

    public static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pi = hoarePartition(arr, low, high);
            quickSort(arr, low, pi);
            quickSort(arr, pi + 1, high);
        }
    }

    static int hoarePartition(int[] arr, int low, int high) {
        int pivot = arr[low + (high - low) / 2];
        int i = low - 1;
        int j = high + 1;

        while (true) {
            do { i++; } while (arr[i] < pivot);
            do { j--; } while (arr[j] > pivot);

            if (i >= j) return j;

            swaps++;
            int temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
        }
    }

    public static void main(String[] args) {
        int[] arr = new Random().ints(1000, 1, 10000).toArray();
        swaps = 0;
        quickSort(arr.clone(), 0, arr.length - 1);
        System.out.println("Hoare swaps: " + swaps);
    }
}`,
    solutionText: "Hoare's scheme uses two pointers converging from both ends. It performs fewer swaps because elements are moved longer distances on each swap.",
  },
  {
    id: 6,
    title: 'Kth Smallest Element (Quick Select)',
    topic: 'quicksort',
    difficulty: 'medium',
    desc: 'Using the partition logic from Quick Sort, implement Quick Select to find the k-th smallest element in an unsorted array in O(n) average time. Find the 3rd smallest in [7, 10, 4, 3, 20, 15].',
    solutionCode: `public class QuickSelect {

    public static int quickSelect(int[] arr, int low, int high, int k) {
        if (low == high) return arr[low];

        int pivotIndex = partition(arr, low, high);

        if (k == pivotIndex) {
            return arr[k];
        } else if (k < pivotIndex) {
            return quickSelect(arr, low, pivotIndex - 1, k);
        } else {
            return quickSelect(arr, pivotIndex + 1, high, k);
        }
    }

    static int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                int t = arr[i]; arr[i] = arr[j]; arr[j] = t;
            }
        }
        int t = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = t;
        return i + 1;
    }

    public static void main(String[] args) {
        int[] arr = {7, 10, 4, 3, 20, 15};
        int k = 3;
        int result = quickSelect(arr, 0, arr.length - 1, k - 1);
        System.out.println("3rd smallest: " + result); // 7
    }
}`,
    solutionText: "Quick Select only recurses into one half (not both), giving O(n) average time instead of O(n log n).",
  },
  {
    id: 7,
    title: 'Three-Way Partition (Dutch National Flag)',
    topic: 'quicksort',
    difficulty: 'medium',
    desc: 'Implement 3-way Quick Sort that handles duplicate elements efficiently. Partition into three regions: < pivot, == pivot, > pivot. Sort [4, 9, 4, 4, 1, 9, 4, 4, 9, 4, 4, 1, 4].',
    solutionCode: `import java.util.Arrays;

public class ThreeWayQuickSort {

    public static void quickSort3Way(int[] arr, int low, int high) {
        if (low >= high) return;

        int lt = low, gt = high, i = low + 1;
        int pivot = arr[low];

        while (i <= gt) {
            if (arr[i] < pivot) {
                swap(arr, lt++, i++);
            } else if (arr[i] > pivot) {
                swap(arr, i, gt--);
            } else {
                i++;
            }
        }
        quickSort3Way(arr, low, lt - 1);
        quickSort3Way(arr, gt + 1, high);
    }

    static void swap(int[] a, int i, int j) {
        int t = a[i]; a[i] = a[j]; a[j] = t;
    }

    public static void main(String[] args) {
        int[] arr = {4, 9, 4, 4, 1, 9, 4, 4, 9, 4, 4, 1, 4};
        System.out.println("Before: " + Arrays.toString(arr));
        quickSort3Way(arr, 0, arr.length - 1);
        System.out.println("After:  " + Arrays.toString(arr));
    }
}`,
    solutionText: "3-way partitioning skips re-sorting duplicates of the pivot. This is optimal for arrays with many repeated values.",
  },
  {
    id: 8,
    title: 'Iterative Quick Sort (No Recursion)',
    topic: 'quicksort',
    difficulty: 'medium',
    desc: 'Implement Quick Sort iteratively using an explicit stack. Push sub-array boundaries [low, high] onto the stack instead of making recursive calls.',
    solutionCode: `import java.util.*;

public class IterativeQuickSort {

    public static void quickSort(int[] arr) {
        Deque<int[]> stack = new ArrayDeque<>();
        stack.push(new int[]{0, arr.length - 1});

        while (!stack.isEmpty()) {
            int[] range = stack.pop();
            int low = range[0], high = range[1];

            if (low < high) {
                int pi = partition(arr, low, high);
                stack.push(new int[]{low, pi - 1});
                stack.push(new int[]{pi + 1, high});
            }
        }
    }

    static int partition(int[] arr, int low, int high) {
        int pivot = arr[high], i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                int t = arr[i]; arr[i] = arr[j]; arr[j] = t;
            }
        }
        int t = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = t;
        return i + 1;
    }

    public static void main(String[] args) {
        int[] arr = {38, 27, 43, 3, 9, 82, 10};
        System.out.println("Before: " + Arrays.toString(arr));
        quickSort(arr);
        System.out.println("After:  " + Arrays.toString(arr));
    }
}`,
    solutionText: "The iterative version avoids stack overflow on very large or deeply recursive inputs.",
  },
  {
    id: 9,
    title: 'Median-of-Three Pivot',
    topic: 'quicksort',
    difficulty: 'hard',
    desc: 'Implement Quick Sort with median-of-three pivot selection. Compare the recursion depth vs standard Lomuto on a sorted array of 10,000 elements.',
    solutionCode: `import java.util.*;

public class MedianOfThreeQS {
    static int maxDepth = 0;

    public static void quickSort(int[] arr, int low, int high, int depth) {
        maxDepth = Math.max(maxDepth, depth);
        if (low < high) {
            medianOfThree(arr, low, high);
            int pi = partition(arr, low, high);
            quickSort(arr, low, pi - 1, depth + 1);
            quickSort(arr, pi + 1, high, depth + 1);
        }
    }

    static void medianOfThree(int[] arr, int low, int high) {
        int mid = low + (high - low) / 2;
        if (arr[low] > arr[mid]) swap(arr, low, mid);
        if (arr[low] > arr[high]) swap(arr, low, high);
        if (arr[mid] > arr[high]) swap(arr, mid, high);
        swap(arr, mid, high);
    }

    static int partition(int[] arr, int low, int high) {
        int pivot = arr[high], i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                swap(arr, i, j);
            }
        }
        swap(arr, i + 1, high);
        return i + 1;
    }

    static void swap(int[] a, int i, int j) {
        int t = a[i]; a[i] = a[j]; a[j] = t;
    }

    public static void main(String[] args) {
        int[] sorted = new int[10000];
        for (int i = 0; i < 10000; i++) sorted[i] = i;

        maxDepth = 0;
        quickSort(sorted.clone(), 0, 9999, 0);
        System.out.println("Median-of-3 depth: " + maxDepth);
    }
}`,
    solutionText: "Median-of-three ensures balanced partitions on sorted/nearly-sorted data, keeping recursion depth at O(log n) instead of O(n).",
  },
  {
    id: 10,
    title: 'Hybrid Quick Sort + Insertion Sort',
    topic: 'quicksort',
    difficulty: 'hard',
    desc: 'Implement a hybrid sorting algorithm that uses Quick Sort for large sub-arrays but switches to Insertion Sort when the sub-array size falls below a threshold (e.g., 10). Benchmark against pure Quick Sort on 100,000 random elements.',
    solutionCode: `import java.util.*;

public class HybridQuickSort {
    static final int THRESHOLD = 10;

    public static void hybridSort(int[] arr, int low, int high) {
        if (high - low < THRESHOLD) {
            insertionSort(arr, low, high);
            return;
        }
        if (low < high) {
            int pi = partition(arr, low, high);
            hybridSort(arr, low, pi - 1);
            hybridSort(arr, pi + 1, high);
        }
    }

    static void insertionSort(int[] arr, int low, int high) {
        for (int i = low + 1; i <= high; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= low && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }

    static int partition(int[] arr, int low, int high) {
        int pivot = arr[high], i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                int t = arr[i]; arr[i] = arr[j]; arr[j] = t;
            }
        }
        int t = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = t;
        return i + 1;
    }

    public static void main(String[] args) {
        int[] data = new Random().ints(100_000, 1, 1_000_000).toArray();

        int[] copy1 = data.clone();
        long t1 = System.nanoTime();
        hybridSort(copy1, 0, copy1.length - 1);
        long hybrid = System.nanoTime() - t1;

        int[] copy2 = data.clone();
        long t2 = System.nanoTime();
        Arrays.sort(copy2);
        long builtin = System.nanoTime() - t2;

        System.out.printf("Hybrid:  %.2f ms%n", hybrid / 1e6);
        System.out.printf("Built-in: %.2f ms%n", builtin / 1e6);
    }
}`,
    solutionText: "Insertion Sort has low overhead for small arrays (cache-friendly, no recursion). Java's own Arrays.sort() uses a similar hybrid approach.",
  },

  // ═══════════ GRAPH EXERCISES ═══════════
  {
    id: 11,
    title: 'Build a Graph from Edge List',
    topic: 'graph',
    difficulty: 'easy',
    desc: 'Given an edge list [[0,1], [0,2], [1,3], [2,3], [3,4]], build an adjacency list and print the neighbors.',
    solutionCode: `import java.util.*;

public class BuildGraph {
    public static void main(String[] args) {
        int[][] edges = {{0,1}, {0,2}, {1,3}, {2,3}, {3,4}};
        int vertices = 5;

        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < vertices; i++) adj.add(new ArrayList<>());

        for (int[] edge : edges) {
            adj.get(edge[0]).add(edge[1]);
            adj.get(edge[1]).add(edge[0]);
        }

        for (int i = 0; i < vertices; i++) {
            System.out.println(i + " -> " + adj.get(i));
        }
    }
}`,
    solutionText: "Each undirected edge is added in both directions. This is the standard way to build an adjacency list.",
  },
  {
    id: 12,
    title: 'BFS Shortest Path Distance',
    topic: 'graph',
    difficulty: 'easy',
    desc: 'Modify BFS to compute the shortest distance from a source vertex to every other vertex. Print the distance array for a graph with 6 vertices starting from vertex 0.',
    solutionCode: `import java.util.*;

public class BFSDistance {
    public static int[] bfsDistances(List<List<Integer>> adj, int source) {
        int n = adj.size();
        int[] dist = new int[n];
        Arrays.fill(dist, -1);

        Queue<Integer> queue = new LinkedList<>();
        dist[source] = 0;
        queue.offer(source);

        while (!queue.isEmpty()) {
            int curr = queue.poll();
            for (int neighbor : adj.get(curr)) {
                if (dist[neighbor] == -1) {
                    dist[neighbor] = dist[curr] + 1;
                    queue.offer(neighbor);
                }
            }
        }
        return dist;
    }

    public static void main(String[] args) {
        int n = 6;
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[][] edges = {{0,1},{0,2},{1,3},{2,4},{3,4},{3,5},{4,5}};
        for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }

        int[] dist = bfsDistances(adj, 0);
        for (int i = 0; i < n; i++)
            System.out.println("Distance 0 -> " + i + " = " + dist[i]);
    }
}`,
    solutionText: "BFS naturally finds shortest paths in unweighted graphs because it explores all vertices at distance d before any at distance d+1.",
  },
  {
    id: 13,
    title: 'DFS Path Finder',
    topic: 'graph',
    difficulty: 'easy',
    desc: 'Write a DFS-based method that finds and prints a path between two given vertices. Return an empty list if no path exists.',
    solutionCode: `import java.util.*;

public class DFSPathFinder {

    public static List<Integer> findPath(List<List<Integer>> adj,
                                           int start, int end) {
        boolean[] visited = new boolean[adj.size()];
        List<Integer> path = new ArrayList<>();

        if (dfs(adj, start, end, visited, path)) {
            return path;
        }
        return Collections.emptyList();
    }

    static boolean dfs(List<List<Integer>> adj, int curr, int end,
                       boolean[] visited, List<Integer> path) {
        visited[curr] = true;
        path.add(curr);

        if (curr == end) return true;

        for (int neighbor : adj.get(curr)) {
            if (!visited[neighbor]) {
                if (dfs(adj, neighbor, end, visited, path)) return true;
            }
        }

        path.remove(path.size() - 1);
        return false;
    }

    public static void main(String[] args) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < 6; i++) adj.add(new ArrayList<>());
        int[][] edges = {{0,1},{0,2},{1,3},{2,4},{3,5},{4,5}};
        for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }

        System.out.println("Path 0->5: " + findPath(adj, 0, 5));
    }
}`,
    solutionText: "DFS with backtracking: add the current node to the path, recurse, and remove it if the target isn't reachable.",
  },
  {
    id: 14,
    title: 'Detect Cycle in Undirected Graph',
    topic: 'graph',
    difficulty: 'medium',
    desc: 'Write a DFS-based algorithm that detects whether an undirected graph contains a cycle.',
    solutionCode: `import java.util.*;

public class CycleDetection {

    public static boolean hasCycle(List<List<Integer>> adj) {
        boolean[] visited = new boolean[adj.size()];

        for (int i = 0; i < adj.size(); i++) {
            if (!visited[i]) {
                if (dfsCycle(adj, i, -1, visited)) return true;
            }
        }
        return false;
    }

    static boolean dfsCycle(List<List<Integer>> adj, int curr,
                            int parent, boolean[] visited) {
        visited[curr] = true;

        for (int neighbor : adj.get(curr)) {
            if (!visited[neighbor]) {
                if (dfsCycle(adj, neighbor, curr, visited)) return true;
            } else if (neighbor != parent) {
                return true;
            }
        }
        return false;
    }

    public static void main(String[] args) {
        List<List<Integer>> g1 = List.of(
            List.of(1, 2), List.of(0, 2), List.of(0, 1));
        System.out.println("Has cycle: " + hasCycle(g1)); // true

        List<List<Integer>> g2 = new ArrayList<>();
        g2.add(List.of(1, 2)); g2.add(List.of(0)); g2.add(List.of(0));
        System.out.println("Has cycle: " + hasCycle(g2)); // false
    }
}`,
    solutionText: "A cycle exists if DFS encounters a visited vertex that isn't the parent of the current vertex.",
  },
  {
    id: 15,
    title: 'Connected Components',
    topic: 'graph',
    difficulty: 'medium',
    desc: 'Find all connected components in an undirected graph. Print which vertices belong to each component.',
    solutionCode: `import java.util.*;

public class ConnectedComponents {

    public static List<List<Integer>> findComponents(
            List<List<Integer>> adj) {
        boolean[] visited = new boolean[adj.size()];
        List<List<Integer>> components = new ArrayList<>();

        for (int i = 0; i < adj.size(); i++) {
            if (!visited[i]) {
                List<Integer> component = new ArrayList<>();
                bfs(adj, i, visited, component);
                components.add(component);
            }
        }
        return components;
    }

    static void bfs(List<List<Integer>> adj, int start,
                    boolean[] visited, List<Integer> component) {
        Queue<Integer> queue = new LinkedList<>();
        visited[start] = true;
        queue.offer(start);

        while (!queue.isEmpty()) {
            int curr = queue.poll();
            component.add(curr);
            for (int neighbor : adj.get(curr)) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    queue.offer(neighbor);
                }
            }
        }
    }

    public static void main(String[] args) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < 8; i++) adj.add(new ArrayList<>());
        int[][] edges = {{0,1},{1,2},{3,4},{5,6},{6,7}};
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]);
        }

        var comps = findComponents(adj);
        for (int i = 0; i < comps.size(); i++)
            System.out.println("Component " + i + ": " + comps.get(i));
    }
}`,
    solutionText: "Run BFS/DFS from each unvisited vertex. Each run discovers one full connected component.",
  },
  {
    id: 16,
    title: 'Bipartite Graph Check',
    topic: 'graph',
    difficulty: 'medium',
    desc: 'Implement a BFS-based algorithm to check if a graph is bipartite (2-colorable).',
    solutionCode: `import java.util.*;

public class BipartiteCheck {

    public static boolean isBipartite(List<List<Integer>> adj) {
        int n = adj.size();
        int[] color = new int[n];
        Arrays.fill(color, -1);

        for (int i = 0; i < n; i++) {
            if (color[i] == -1) {
                if (!bfsColor(adj, i, color)) return false;
            }
        }
        return true;
    }

    static boolean bfsColor(List<List<Integer>> adj, int start, int[] color) {
        Queue<Integer> queue = new LinkedList<>();
        color[start] = 0;
        queue.offer(start);

        while (!queue.isEmpty()) {
            int curr = queue.poll();
            for (int neighbor : adj.get(curr)) {
                if (color[neighbor] == -1) {
                    color[neighbor] = 1 - color[curr];
                    queue.offer(neighbor);
                } else if (color[neighbor] == color[curr]) {
                    return false;
                }
            }
        }
        return true;
    }

    public static void main(String[] args) {
        List<List<Integer>> g1 = new ArrayList<>();
        for (int i = 0; i < 4; i++) g1.add(new ArrayList<>());
        int[][] e1 = {{0,1},{1,2},{2,3},{3,0}};
        for (int[] e : e1) { g1.get(e[0]).add(e[1]); g1.get(e[1]).add(e[0]); }
        System.out.println("Even cycle bipartite: " + isBipartite(g1)); // true

        List<List<Integer>> g2 = new ArrayList<>();
        for (int i = 0; i < 3; i++) g2.add(new ArrayList<>());
        int[][] e2 = {{0,1},{1,2},{2,0}};
        for (int[] e : e2) { g2.get(e[0]).add(e[1]); g2.get(e[1]).add(e[0]); }
        System.out.println("Triangle bipartite: " + isBipartite(g2)); // false
    }
}`,
    solutionText: "BFS assigns alternating colors. If a neighbor already has the same color, the graph is not bipartite.",
  },
  {
    id: 17,
    title: "Topological Sort (Kahn's Algorithm)",
    topic: 'graph',
    difficulty: 'medium',
    desc: "Implement topological sorting for a DAG using Kahn's algorithm (BFS with in-degree tracking).",
    solutionCode: `import java.util.*;

public class TopologicalSort {

    public static List<Integer> kahnSort(int vertices,
                                          List<List<Integer>> adj) {
        int[] inDegree = new int[vertices];
        for (var neighbors : adj)
            for (int n : neighbors) inDegree[n]++;

        Queue<Integer> queue = new LinkedList<>();
        for (int i = 0; i < vertices; i++)
            if (inDegree[i] == 0) queue.offer(i);

        List<Integer> order = new ArrayList<>();

        while (!queue.isEmpty()) {
            int curr = queue.poll();
            order.add(curr);

            for (int neighbor : adj.get(curr)) {
                inDegree[neighbor]--;
                if (inDegree[neighbor] == 0) queue.offer(neighbor);
            }
        }

        if (order.size() != vertices)
            throw new RuntimeException("Graph has a cycle!");

        return order;
    }

    public static void main(String[] args) {
        int v = 6;
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < v; i++) adj.add(new ArrayList<>());
        adj.get(5).addAll(List.of(0, 2));
        adj.get(4).addAll(List.of(0, 1));
        adj.get(2).add(3);
        adj.get(3).add(1);

        System.out.println("Topological order: " + kahnSort(v, adj));
    }
}`,
    solutionText: "Kahn's algorithm repeatedly removes vertices with in-degree 0.",
  },
  {
    id: 18,
    title: 'BFS on a Grid (Maze Solver)',
    topic: 'graph',
    difficulty: 'hard',
    desc: 'Given a 2D grid (0=open, 1=wall), use BFS to find the shortest path from top-left to bottom-right.',
    solutionCode: `import java.util.*;

public class MazeSolver {
    static final int[][] DIRS = {{0,1},{1,0},{0,-1},{-1,0}};

    public static List<int[]> solve(int[][] grid) {
        int rows = grid.length, cols = grid[0].length;
        if (grid[0][0] == 1 || grid[rows-1][cols-1] == 1)
            return Collections.emptyList();

        boolean[][] visited = new boolean[rows][cols];
        int[][] parent = new int[rows][cols];
        for (int[] row : parent) Arrays.fill(row, -1);

        Queue<int[]> queue = new LinkedList<>();
        queue.offer(new int[]{0, 0});
        visited[0][0] = true;

        while (!queue.isEmpty()) {
            int[] curr = queue.poll();
            int r = curr[0], c = curr[1];

            if (r == rows - 1 && c == cols - 1) {
                return reconstructPath(parent, rows, cols);
            }

            for (int[] d : DIRS) {
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols
                    && !visited[nr][nc] && grid[nr][nc] == 0) {
                    visited[nr][nc] = true;
                    parent[nr][nc] = r * cols + c;
                    queue.offer(new int[]{nr, nc});
                }
            }
        }
        return Collections.emptyList();
    }

    static List<int[]> reconstructPath(int[][] parent, int rows, int cols) {
        List<int[]> path = new ArrayList<>();
        int r = rows - 1, c = cols - 1;
        while (!(r == 0 && c == 0)) {
            path.add(new int[]{r, c});
            int p = parent[r][c];
            r = p / cols; c = p % cols;
        }
        path.add(new int[]{0, 0});
        Collections.reverse(path);
        return path;
    }

    public static void main(String[] args) {
        int[][] maze = {
            {0, 0, 1, 0, 0},
            {0, 0, 0, 0, 1},
            {1, 1, 0, 1, 0},
            {0, 0, 0, 0, 0},
            {0, 1, 1, 0, 0}
        };
        var path = solve(maze);
        System.out.println("Path length: " + (path.size() - 1));
        path.forEach(p -> System.out.printf("(%d,%d) ", p[0], p[1]));
    }
}`,
    solutionText: "BFS on a grid treats each cell as a vertex with 4 neighbors. The parent array lets us reconstruct the shortest path.",
  },
  {
    id: 19,
    title: "Dijkstra's Shortest Path",
    topic: 'graph',
    difficulty: 'hard',
    desc: "Implement Dijkstra's algorithm using a priority queue for a weighted directed graph.",
    solutionCode: `import java.util.*;

public class Dijkstra {

    record Edge(int to, int weight) {}

    public static int[] shortestPaths(List<List<Edge>> adj, int source) {
        int n = adj.size();
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[source] = 0;

        PriorityQueue<int[]> pq = new PriorityQueue<>(
            Comparator.comparingInt(a -> a[0]));
        pq.offer(new int[]{0, source});

        while (!pq.isEmpty()) {
            int[] curr = pq.poll();
            int d = curr[0], u = curr[1];

            if (d > dist[u]) continue;

            for (Edge edge : adj.get(u)) {
                int newDist = dist[u] + edge.weight();
                if (newDist < dist[edge.to()]) {
                    dist[edge.to()] = newDist;
                    pq.offer(new int[]{newDist, edge.to()});
                }
            }
        }
        return dist;
    }

    public static void main(String[] args) {
        int n = 5;
        List<List<Edge>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());

        adj.get(0).add(new Edge(1, 4));
        adj.get(0).add(new Edge(2, 1));
        adj.get(2).add(new Edge(1, 2));
        adj.get(1).add(new Edge(3, 1));
        adj.get(2).add(new Edge(3, 5));
        adj.get(3).add(new Edge(4, 3));

        int[] dist = shortestPaths(adj, 0);
        for (int i = 0; i < n; i++)
            System.out.println("0 -> " + i + " = " + dist[i]);
    }
}`,
    solutionText: "Dijkstra's greedy approach always processes the closest unvisited vertex first. O((V + E) log V) time. Doesn't work with negative weights.",
  },
  {
    id: 20,
    title: 'Detect Cycle in Directed Graph',
    topic: 'graph',
    difficulty: 'hard',
    desc: 'Implement cycle detection using DFS with three coloring states: WHITE, GRAY, BLACK.',
    solutionCode: `import java.util.*;

public class DirectedCycleDetection {
    static final int WHITE = 0, GRAY = 1, BLACK = 2;

    public static boolean hasCycle(List<List<Integer>> adj) {
        int n = adj.size();
        int[] color = new int[n];

        for (int i = 0; i < n; i++) {
            if (color[i] == WHITE) {
                if (dfs(adj, i, color)) return true;
            }
        }
        return false;
    }

    static boolean dfs(List<List<Integer>> adj, int u, int[] color) {
        color[u] = GRAY;

        for (int v : adj.get(u)) {
            if (color[v] == GRAY) return true;
            if (color[v] == WHITE && dfs(adj, v, color)) return true;
        }

        color[u] = BLACK;
        return false;
    }

    public static void main(String[] args) {
        List<List<Integer>> g1 = new ArrayList<>();
        for (int i = 0; i < 3; i++) g1.add(new ArrayList<>());
        g1.get(0).add(1); g1.get(1).add(2); g1.get(2).add(0);
        System.out.println("Has cycle: " + hasCycle(g1)); // true

        List<List<Integer>> g2 = new ArrayList<>();
        for (int i = 0; i < 3; i++) g2.add(new ArrayList<>());
        g2.get(0).add(1); g2.get(0).add(2); g2.get(1).add(2);
        System.out.println("Has cycle: " + hasCycle(g2)); // false
    }
}`,
    solutionText: 'GRAY = "on the current recursion stack." Finding a GRAY neighbor is a back edge, proving a cycle.',
  },

  // ═══════════ TREE EXERCISES ═══════════
  {
    id: 21,
    title: 'Build a BST from Array',
    topic: 'tree',
    difficulty: 'easy',
    desc: 'Insert [15, 10, 20, 8, 12, 17, 25] into an empty BST, then print inorder traversal.',
    solutionCode: `import java.util.*;

public class BuildBST {
    static class Node {
        int val;
        Node left, right;
        Node(int val) { this.val = val; }
    }

    static Node insert(Node root, int val) {
        if (root == null) return new Node(val);
        if (val < root.val) root.left = insert(root.left, val);
        else if (val > root.val) root.right = insert(root.right, val);
        return root;
    }

    static void inorder(Node root, List<Integer> result) {
        if (root == null) return;
        inorder(root.left, result);
        result.add(root.val);
        inorder(root.right, result);
    }

    public static void main(String[] args) {
        Node root = null;
        for (int val : new int[]{15, 10, 20, 8, 12, 17, 25}) {
            root = insert(root, val);
        }
        List<Integer> sorted = new ArrayList<>();
        inorder(root, sorted);
        System.out.println("Inorder: " + sorted);
    }
}`,
    solutionText: "Inorder traversal of a BST always produces sorted output.",
  },
  {
    id: 22,
    title: 'Count Nodes and Leaves',
    topic: 'tree',
    difficulty: 'easy',
    desc: 'Write recursive methods to count total nodes and leaf nodes.',
    solutionCode: `public class CountNodes {
    static class Node {
        int val;
        Node left, right;
        Node(int val) { this.val = val; }
    }

    static int countAll(Node root) {
        if (root == null) return 0;
        return 1 + countAll(root.left) + countAll(root.right);
    }

    static int countLeaves(Node root) {
        if (root == null) return 0;
        if (root.left == null && root.right == null) return 1;
        return countLeaves(root.left) + countLeaves(root.right);
    }

    static Node insert(Node root, int val) {
        if (root == null) return new Node(val);
        if (val < root.val) root.left = insert(root.left, val);
        else root.right = insert(root.right, val);
        return root;
    }

    public static void main(String[] args) {
        Node root = null;
        for (int v : new int[]{50, 30, 70, 20, 40, 60, 80, 10})
            root = insert(root, v);

        System.out.println("Total nodes: " + countAll(root));   // 8
        System.out.println("Leaf nodes:  " + countLeaves(root)); // 3
    }
}`,
    solutionText: "A leaf has both children null. Total = 1 + count(left) + count(right).",
  },
  {
    id: 23,
    title: 'Height of a Binary Tree',
    topic: 'tree',
    difficulty: 'easy',
    desc: 'Write a recursive method to compute the height (longest root-to-leaf path).',
    solutionCode: `public class TreeHeight {
    static class Node {
        int val;
        Node left, right;
        Node(int val) { this.val = val; }
    }

    static int height(Node root) {
        if (root == null) return -1;
        return 1 + Math.max(height(root.left), height(root.right));
    }

    static Node insert(Node root, int val) {
        if (root == null) return new Node(val);
        if (val < root.val) root.left = insert(root.left, val);
        else root.right = insert(root.right, val);
        return root;
    }

    public static void main(String[] args) {
        Node balanced = null;
        for (int v : new int[]{50, 30, 70, 20, 40, 60, 80})
            balanced = insert(balanced, v);
        System.out.println("Balanced height: " + height(balanced)); // 2

        Node skewed = null;
        for (int v : new int[]{10, 20, 30, 40, 50})
            skewed = insert(skewed, v);
        System.out.println("Skewed height:   " + height(skewed));  // 4
    }
}`,
    solutionText: "Height = 1 + max(left height, right height). Skewed trees have height n-1.",
  },
  {
    id: 24,
    title: 'Iterative Inorder Traversal',
    topic: 'tree',
    difficulty: 'medium',
    desc: 'Implement inorder traversal iteratively using an explicit stack.',
    solutionCode: `import java.util.*;

public class IterativeInorder {
    static class Node {
        int val;
        Node left, right;
        Node(int val) { this.val = val; }
    }

    static List<Integer> inorderIterative(Node root) {
        List<Integer> result = new ArrayList<>();
        Deque<Node> stack = new ArrayDeque<>();
        Node current = root;

        while (current != null || !stack.isEmpty()) {
            while (current != null) {
                stack.push(current);
                current = current.left;
            }
            current = stack.pop();
            result.add(current.val);
            current = current.right;
        }
        return result;
    }

    static Node insert(Node root, int val) {
        if (root == null) return new Node(val);
        if (val < root.val) root.left = insert(root.left, val);
        else root.right = insert(root.right, val);
        return root;
    }

    public static void main(String[] args) {
        Node root = null;
        for (int v : new int[]{50, 30, 70, 20, 40, 60, 80, 10})
            root = insert(root, v);

        System.out.println(inorderIterative(root));
    }
}`,
    solutionText: "Push all left children first, then pop-visit-go-right. Mimics the recursive call stack.",
  },
  {
    id: 25,
    title: 'Validate a BST',
    topic: 'tree',
    difficulty: 'medium',
    desc: 'Check whether a binary tree is a valid BST using min/max bounds.',
    solutionCode: `public class ValidateBST {
    static class Node {
        int val;
        Node left, right;
        Node(int val) { this.val = val; }
    }

    static boolean isValidBST(Node root) {
        return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    static boolean validate(Node node, long min, long max) {
        if (node == null) return true;
        if (node.val <= min || node.val >= max) return false;

        return validate(node.left, min, node.val)
            && validate(node.right, node.val, max);
    }

    public static void main(String[] args) {
        Node valid = new Node(50);
        valid.left = new Node(30);
        valid.right = new Node(70);
        valid.left.left = new Node(20);
        valid.left.right = new Node(40);
        System.out.println("Valid BST: " + isValidBST(valid)); // true

        Node invalid = new Node(50);
        invalid.left = new Node(30);
        invalid.right = new Node(70);
        invalid.left.right = new Node(60);
        System.out.println("Invalid BST: " + isValidBST(invalid)); // false
    }
}`,
    solutionText: "Pass min/max bounds down the tree. The entire left subtree must be less than root.",
  },
  {
    id: 26,
    title: 'Mirror / Invert a Binary Tree',
    topic: 'tree',
    difficulty: 'medium',
    desc: 'Invert (mirror) a binary tree. Verify by printing inorder before and after.',
    solutionCode: `import java.util.*;

public class InvertTree {
    static class Node {
        int val;
        Node left, right;
        Node(int val) { this.val = val; }
    }

    static Node invert(Node root) {
        if (root == null) return null;

        Node temp = root.left;
        root.left = invert(root.right);
        root.right = invert(temp);

        return root;
    }

    static void inorder(Node root, List<Integer> result) {
        if (root == null) return;
        inorder(root.left, result);
        result.add(root.val);
        inorder(root.right, result);
    }

    static Node insert(Node root, int val) {
        if (root == null) return new Node(val);
        if (val < root.val) root.left = insert(root.left, val);
        else root.right = insert(root.right, val);
        return root;
    }

    public static void main(String[] args) {
        Node root = null;
        for (int v : new int[]{50, 30, 70, 20, 40, 60, 80})
            root = insert(root, v);

        List<Integer> before = new ArrayList<>();
        inorder(root, before);
        System.out.println("Before: " + before);

        root = invert(root);

        List<Integer> after = new ArrayList<>();
        inorder(root, after);
        System.out.println("After:  " + after);
    }
}`,
    solutionText: "Recursively swap left and right at every node. After inversion, inorder gives descending order.",
  },
  {
    id: 27,
    title: 'Lowest Common Ancestor in BST',
    topic: 'tree',
    difficulty: 'medium',
    desc: 'Find the LCA of two nodes using the BST property for O(h) time.',
    solutionCode: `public class LowestCommonAncestor {
    static class Node {
        int val;
        Node left, right;
        Node(int val) { this.val = val; }
    }

    static Node lca(Node root, int p, int q) {
        if (root == null) return null;

        if (p < root.val && q < root.val)
            return lca(root.left, p, q);

        if (p > root.val && q > root.val)
            return lca(root.right, p, q);

        return root;
    }

    static Node insert(Node root, int val) {
        if (root == null) return new Node(val);
        if (val < root.val) root.left = insert(root.left, val);
        else root.right = insert(root.right, val);
        return root;
    }

    public static void main(String[] args) {
        Node root = null;
        for (int v : new int[]{50, 30, 70, 20, 40, 60, 80, 10})
            root = insert(root, v);

        System.out.println("LCA(10,40) = " + lca(root, 10, 40).val); // 30
        System.out.println("LCA(20,80) = " + lca(root, 20, 80).val); // 50
        System.out.println("LCA(60,80) = " + lca(root, 60, 80).val); // 70
    }
}`,
    solutionText: 'LCA is where the two values "split" -- one goes left and one goes right.',
  },
  {
    id: 28,
    title: 'BST Delete Operation',
    topic: 'tree',
    difficulty: 'hard',
    desc: 'Implement BST delete handling all three cases: leaf, one child, two children.',
    solutionCode: `import java.util.*;

public class BSTDelete {
    static class Node {
        int val;
        Node left, right;
        Node(int val) { this.val = val; }
    }

    static Node delete(Node root, int val) {
        if (root == null) return null;

        if (val < root.val) {
            root.left = delete(root.left, val);
        } else if (val > root.val) {
            root.right = delete(root.right, val);
        } else {
            if (root.left == null) return root.right;
            if (root.right == null) return root.left;

            Node successor = findMin(root.right);
            root.val = successor.val;
            root.right = delete(root.right, successor.val);
        }
        return root;
    }

    static Node findMin(Node node) {
        while (node.left != null) node = node.left;
        return node;
    }

    static Node insert(Node root, int val) {
        if (root == null) return new Node(val);
        if (val < root.val) root.left = insert(root.left, val);
        else root.right = insert(root.right, val);
        return root;
    }

    static void inorder(Node root, List<Integer> r) {
        if (root == null) return;
        inorder(root.left, r); r.add(root.val); inorder(root.right, r);
    }

    public static void main(String[] args) {
        Node root = null;
        for (int v : new int[]{50, 30, 70, 20, 40, 60, 80})
            root = insert(root, v);

        List<Integer> r1 = new ArrayList<>();
        inorder(root, r1);
        System.out.println("Before: " + r1);

        root = delete(root, 30);
        List<Integer> r2 = new ArrayList<>();
        inorder(root, r2);
        System.out.println("After delete 30: " + r2);
    }
}`,
    solutionText: "Hardest case = two children: find inorder successor, copy value, delete successor.",
  },
  {
    id: 29,
    title: 'Serialize and Deserialize a Binary Tree',
    topic: 'tree',
    difficulty: 'hard',
    desc: 'Serialize a tree to string and deserialize it back using preorder + null sentinels.',
    solutionCode: `import java.util.*;

public class SerializeTree {
    static class Node {
        int val;
        Node left, right;
        Node(int val) { this.val = val; }
    }

    static String serialize(Node root) {
        StringBuilder sb = new StringBuilder();
        serializeHelper(root, sb);
        return sb.toString();
    }

    static void serializeHelper(Node node, StringBuilder sb) {
        if (node == null) {
            sb.append("null,");
            return;
        }
        sb.append(node.val).append(",");
        serializeHelper(node.left, sb);
        serializeHelper(node.right, sb);
    }

    static Node deserialize(String data) {
        Queue<String> tokens = new LinkedList<>(
            Arrays.asList(data.split(",")));
        return deserializeHelper(tokens);
    }

    static Node deserializeHelper(Queue<String> tokens) {
        String val = tokens.poll();
        if (val == null || val.equals("null")) return null;

        Node node = new Node(Integer.parseInt(val));
        node.left = deserializeHelper(tokens);
        node.right = deserializeHelper(tokens);
        return node;
    }

    static void inorder(Node root, List<Integer> r) {
        if (root == null) return;
        inorder(root.left, r); r.add(root.val); inorder(root.right, r);
    }

    public static void main(String[] args) {
        Node root = new Node(50);
        root.left = new Node(30);
        root.right = new Node(70);
        root.left.left = new Node(20);
        root.left.right = new Node(40);

        String encoded = serialize(root);
        System.out.println("Serialized: " + encoded);

        Node decoded = deserialize(encoded);
        List<Integer> result = new ArrayList<>();
        inorder(decoded, result);
        System.out.println("Deserialized inorder: " + result);
    }
}`,
    solutionText: 'Preorder serialization records each node before its children. "null" sentinels mark subtree ends.',
  },
  {
    id: 30,
    title: 'Build a Balanced BST from Sorted Array',
    topic: 'tree',
    difficulty: 'hard',
    desc: 'Construct a height-balanced BST from sorted array [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].',
    solutionCode: `import java.util.*;

public class SortedArrayToBST {
    static class Node {
        int val;
        Node left, right;
        Node(int val) { this.val = val; }
    }

    static Node buildBST(int[] sorted, int left, int right) {
        if (left > right) return null;

        int mid = left + (right - left) / 2;
        Node node = new Node(sorted[mid]);
        node.left = buildBST(sorted, left, mid - 1);
        node.right = buildBST(sorted, mid + 1, right);
        return node;
    }

    static List<List<Integer>> levelOrder(Node root) {
        List<List<Integer>> levels = new ArrayList<>();
        if (root == null) return levels;

        Queue<Node> queue = new LinkedList<>();
        queue.offer(root);

        while (!queue.isEmpty()) {
            int size = queue.size();
            List<Integer> level = new ArrayList<>();
            for (int i = 0; i < size; i++) {
                Node curr = queue.poll();
                level.add(curr.val);
                if (curr.left != null)  queue.offer(curr.left);
                if (curr.right != null) queue.offer(curr.right);
            }
            levels.add(level);
        }
        return levels;
    }

    static int height(Node root) {
        if (root == null) return -1;
        return 1 + Math.max(height(root.left), height(root.right));
    }

    public static void main(String[] args) {
        int[] sorted = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
        Node root = buildBST(sorted, 0, sorted.length - 1);

        System.out.println("Level-order:");
        for (var level : levelOrder(root))
            System.out.println("  " + level);

        System.out.println("Height: " + height(root));
    }
}`,
    solutionText: "Always pick the middle element as root. Divide-and-conquer guarantees O(log n) height.",
  },
];

// ─── Helper: topic display config ───
const topicConfig = {
  quicksort: { label: 'Quick Sort', headingClass: 'topic-heading-qs', badgeClass: 'badge-qs', badgeLabel: 'Quick Sort' },
  graph: { label: 'Graph', headingClass: 'topic-heading-graph', badgeClass: 'badge-graph', badgeLabel: 'Graphs' },
  tree: { label: 'Tree', headingClass: 'topic-heading-tree', badgeClass: 'badge-tree', badgeLabel: 'Trees' },
};

const difficultyConfig = {
  easy: { badgeClass: 'badge-easy', exerciseClass: 'exercise-easy', label: 'Easy' },
  medium: { badgeClass: 'badge-medium', exerciseClass: 'exercise-medium', label: 'Medium' },
  hard: { badgeClass: 'badge-hard', exerciseClass: 'exercise-hard', label: 'Hard' },
};

export default function ExercisesPage() {
  const [difficulty, setDifficulty] = useState('all');
  const [topic, setTopic] = useState('all');

  const filtered = useMemo(() => {
    return exercises.filter(ex => {
      const matchDiff = difficulty === 'all' || ex.difficulty === difficulty;
      const matchTopic = topic === 'all' || ex.topic === topic;
      return matchDiff && matchTopic;
    });
  }, [difficulty, topic]);

  const counts = useMemo(() => ({
    total: filtered.length,
    easy: exercises.filter(e => e.difficulty === 'easy').length,
    medium: exercises.filter(e => e.difficulty === 'medium').length,
    hard: exercises.filter(e => e.difficulty === 'hard').length,
  }), [filtered]);

  // Group filtered exercises by topic
  const grouped = useMemo(() => {
    const groups = {};
    for (const ex of filtered) {
      if (!groups[ex.topic]) groups[ex.topic] = [];
      groups[ex.topic].push(ex);
    }
    return groups;
  }, [filtered]);

  const topicOrder = ['quicksort', 'graph', 'tree'];

  return (
    <section className="topic-section">
      <SectionHeader
        title="Practice Exercises"
        subtitle="30 hands-on coding exercises across all topics, from beginner to advanced"
        bgClass="exercises-bg"
      />

      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stat-item"><strong>{filtered.length}</strong> Exercises</div>
        <div className="stat-item easy"><strong>{counts.easy}</strong> Easy</div>
        <div className="stat-item medium"><strong>{counts.medium}</strong> Medium</div>
        <div className="stat-item hard"><strong>{counts.hard}</strong> Hard</div>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="filter-group">
          <span className="filter-label">Difficulty:</span>
          {['all', 'easy', 'medium', 'hard'].map(d => (
            <button
              key={d}
              className={`filter-btn${difficulty === d ? ' active' : ''}`}
              onClick={() => setDifficulty(d)}
            >
              {d === 'all' ? 'All' : d.charAt(0).toUpperCase() + d.slice(1)}
            </button>
          ))}
        </div>
        <span className="filter-divider">|</span>
        <div className="filter-group">
          <span className="filter-label">Topic:</span>
          <button
            className={`filter-btn${topic === 'all' ? ' active' : ''}`}
            onClick={() => setTopic('all')}
          >
            All
          </button>
          <button
            className={`filter-btn${topic === 'quicksort' ? ' active' : ''}`}
            onClick={() => setTopic('quicksort')}
          >
            Quick Sort
          </button>
          <button
            className={`filter-btn${topic === 'graph' ? ' active' : ''}`}
            onClick={() => setTopic('graph')}
          >
            Graphs
          </button>
          <button
            className={`filter-btn${topic === 'tree' ? ' active' : ''}`}
            onClick={() => setTopic('tree')}
          >
            Trees
          </button>
        </div>
      </div>

      <div className="container">
        {topicOrder.map(t => {
          const exs = grouped[t];
          if (!exs || exs.length === 0) return null;
          const cfg = topicConfig[t];

          return (
            <div className="topic-group" key={t}>
              <h3 className={`topic-heading ${cfg.headingClass}`}>{cfg.label} Exercises</h3>

              {exs.map(ex => {
                const diff = difficultyConfig[ex.difficulty];
                return (
                  <div className={`exercise ${diff.exerciseClass}`} key={ex.id}>
                    <div className="exercise-header">
                      <span className="exercise-num">#{ex.id}</span>
                      <span className="exercise-title">{ex.title}</span>
                      <span className={`badge ${diff.badgeClass}`}>{diff.label}</span>
                      <span className={`badge ${cfg.badgeClass}`}>{cfg.badgeLabel}</span>
                    </div>
                    <p className="exercise-desc">{ex.desc}</p>
                    <details>
                      <summary>View Solution</summary>
                      <div className="solution-content">
                        <CodeBlock code={ex.solutionCode} language="java" />
                        {ex.solutionText && <p>{ex.solutionText}</p>}
                      </div>
                    </details>
                  </div>
                );
              })}
            </div>
          );
        })}

        {/* Page Nav */}
        <div className="page-nav">
          <Link to="/complexity" className="btn btn-outline-light btn-sm">&larr; Complexity</Link>
          <Link to="/problems" className="btn btn-primary btn-sm">Problems &rarr;</Link>
        </div>
      </div>
    </section>
  );
}
