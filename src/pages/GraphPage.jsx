import { Link } from 'react-router-dom';
import SectionHeader from '../components/layout/SectionHeader';
import CodeBlock from '../components/shared/CodeBlock';
import BfsViz from '../components/visualizations/BfsViz';
import DfsViz from '../components/visualizations/DfsViz';
import LiveCodeEditor from '../components/shared/LiveCodeEditor';
import SidebarNav from '../components/shared/SidebarNav';

const sidebarSections = [
  { id: 'sec-fundamentals',    num: '1',  label: 'Graph Fundamentals', group: 'fundamentals' },
  { id: 'sec-trees-vs-graphs', num: '2',  label: 'Trees vs Graphs' },
  { id: 'sec-representations', num: '3',  label: 'Representations' },
  { id: 'sec-bfs',             num: '4',  label: 'BFS' },
  { id: 'sec-dfs',             num: '5',  label: 'DFS' },
  { id: 'sec-spanning-trees',  num: '6',  label: 'Spanning Trees' },
  { id: 'sec-bfs-vs-dfs',      num: '7',  label: 'BFS vs DFS' },
  { id: 'sec-build-graph',     num: '8',  label: 'Build a Graph', group: 'impl' },
  { id: 'sec-bfs-impl',        num: '9',  label: 'BFS Implementation' },
  { id: 'sec-dfs-impl',        num: '10', label: 'DFS Implementation' },
  { id: 'sec-dijkstra',        num: '11', label: "Dijkstra's Algorithm" },
  { id: 'sec-dijkstra-proof',  num: '12', label: 'Why Dijkstra Works' },
  { id: 'sec-prim-mst',        num: '13', label: "Prim's MST Algorithm" },
  { id: 'sec-topo-sort',       num: '14', label: 'Topological Sort' },
  { id: 'sec-cycle-detect',    num: '15', label: 'Cycle Detection' },
  { id: 'sec-components',      num: '16', label: 'Connected Components' },
  { id: 'sec-tsp',             num: '17', label: 'Traveling Salesman', group: 'advanced' },
  { id: 'sec-graph-types',     num: '18', label: 'Advanced Graph Types' },
  { id: 'sec-algorithms',      num: '19', label: 'Key Algorithms' },
  { id: 'sec-real-world',      num: '20', label: 'Real-World Applications', group: 'realworld' },
  { id: 'sec-companies',       num: '21', label: 'Company Use Cases' },
  { id: 'sec-which-algo',      num: '22', label: 'Which Algorithm?' },
  { id: 'sec-java',            num: '23', label: 'Java Implementation' },
];

const javaCode = `import java.util.*;

public class Graph {

    private final int vertices;
    private final List<List<Integer>> adjacencyList;

    public Graph(int vertices) {
        this.vertices = vertices;
        this.adjacencyList = new ArrayList<>();
        for (int i = 0; i < vertices; i++) {
            adjacencyList.add(new ArrayList<>());
        }
    }

    /** Add an undirected edge between u and v. */
    public void addEdge(int u, int v) {
        adjacencyList.get(u).add(v);
        adjacencyList.get(v).add(u);
    }

    // ───────────────── BFS ─────────────────

    /**
     * Breadth-First Search starting from the given source vertex.
     * Uses a queue to explore neighbors level by level.
     */
    public List<Integer> bfs(int source) {
        List<Integer> order = new ArrayList<>();
        boolean[] visited = new boolean[vertices];
        Queue<Integer> queue = new LinkedList<>();

        visited[source] = true;
        queue.offer(source);

        while (!queue.isEmpty()) {
            int current = queue.poll();
            order.add(current);

            // Enqueue all unvisited neighbors
            for (int neighbor : adjacencyList.get(current)) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    queue.offer(neighbor);
                }
            }
        }
        return order;
    }

    // ───────────────── DFS (Iterative) ─────────────────

    /**
     * Depth-First Search using an explicit stack.
     * Explores as deep as possible before backtracking.
     */
    public List<Integer> dfsIterative(int source) {
        List<Integer> order = new ArrayList<>();
        boolean[] visited = new boolean[vertices];
        Deque<Integer> stack = new ArrayDeque<>();

        stack.push(source);

        while (!stack.isEmpty()) {
            int current = stack.pop();

            if (!visited[current]) {
                visited[current] = true;
                order.add(current);

                // Push neighbors in reverse order for consistent traversal
                List<Integer> neighbors = adjacencyList.get(current);
                for (int i = neighbors.size() - 1; i >= 0; i--) {
                    if (!visited[neighbors.get(i)]) {
                        stack.push(neighbors.get(i));
                    }
                }
            }
        }
        return order;
    }

    // ───────────────── DFS (Recursive) ─────────────────

    public List<Integer> dfsRecursive(int source) {
        List<Integer> order = new ArrayList<>();
        boolean[] visited = new boolean[vertices];
        dfsHelper(source, visited, order);
        return order;
    }

    private void dfsHelper(int vertex, boolean[] visited, List<Integer> order) {
        visited[vertex] = true;
        order.add(vertex);

        for (int neighbor : adjacencyList.get(vertex)) {
            if (!visited[neighbor]) {
                dfsHelper(neighbor, visited, order);
            }
        }
    }

    // ───────────────── Demo ─────────────────

    public static void main(String[] args) {
        //     0
        //    / \\
        //   1   2
        //   |   |
        //   3---4
        //    \\ /
        //     5
        var graph = new Graph(6);
        graph.addEdge(0, 1);
        graph.addEdge(0, 2);
        graph.addEdge(1, 3);
        graph.addEdge(2, 4);
        graph.addEdge(3, 4);
        graph.addEdge(3, 5);
        graph.addEdge(4, 5);

        System.out.println("BFS from 0:           " + graph.bfs(0));
        System.out.println("DFS (iterative) from 0: " + graph.dfsIterative(0));
        System.out.println("DFS (recursive) from 0: " + graph.dfsRecursive(0));
        // BFS from 0:           [0, 1, 2, 3, 4, 5]
        // DFS (iterative) from 0: [0, 1, 3, 4, 2, 5]
        // DFS (recursive) from 0: [0, 1, 3, 4, 2, 5]
    }
}`;

export default function GraphPage() {
  return (
    <section id="graph" className="topic-section">
      <SectionHeader
        title="Graphs & Graph Traversal"
        subtitle="Representing and exploring connected data structures"
        bgClass="graph-bg"
      />
      <div className="page-with-sidebar">
        <SidebarNav
          sections={sidebarSections}
          title="Graphs & Traversal"
          subtitle="23 sections — concepts, code & real-world use"
        />
        <div className="page-content">

        {/* 1. Graph Fundamentals */}
        <div className="card" id="sec-fundamentals">
          <h3>1. Graph Fundamentals</h3>
          <p>A <strong>graph</strong> is a non-linear data structure consisting of <strong>vertices</strong> (nodes) and <strong>edges</strong> (connections between nodes).</p>

          <div className="two-col">
            <div className="col-card">
              <h4>Key Terminology</h4>
              <ul>
                <li><strong>Vertex (Node)</strong> &mdash; a fundamental unit of the graph</li>
                <li><strong>Edge</strong> &mdash; a connection between two vertices</li>
                <li><strong>Directed</strong> &mdash; edges have a direction (A&rarr;B)</li>
                <li><strong>Undirected</strong> &mdash; edges are bidirectional</li>
                <li><strong>Weighted</strong> &mdash; edges carry a cost/distance</li>
                <li><strong>Degree</strong> &mdash; number of edges connected to a vertex</li>
                <li><strong>Path</strong> &mdash; a sequence of vertices connected by edges</li>
                <li><strong>Cycle</strong> &mdash; a path that starts and ends at the same vertex</li>
              </ul>
            </div>
            <div className="col-card">
              <h4>Types of Graphs</h4>
              <div className="svg-container">
                <svg viewBox="0 0 460 300">
                  <defs>
                    <marker id="arrowG" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                      <polygon points="0 0, 10 3.5, 0 7" fill="#ff7043"/>
                    </marker>
                  </defs>

                  {/* ── Undirected ── */}
                  <text x="100" y="24" className="svg-diagram-label">Undirected</text>

                  <line x1="72" y1="68" x2="128" y2="55" className="svg-diagram-edge blue" />
                  <line x1="72" y1="88" x2="128" y2="118" className="svg-diagram-edge blue" />
                  <line x1="150" y1="72" x2="150" y2="102" className="svg-diagram-edge blue" />

                  <circle cx="50" cy="80" r="22" className="svg-diagram-node blue" />
                  <text x="50" y="86" className="svg-diagram-node-text">A</text>
                  <circle cx="150" cy="52" r="22" className="svg-diagram-node blue" />
                  <text x="150" y="58" className="svg-diagram-node-text">B</text>
                  <circle cx="150" cy="125" r="22" className="svg-diagram-node blue" />
                  <text x="150" y="131" className="svg-diagram-node-text">C</text>

                  {/* ── Directed ── */}
                  <text x="340" y="24" className="svg-diagram-label">Directed</text>

                  <line x1="282" y1="68" x2="333" y2="55" className="svg-diagram-edge orange" markerEnd="url(#arrowG)" />
                  <line x1="282" y1="88" x2="333" y2="118" className="svg-diagram-edge orange" markerEnd="url(#arrowG)" />
                  <line x1="360" y1="72" x2="360" y2="102" className="svg-diagram-edge orange" markerEnd="url(#arrowG)" />

                  <circle cx="260" cy="80" r="22" className="svg-diagram-node orange" />
                  <text x="260" y="86" className="svg-diagram-node-text">A</text>
                  <circle cx="360" cy="52" r="22" className="svg-diagram-node orange" />
                  <text x="360" y="58" className="svg-diagram-node-text">B</text>
                  <circle cx="360" cy="125" r="22" className="svg-diagram-node orange" />
                  <text x="360" y="131" className="svg-diagram-node-text">C</text>

                  {/* ── Weighted ── */}
                  <text x="230" y="195" className="svg-diagram-label">Weighted</text>

                  <line x1="130" y1="250" x2="200" y2="250" className="svg-diagram-edge green" />
                  <text x="165" y="240" className="svg-diagram-weight">5</text>
                  <line x1="260" y1="250" x2="330" y2="250" className="svg-diagram-edge green" />
                  <text x="295" y="240" className="svg-diagram-weight">3</text>

                  <circle cx="108" cy="250" r="22" className="svg-diagram-node green" />
                  <text x="108" y="256" className="svg-diagram-node-text">A</text>
                  <circle cx="230" cy="250" r="22" className="svg-diagram-node green" />
                  <text x="230" y="256" className="svg-diagram-node-text">B</text>
                  <circle cx="352" cy="250" r="22" className="svg-diagram-node green" />
                  <text x="352" y="256" className="svg-diagram-node-text">C</text>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Trees vs Graphs */}
        <div className="card" id="sec-trees-vs-graphs">
          <h3>2. Trees vs Graphs — How They Relate</h3>
          <p>A <strong>tree</strong> is a special type of graph that is <strong>connected</strong>, <strong>undirected</strong>, and <strong>acyclic</strong>. Every tree is a graph, but not every graph is a tree. Understanding this relationship is fundamental.</p>

          <div className="svg-container">
            <svg viewBox="0 0 700 200">
              {/* ── Graph with cycles (NOT a tree) ── */}
              <text x="175" y="20" className="svg-diagram-label">Graph (has cycles — NOT a tree)</text>
              <line x1="72" y1="60" x2="148" y2="60" className="svg-diagram-edge orange" />
              <line x1="148" y1="60" x2="228" y2="60" className="svg-diagram-edge orange" />
              <line x1="72" y1="60" x2="110" y2="130" className="svg-diagram-edge orange" />
              <line x1="148" y1="60" x2="110" y2="130" className="svg-diagram-edge orange" />
              <line x1="148" y1="60" x2="190" y2="130" className="svg-diagram-edge orange" />
              <line x1="228" y1="60" x2="190" y2="130" className="svg-diagram-edge orange" />
              <line x1="110" y1="130" x2="190" y2="130" className="svg-diagram-edge orange" />
              <circle cx="72" cy="60" r="20" className="svg-diagram-node orange" />
              <text x="72" y="66" className="svg-diagram-node-text">A</text>
              <circle cx="148" cy="60" r="20" className="svg-diagram-node orange" />
              <text x="148" y="66" className="svg-diagram-node-text">B</text>
              <circle cx="228" cy="60" r="20" className="svg-diagram-node orange" />
              <text x="228" y="66" className="svg-diagram-node-text">C</text>
              <circle cx="110" cy="130" r="20" className="svg-diagram-node orange" />
              <text x="110" y="136" className="svg-diagram-node-text">D</text>
              <circle cx="190" cy="130" r="20" className="svg-diagram-node orange" />
              <text x="190" y="136" className="svg-diagram-node-text">E</text>
              <text x="150" y="175" textAnchor="middle" fill="var(--text-muted)" fontSize="12">5 vertices, 7 edges, has cycles</text>

              {/* ── Tree (same nodes, no cycles) ── */}
              <text x="525" y="20" className="svg-diagram-label">Tree (same nodes — no cycles)</text>
              <line x1="525" y1="55" x2="460" y2="110" className="svg-diagram-edge green" />
              <line x1="525" y1="55" x2="590" y2="110" className="svg-diagram-edge green" />
              <line x1="460" y1="110" x2="420" y2="165" className="svg-diagram-edge green" />
              <line x1="460" y1="110" x2="500" y2="165" className="svg-diagram-edge green" />
              <circle cx="525" cy="55" r="20" className="svg-diagram-node green" />
              <text x="525" y="61" className="svg-diagram-node-text">B</text>
              <circle cx="460" cy="110" r="20" className="svg-diagram-node green" />
              <text x="460" y="116" className="svg-diagram-node-text">A</text>
              <circle cx="590" cy="110" r="20" className="svg-diagram-node green" />
              <text x="590" y="116" className="svg-diagram-node-text">C</text>
              <circle cx="420" cy="165" r="20" className="svg-diagram-node green" />
              <text x="420" y="171" className="svg-diagram-node-text">D</text>
              <circle cx="500" cy="165" r="20" className="svg-diagram-node green" />
              <text x="500" y="171" className="svg-diagram-node-text">E</text>
              <text x="525" y="198" textAnchor="middle" fill="var(--text-muted)" fontSize="12">5 vertices, 4 edges (n-1), no cycles</text>
            </svg>
          </div>

          <div className="two-col">
            <div className="col-card">
              <h4>What Makes a Graph a Tree?</h4>
              <ul>
                <li><strong>Connected</strong> — there is a path between every pair of vertices</li>
                <li><strong>Undirected</strong> — edges have no direction</li>
                <li><strong>Acyclic</strong> — no cycles exist (you can never return to a vertex by following edges)</li>
              </ul>
              <p>A tree with <em>n</em> vertices always has exactly <em>n - 1</em> edges. Adding any edge creates a cycle; removing any edge disconnects the tree.</p>
            </div>
            <div className="col-card">
              <h4>Key Differences</h4>
              <div className="complexity-table">
                <table className="table table-dark table-striped table-bordered">
                  <thead><tr><th>Property</th><th>Tree</th><th>General Graph</th></tr></thead>
                  <tbody>
                    <tr><td>Cycles</td><td>Never</td><td>May have cycles</td></tr>
                    <tr><td>Connectivity</td><td>Always connected</td><td>May be disconnected</td></tr>
                    <tr><td>Edges</td><td>Exactly n - 1</td><td>0 to n(n-1)/2</td></tr>
                    <tr><td>Root</td><td>Optional (one node designated)</td><td>No concept of root</td></tr>
                    <tr><td>Direction</td><td>Usually undirected</td><td>Directed or undirected</td></tr>
                    <tr><td>Path uniqueness</td><td>Exactly one path between any two nodes</td><td>May have multiple paths</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <p className="mt-3">In graph theory, we often designate one vertex as the <strong>root</strong> to create a rooted tree, but this is a convention — the underlying graph has no inherent root. The <Link to="/tree">Trees page</Link> covers BST operations and traversals in detail.</p>
        </div>

        {/* 3. Graph Representations */}
        <div className="card" id="sec-representations">
          <h3>3. Graph Representations</h3>
          <p>The same graph can be stored in memory two ways. Your choice affects both space usage and algorithm speed.</p>

          <div className="svg-container">
            <svg viewBox="0 0 700 160">
              {/* The graph being represented */}
              <text x="100" y="16" className="svg-diagram-label">Graph</text>
              <line x1="60" y1="50" x2="140" y2="50" className="svg-diagram-edge blue" />
              <line x1="60" y1="50" x2="60" y2="120" className="svg-diagram-edge blue" />
              <line x1="140" y1="50" x2="140" y2="120" className="svg-diagram-edge blue" />
              <line x1="60" y1="120" x2="140" y2="120" className="svg-diagram-edge blue" />
              <circle cx="60" cy="50" r="16" className="svg-diagram-node blue" />
              <text x="60" y="55" className="svg-diagram-node-text">0</text>
              <circle cx="140" cy="50" r="16" className="svg-diagram-node blue" />
              <text x="140" y="55" className="svg-diagram-node-text">1</text>
              <circle cx="60" cy="120" r="16" className="svg-diagram-node blue" />
              <text x="60" y="125" className="svg-diagram-node-text">2</text>
              <circle cx="140" cy="120" r="16" className="svg-diagram-node blue" />
              <text x="140" y="125" className="svg-diagram-node-text">3</text>

              <text x="210" y="85" fill="var(--text-muted)" fontSize="20">→</text>

              {/* Adjacency List visual */}
              <text x="350" y="16" className="svg-diagram-label">Adjacency List</text>
              <text x="260" y="48" fill="var(--emerald-light)" fontSize="13" fontFamily="monospace">0 →</text>
              <rect x="300" y="34" width="28" height="22" rx="4" fill="var(--bg-surface)" stroke="var(--border)" />
              <text x="314" y="50" textAnchor="middle" fill="var(--text-primary)" fontSize="12">1</text>
              <text x="335" y="48" fill="var(--text-muted)" fontSize="12">→</text>
              <rect x="348" y="34" width="28" height="22" rx="4" fill="var(--bg-surface)" stroke="var(--border)" />
              <text x="362" y="50" textAnchor="middle" fill="var(--text-primary)" fontSize="12">2</text>

              <text x="260" y="78" fill="var(--emerald-light)" fontSize="13" fontFamily="monospace">1 →</text>
              <rect x="300" y="64" width="28" height="22" rx="4" fill="var(--bg-surface)" stroke="var(--border)" />
              <text x="314" y="80" textAnchor="middle" fill="var(--text-primary)" fontSize="12">0</text>
              <text x="335" y="78" fill="var(--text-muted)" fontSize="12">→</text>
              <rect x="348" y="64" width="28" height="22" rx="4" fill="var(--bg-surface)" stroke="var(--border)" />
              <text x="362" y="80" textAnchor="middle" fill="var(--text-primary)" fontSize="12">3</text>

              <text x="260" y="108" fill="var(--emerald-light)" fontSize="13" fontFamily="monospace">2 →</text>
              <rect x="300" y="94" width="28" height="22" rx="4" fill="var(--bg-surface)" stroke="var(--border)" />
              <text x="314" y="110" textAnchor="middle" fill="var(--text-primary)" fontSize="12">0</text>
              <text x="335" y="108" fill="var(--text-muted)" fontSize="12">→</text>
              <rect x="348" y="94" width="28" height="22" rx="4" fill="var(--bg-surface)" stroke="var(--border)" />
              <text x="362" y="110" textAnchor="middle" fill="var(--text-primary)" fontSize="12">3</text>

              <text x="260" y="138" fill="var(--emerald-light)" fontSize="13" fontFamily="monospace">3 →</text>
              <rect x="300" y="124" width="28" height="22" rx="4" fill="var(--bg-surface)" stroke="var(--border)" />
              <text x="314" y="140" textAnchor="middle" fill="var(--text-primary)" fontSize="12">1</text>
              <text x="335" y="138" fill="var(--text-muted)" fontSize="12">→</text>
              <rect x="348" y="124" width="28" height="22" rx="4" fill="var(--bg-surface)" stroke="var(--border)" />
              <text x="362" y="140" textAnchor="middle" fill="var(--text-primary)" fontSize="12">2</text>

              {/* Adjacency Matrix visual */}
              <text x="580" y="16" className="svg-diagram-label">Adjacency Matrix</text>
              {/* Header row */}
              <text x="520" y="42" fill="var(--text-muted)" fontSize="11" textAnchor="middle"> </text>
              <text x="545" y="42" fill="var(--emerald-light)" fontSize="11" textAnchor="middle">0</text>
              <text x="575" y="42" fill="var(--emerald-light)" fontSize="11" textAnchor="middle">1</text>
              <text x="605" y="42" fill="var(--emerald-light)" fontSize="11" textAnchor="middle">2</text>
              <text x="635" y="42" fill="var(--emerald-light)" fontSize="11" textAnchor="middle">3</text>
              {/* Row 0 */}
              <text x="520" y="62" fill="var(--emerald-light)" fontSize="11" textAnchor="middle">0</text>
              <text x="545" y="62" fill="var(--text-muted)" fontSize="11" textAnchor="middle">0</text>
              <text x="575" y="62" fill="#81c784" fontSize="12" fontWeight="bold" textAnchor="middle">1</text>
              <text x="605" y="62" fill="#81c784" fontSize="12" fontWeight="bold" textAnchor="middle">1</text>
              <text x="635" y="62" fill="var(--text-muted)" fontSize="11" textAnchor="middle">0</text>
              {/* Row 1 */}
              <text x="520" y="82" fill="var(--emerald-light)" fontSize="11" textAnchor="middle">1</text>
              <text x="545" y="82" fill="#81c784" fontSize="12" fontWeight="bold" textAnchor="middle">1</text>
              <text x="575" y="82" fill="var(--text-muted)" fontSize="11" textAnchor="middle">0</text>
              <text x="605" y="82" fill="var(--text-muted)" fontSize="11" textAnchor="middle">0</text>
              <text x="635" y="82" fill="#81c784" fontSize="12" fontWeight="bold" textAnchor="middle">1</text>
              {/* Row 2 */}
              <text x="520" y="102" fill="var(--emerald-light)" fontSize="11" textAnchor="middle">2</text>
              <text x="545" y="102" fill="#81c784" fontSize="12" fontWeight="bold" textAnchor="middle">1</text>
              <text x="575" y="102" fill="var(--text-muted)" fontSize="11" textAnchor="middle">0</text>
              <text x="605" y="102" fill="var(--text-muted)" fontSize="11" textAnchor="middle">0</text>
              <text x="635" y="102" fill="#81c784" fontSize="12" fontWeight="bold" textAnchor="middle">1</text>
              {/* Row 3 */}
              <text x="520" y="122" fill="var(--emerald-light)" fontSize="11" textAnchor="middle">3</text>
              <text x="545" y="122" fill="var(--text-muted)" fontSize="11" textAnchor="middle">0</text>
              <text x="575" y="122" fill="#81c784" fontSize="12" fontWeight="bold" textAnchor="middle">1</text>
              <text x="605" y="122" fill="#81c784" fontSize="12" fontWeight="bold" textAnchor="middle">1</text>
              <text x="635" y="122" fill="var(--text-muted)" fontSize="11" textAnchor="middle">0</text>
              {/* Grid lines */}
              <line x1="530" y1="46" x2="650" y2="46" stroke="var(--border)" strokeWidth="1" />
              <line x1="530" y1="68" x2="650" y2="68" stroke="var(--border)" strokeWidth="0.5" />
              <line x1="530" y1="88" x2="650" y2="88" stroke="var(--border)" strokeWidth="0.5" />
              <line x1="530" y1="108" x2="650" y2="108" stroke="var(--border)" strokeWidth="0.5" />
              <text x="580" y="148" textAnchor="middle" fill="var(--text-muted)" fontSize="10">O(V²) space</text>
              <text x="340" y="155" textAnchor="middle" fill="var(--text-muted)" fontSize="10">O(V+E) space</text>
            </svg>
          </div>

          <div className="two-col">
            <div className="col-card">
              <h4>Adjacency List</h4>
              <p>Each vertex stores a list of its neighbors. Space-efficient for sparse graphs: <strong>O(V + E)</strong>.</p>
              <CodeBlock language="java" code={`// Adjacency List
0 -> [1, 2]
1 -> [0, 3]
2 -> [0, 3]
3 -> [1, 2, 4]
4 -> [3]`} />
            </div>
            <div className="col-card">
              <h4>Adjacency Matrix</h4>
              <p>A 2D boolean matrix where <code>matrix[i][j] = true</code> means there is an edge from i to j. Uses <strong>O(V&sup2;)</strong> space.</p>
              <CodeBlock language="java" code={`// Adjacency Matrix
    0  1  2  3  4
0 [ 0, 1, 1, 0, 0 ]
1 [ 1, 0, 0, 1, 0 ]
2 [ 1, 0, 0, 1, 0 ]
3 [ 0, 1, 1, 0, 1 ]
4 [ 0, 0, 0, 1, 0 ]`} />
            </div>
          </div>
        </div>

        {/* 3. BFS */}
        <div className="card" id="sec-bfs">
          <h3>4. Breadth-First Search (BFS)</h3>
          <p>BFS explores the graph <strong>level by level</strong>, visiting all neighbors of the current vertex before moving deeper. It uses a <strong>queue</strong> (FIFO).</p>

          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <div className="step-content">
                <h4>Initialize</h4>
                <p>Enqueue the starting vertex and mark it as visited.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <div className="step-content">
                <h4>Process</h4>
                <p>Dequeue a vertex, process it, then enqueue all its unvisited neighbors (marking each as visited).</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <div className="step-content">
                <h4>Repeat</h4>
                <p>Continue until the queue is empty. All reachable vertices will have been visited.</p>
              </div>
            </div>
          </div>

          <h4 className="mt-4">Interactive BFS Visualization</h4>
          <BfsViz />
        </div>

        {/* 4. DFS */}
        <div className="card" id="sec-dfs">
          <h3>5. Depth-First Search (DFS)</h3>
          <p>DFS explores as <strong>deep as possible</strong> along each branch before backtracking. It uses a <strong>stack</strong> (LIFO) &mdash; either explicitly or via recursion.</p>

          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <div className="step-content">
                <h4>Initialize</h4>
                <p>Push the starting vertex onto the stack and mark it as visited.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <div className="step-content">
                <h4>Explore</h4>
                <p>Pop a vertex, process it. For each unvisited neighbor, push it onto the stack and mark it as visited.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <div className="step-content">
                <h4>Backtrack</h4>
                <p>When a vertex has no unvisited neighbors, backtrack by popping the next vertex from the stack. Continue until the stack is empty.</p>
              </div>
            </div>
          </div>

          <h4 className="mt-4">Interactive DFS Visualization</h4>
          <DfsViz />
        </div>

        {/* 6. Spanning Trees */}
        <div className="card" id="sec-spanning-trees">
          <h3>6. Spanning Trees</h3>
          <p>A <strong>spanning tree</strong> is a subset of a connected graph that contains <strong>all vertices</strong> but only a subset of the edges — just enough to form a tree (connected + acyclic). Any connected graph with <em>V</em> vertices has a spanning tree with exactly <em>V - 1</em> edges.</p>

          <div className="svg-container">
            <svg viewBox="0 0 700 180">
              {/* ── Original Graph ── */}
              <text x="110" y="16" className="svg-diagram-label">Original Graph</text>
              <line x1="55" y1="50" x2="165" y2="50" className="svg-diagram-edge blue" />
              <line x1="55" y1="50" x2="55" y2="130" className="svg-diagram-edge blue" />
              <line x1="165" y1="50" x2="165" y2="130" className="svg-diagram-edge blue" />
              <line x1="55" y1="130" x2="165" y2="130" className="svg-diagram-edge blue" />
              <line x1="55" y1="50" x2="165" y2="130" className="svg-diagram-edge blue" />
              <circle cx="55" cy="50" r="16" className="svg-diagram-node blue" />
              <text x="55" y="55" className="svg-diagram-node-text">A</text>
              <circle cx="165" cy="50" r="16" className="svg-diagram-node blue" />
              <text x="165" y="55" className="svg-diagram-node-text">B</text>
              <circle cx="55" cy="130" r="16" className="svg-diagram-node blue" />
              <text x="55" y="135" className="svg-diagram-node-text">C</text>
              <circle cx="165" cy="130" r="16" className="svg-diagram-node blue" />
              <text x="165" y="135" className="svg-diagram-node-text">D</text>
              <text x="110" y="170" textAnchor="middle" fill="var(--text-muted)" fontSize="11">5 edges</text>

              <text x="260" y="95" textAnchor="middle" fill="var(--text-muted)" fontSize="22">→</text>

              {/* ── Spanning Tree 1 ── */}
              <text x="390" y="16" className="svg-diagram-label">Spanning Tree 1</text>
              <line x1="335" y1="50" x2="445" y2="50" className="svg-diagram-edge green" />
              <line x1="335" y1="50" x2="335" y2="130" className="svg-diagram-edge green" />
              <line x1="445" y1="50" x2="445" y2="130" className="svg-diagram-edge green" />
              <circle cx="335" cy="50" r="16" className="svg-diagram-node green" />
              <text x="335" y="55" className="svg-diagram-node-text">A</text>
              <circle cx="445" cy="50" r="16" className="svg-diagram-node green" />
              <text x="445" y="55" className="svg-diagram-node-text">B</text>
              <circle cx="335" cy="130" r="16" className="svg-diagram-node green" />
              <text x="335" y="135" className="svg-diagram-node-text">C</text>
              <circle cx="445" cy="130" r="16" className="svg-diagram-node green" />
              <text x="445" y="135" className="svg-diagram-node-text">D</text>
              <text x="390" y="170" textAnchor="middle" fill="var(--text-muted)" fontSize="11">3 edges (n-1)</text>

              {/* ── Spanning Tree 2 ── */}
              <text x="610" y="16" className="svg-diagram-label">Spanning Tree 2</text>
              <line x1="555" y1="50" x2="555" y2="130" className="svg-diagram-edge green" />
              <line x1="555" y1="130" x2="665" y2="130" className="svg-diagram-edge green" />
              <line x1="555" y1="50" x2="665" y2="130" className="svg-diagram-edge green" />
              <circle cx="555" cy="50" r="16" className="svg-diagram-node green" />
              <text x="555" y="55" className="svg-diagram-node-text">A</text>
              <circle cx="665" cy="50" r="16" className="svg-diagram-node green" />
              <text x="665" y="55" className="svg-diagram-node-text">B</text>
              <circle cx="555" cy="130" r="16" className="svg-diagram-node green" />
              <text x="555" y="135" className="svg-diagram-node-text">C</text>
              <circle cx="665" cy="130" r="16" className="svg-diagram-node green" />
              <text x="665" y="135" className="svg-diagram-node-text">D</text>
              <text x="610" y="170" textAnchor="middle" fill="var(--text-muted)" fontSize="11">3 edges (n-1)</text>
            </svg>
          </div>

          <div className="two-col">
            <div className="col-card">
              <h4>BFS Spanning Tree</h4>
              <p>Built during a BFS traversal. The tree edges connect each vertex to the vertex that <em>discovered</em> it. The tree is wide and shallow — reflecting BFS's level-by-level exploration. Distances in the BFS spanning tree equal the <strong>shortest path</strong> distances in the original unweighted graph.</p>
            </div>
            <div className="col-card">
              <h4>DFS Spanning Tree</h4>
              <p>Built during a DFS traversal. The tree is narrow and deep — reflecting DFS's dive-deep-first strategy. Non-tree edges in the original graph become <strong>back edges</strong> (to ancestors) or <strong>cross edges</strong>. Back edges indicate cycles.</p>
            </div>
          </div>

          <h4 className="mt-4">Minimum Spanning Tree (MST)</h4>
          <p>An MST is the spanning tree with the <strong>smallest total edge weight</strong>. If all edges have unique costs, there is only one MST. MSTs do <em>not</em> necessarily contain the shortest path between any two vertices — they minimize <em>total</em> cost, not individual path costs.</p>
          <p><strong>Key insight (Cut Property):</strong> If you divide the vertices into two disjoint subsets A and B, the lowest-cost edge crossing from A to B must be in the MST. This is the foundation of both Prim's and Kruskal's algorithms.</p>
          <p><strong>Applications:</strong> Determining the shortest highway system for a set of cities, calculating the minimum cable needed to connect a network of computers, and clustering data points by removing the longest MST edges.</p>
        </div>

        {/* 7. BFS vs DFS Comparison */}
        <div className="card" id="sec-bfs-vs-dfs">
          <h3>7. BFS vs DFS Comparison</h3>
          <p>Given the same graph and starting vertex, BFS and DFS visit nodes in completely different orders:</p>

          <div className="svg-container">
            <svg viewBox="0 0 700 220">
              {/* ── BFS Order (level by level) ── */}
              <text x="175" y="18" className="svg-diagram-label">BFS: Level by Level</text>
              {/* Edges */}
              <line x1="175" y1="55" x2="105" y2="110" className="svg-diagram-edge blue" />
              <line x1="175" y1="55" x2="245" y2="110" className="svg-diagram-edge blue" />
              <line x1="105" y1="110" x2="65" y2="170" className="svg-diagram-edge blue" />
              <line x1="105" y1="110" x2="145" y2="170" className="svg-diagram-edge blue" />
              <line x1="245" y1="110" x2="245" y2="170" className="svg-diagram-edge blue" />
              {/* Nodes with BFS visit numbers */}
              <circle cx="175" cy="55" r="18" fill="#448aff" stroke="#1e293b" strokeWidth="2" />
              <text x="175" y="61" className="svg-diagram-node-text">1</text>
              <circle cx="105" cy="110" r="18" fill="#64b5f6" stroke="#1e293b" strokeWidth="2" />
              <text x="105" y="116" className="svg-diagram-node-text">2</text>
              <circle cx="245" cy="110" r="18" fill="#64b5f6" stroke="#1e293b" strokeWidth="2" />
              <text x="245" y="116" className="svg-diagram-node-text">3</text>
              <circle cx="65" cy="170" r="18" fill="#90caf9" stroke="#1e293b" strokeWidth="2" />
              <text x="65" y="176" className="svg-diagram-node-text">4</text>
              <circle cx="145" cy="170" r="18" fill="#90caf9" stroke="#1e293b" strokeWidth="2" />
              <text x="145" y="176" className="svg-diagram-node-text">5</text>
              <circle cx="245" cy="170" r="18" fill="#90caf9" stroke="#1e293b" strokeWidth="2" />
              <text x="245" y="176" className="svg-diagram-node-text">6</text>
              <text x="175" y="210" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Order: 1 → 2 → 3 → 4 → 5 → 6</text>

              {/* ── DFS Order (deep first) ── */}
              <text x="525" y="18" className="svg-diagram-label">DFS: Dive Deep First</text>
              <line x1="525" y1="55" x2="455" y2="110" className="svg-diagram-edge orange" />
              <line x1="525" y1="55" x2="595" y2="110" className="svg-diagram-edge orange" />
              <line x1="455" y1="110" x2="415" y2="170" className="svg-diagram-edge orange" />
              <line x1="455" y1="110" x2="495" y2="170" className="svg-diagram-edge orange" />
              <line x1="595" y1="110" x2="595" y2="170" className="svg-diagram-edge orange" />
              {/* Nodes with DFS visit numbers */}
              <circle cx="525" cy="55" r="18" fill="#ff7043" stroke="#1e293b" strokeWidth="2" />
              <text x="525" y="61" className="svg-diagram-node-text">1</text>
              <circle cx="455" cy="110" r="18" fill="#ff8a65" stroke="#1e293b" strokeWidth="2" />
              <text x="455" y="116" className="svg-diagram-node-text">2</text>
              <circle cx="595" cy="110" r="18" fill="#ffccbc" stroke="#1e293b" strokeWidth="2" />
              <text x="595" y="116" className="svg-diagram-node-text">5</text>
              <circle cx="415" cy="170" r="18" fill="#ffab91" stroke="#1e293b" strokeWidth="2" />
              <text x="415" y="176" className="svg-diagram-node-text">3</text>
              <circle cx="495" cy="170" r="18" fill="#ffccbc" stroke="#1e293b" strokeWidth="2" />
              <text x="495" y="176" className="svg-diagram-node-text">4</text>
              <circle cx="595" cy="170" r="18" fill="#ffccbc" stroke="#1e293b" strokeWidth="2" />
              <text x="595" y="176" className="svg-diagram-node-text">6</text>
              <text x="525" y="210" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Order: 1 → 2 → 3 → 4 → 5 → 6</text>
            </svg>
          </div>

          <div className="complexity-table">
            <table className="table table-dark table-striped table-bordered">
              <thead>
                <tr><th>Property</th><th>BFS</th><th>DFS</th></tr>
              </thead>
              <tbody>
                <tr><td>Data Structure</td><td>Queue (FIFO)</td><td>Stack (LIFO)</td></tr>
                <tr><td>Exploration</td><td>Level by level</td><td>As deep as possible</td></tr>
                <tr><td>Shortest Path</td><td>Yes (unweighted)</td><td>No guarantee</td></tr>
                <tr><td>Time Complexity</td><td>O(V + E)</td><td>O(V + E)</td></tr>
                <tr><td>Space Complexity</td><td>O(V)</td><td>O(V)</td></tr>
                <tr><td>Best For</td><td>Shortest path, level-order</td><td>Cycle detection, topological sort</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════
            IMPLEMENTATION DEEP DIVES WITH INTERACTIVE CODE
            ══════════════════════════════════════════════════════════════ */}

        {/* 6. Building a Graph from Scratch */}
        <div className="card" id="sec-build-graph">
          <h3>8. Building a Graph — Implementation Walkthrough</h3>
          <p>Let's build a graph class step by step. We'll use an <strong>adjacency list</strong> — the most common representation because it's space-efficient for sparse graphs (most real-world graphs are sparse).</p>

          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <div className="step-content">
                <h4>Data Structure Choice</h4>
                <p>We store the graph as a <code>Map</code> where each key is a vertex and its value is an array of neighbors. This gives us O(1) access to any vertex's neighbor list. Unlike an adjacency matrix (which uses O(V²) space), this uses only O(V + E) space.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <div className="step-content">
                <h4>Adding Vertices and Edges</h4>
                <p><code>addVertex(v)</code> creates an empty neighbor list. <code>addEdge(u, v)</code> adds <code>v</code> to <code>u</code>'s list and <code>u</code> to <code>v</code>'s list (for undirected). Both are O(1) operations.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <div className="step-content">
                <h4>Querying the Graph</h4>
                <p><code>getNeighbors(v)</code> returns the neighbor list in O(1). <code>hasEdge(u, v)</code> checks if <code>v</code> is in <code>u</code>'s neighbor list — O(degree) in the worst case.</p>
              </div>
            </div>
          </div>

          <LiveCodeEditor
            title="Interactive: Build and Query a Graph"
            description="This code builds the same graph used in our visualizations above. Try modifying it — add new vertices, remove edges, or print different neighbor lists."
            code={`// ═══ Graph Class — Adjacency List Implementation ═══

class Graph {
  constructor() {
    this.adjList = new Map();  // vertex -> [neighbors]
  }

  addVertex(v) {
    if (!this.adjList.has(v)) {
      this.adjList.set(v, []);
    }
  }

  addEdge(u, v) {
    // For undirected graph: add in both directions
    this.addVertex(u);
    this.addVertex(v);
    this.adjList.get(u).push(v);
    this.adjList.get(v).push(u);
  }

  getNeighbors(v) {
    return this.adjList.get(v) || [];
  }

  hasEdge(u, v) {
    return this.adjList.has(u) && this.adjList.get(u).includes(v);
  }

  get vertexCount() {
    return this.adjList.size;
  }

  get edgeCount() {
    let total = 0;
    for (const neighbors of this.adjList.values()) {
      total += neighbors.length;
    }
    return total / 2;  // each edge counted twice (undirected)
  }

  print() {
    for (const [vertex, neighbors] of this.adjList) {
      console.log(vertex + " -> [" + neighbors.join(", ") + "]");
    }
  }
}

// ═══ Build the demo graph ═══
//     0
//    / \\
//   1   2
//   |   |
//   3---4
//    \\ /
//     5

const g = new Graph();
g.addEdge(0, 1);
g.addEdge(0, 2);
g.addEdge(1, 3);
g.addEdge(2, 4);
g.addEdge(3, 4);
g.addEdge(3, 5);
g.addEdge(4, 5);

console.log("=== Graph Structure ===");
g.print();
console.log("\\nVertices: " + g.vertexCount);
console.log("Edges: " + g.edgeCount);
console.log("\\nNeighbors of 3: [" + g.getNeighbors(3) + "]");
console.log("Has edge 0-1? " + g.hasEdge(0, 1));
console.log("Has edge 0-5? " + g.hasEdge(0, 5));`}
          />
        </div>

        {/* 7. BFS Implementation Deep Dive */}
        <div className="card" id="sec-bfs-impl">
          <h3>9. BFS Implementation — Line by Line</h3>
          <p>BFS uses a <strong>queue</strong> to ensure we visit vertices in order of their distance from the source. The key insight: when we dequeue a vertex, we've found the shortest path to it (in unweighted graphs).</p>

          <div className="steps">
            <div className="step">
              <div className="step-num">Q</div>
              <div className="step-content">
                <h4>Why a Queue?</h4>
                <p>A queue processes vertices in <strong>First-In, First-Out</strong> order. Since we enqueue all neighbors of vertex A before processing any of them, we guarantee that all vertices at distance 1 are processed before any vertex at distance 2. This "wavefront" expansion is what makes BFS find shortest paths.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">V</div>
              <div className="step-content">
                <h4>Why Track Visited?</h4>
                <p>Without the <code>visited</code> set, BFS would loop forever in cyclic graphs. Consider vertices A↔B — without marking, we'd enqueue A, then B, then A again, then B again, infinitely. The visited set ensures each vertex is processed exactly once, giving us O(V + E) time.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">!</div>
              <div className="step-content">
                <h4>Critical Detail: Mark on Enqueue, Not Dequeue</h4>
                <p>We mark a vertex as visited <em>when we add it to the queue</em>, not when we remove it. If we waited until dequeue, the same vertex could be enqueued multiple times by different neighbors, wasting time and potentially producing incorrect shortest-path distances.</p>
              </div>
            </div>
          </div>

          <LiveCodeEditor
            title="Interactive: BFS with Detailed Tracing"
            description="Run this to see BFS execute step by step, showing the queue state, which vertex is being processed, and the discovery order. Try changing the start vertex."
            code={`class Graph {
  constructor() { this.adjList = new Map(); }
  addVertex(v) { if (!this.adjList.has(v)) this.adjList.set(v, []); }
  addEdge(u, v) { this.addVertex(u); this.addVertex(v); this.adjList.get(u).push(v); this.adjList.get(v).push(u); }
  getNeighbors(v) { return this.adjList.get(v) || []; }
}

// ═══ BFS with step-by-step tracing ═══
function bfs(graph, start) {
  const visited = new Set();
  const queue = [start];
  const order = [];
  const distances = {};  // track shortest distance from start

  visited.add(start);    // ← mark BEFORE enqueue, not after dequeue
  distances[start] = 0;

  console.log("Starting BFS from vertex " + start);
  console.log("─".repeat(50));

  let step = 0;
  while (queue.length > 0) {
    step++;
    const current = queue.shift();   // dequeue front (FIFO)
    order.push(current);

    console.log("Step " + step + ": Dequeue vertex " + current + " (distance " + distances[current] + ")");
    console.log("  Queue before processing: [" + queue.join(", ") + "]");

    // Explore all unvisited neighbors
    const neighbors = graph.getNeighbors(current);
    const newlyQueued = [];

    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);             // mark visited immediately
        distances[neighbor] = distances[current] + 1;
        queue.push(neighbor);              // enqueue
        newlyQueued.push(neighbor);
      }
    }

    if (newlyQueued.length > 0) {
      console.log("  Enqueued neighbors: [" + newlyQueued.join(", ") + "]");
    } else {
      console.log("  No new neighbors to enqueue");
    }
    console.log("  Queue after: [" + queue.join(", ") + "]");
    console.log("");
  }

  console.log("═".repeat(50));
  console.log("BFS order: [" + order.join(" → ") + "]");
  console.log("\\nShortest distances from vertex " + start + ":");
  for (const [v, d] of Object.entries(distances)) {
    console.log("  " + start + " → " + v + " = " + d + " hop(s)");
  }
  return order;
}

// Build graph
const g = new Graph();
g.addEdge(0, 1); g.addEdge(0, 2); g.addEdge(1, 3);
g.addEdge(2, 4); g.addEdge(3, 4); g.addEdge(3, 5); g.addEdge(4, 5);

bfs(g, 0);  // Try changing to bfs(g, 3) or bfs(g, 5)`}
          />
        </div>

        {/* 8. DFS Implementation Deep Dive */}
        <div className="card" id="sec-dfs-impl">
          <h3>10. DFS Implementation — Iterative & Recursive</h3>
          <p>DFS uses a <strong>stack</strong> to dive deep before backtracking. We show both the iterative version (explicit stack) and the recursive version (implicit call stack) — they produce the same result.</p>

          <div className="two-col">
            <div className="col-card">
              <h4>Iterative DFS</h4>
              <p>Uses an explicit <code>stack</code> array. We push neighbors in <strong>reverse order</strong> so the first neighbor is on top and gets processed first — matching the recursive version's order.</p>
              <p><strong>Advantage:</strong> Won't overflow the call stack on very deep graphs (millions of vertices).</p>
            </div>
            <div className="col-card">
              <h4>Recursive DFS</h4>
              <p>Uses the <strong>call stack</strong> itself as the data structure. Each recursive call "pushes" a frame, and returning "pops" it. More concise but limited by stack depth (~10K frames in most JS engines).</p>
              <p><strong>Advantage:</strong> Cleaner code, natural for problems like cycle detection and topological sort.</p>
            </div>
          </div>

          <LiveCodeEditor
            title="Interactive: DFS — Both Versions Compared"
            description="This runs both iterative and recursive DFS and shows the traversal order side by side. Notice they visit vertices in the same order."
            code={`class Graph {
  constructor() { this.adjList = new Map(); }
  addVertex(v) { if (!this.adjList.has(v)) this.adjList.set(v, []); }
  addEdge(u, v) { this.addVertex(u); this.addVertex(v); this.adjList.get(u).push(v); this.adjList.get(v).push(u); }
  getNeighbors(v) { return this.adjList.get(v) || []; }
}

// ═══ ITERATIVE DFS (explicit stack) ═══
function dfsIterative(graph, start) {
  const visited = new Set();
  const stack = [start];       // stack: last in, first out
  const order = [];

  console.log("═══ ITERATIVE DFS from vertex " + start + " ═══");
  let step = 0;

  while (stack.length > 0) {
    const current = stack.pop();     // pop top of stack (LIFO)

    if (visited.has(current)) continue;   // skip if already visited
    visited.add(current);
    order.push(current);
    step++;

    console.log("Step " + step + ": Pop & visit " + current + "  Stack: [" + stack.join(", ") + "]");

    // Push neighbors in REVERSE order so first neighbor is on top
    const neighbors = graph.getNeighbors(current);
    for (let i = neighbors.length - 1; i >= 0; i--) {
      if (!visited.has(neighbors[i])) {
        stack.push(neighbors[i]);
      }
    }
  }
  console.log("Order: [" + order.join(" → ") + "]\\n");
  return order;
}

// ═══ RECURSIVE DFS (call stack) ═══
function dfsRecursive(graph, start) {
  const visited = new Set();
  const order = [];
  let step = 0;

  console.log("═══ RECURSIVE DFS from vertex " + start + " ═══");

  function dfsHelper(vertex, depth) {
    visited.add(vertex);
    order.push(vertex);
    step++;
    const indent = "  ".repeat(depth);
    console.log(indent + "Step " + step + ": Visit " + vertex + " (depth " + depth + ")");

    for (const neighbor of graph.getNeighbors(vertex)) {
      if (!visited.has(neighbor)) {
        console.log(indent + "  → Recurse into " + neighbor);
        dfsHelper(neighbor, depth + 1);
        console.log(indent + "  ← Backtrack from " + neighbor);
      }
    }
  }

  dfsHelper(start, 0);
  console.log("Order: [" + order.join(" → ") + "]\\n");
  return order;
}

// Build graph and run both
const g = new Graph();
g.addEdge(0, 1); g.addEdge(0, 2); g.addEdge(1, 3);
g.addEdge(2, 4); g.addEdge(3, 4); g.addEdge(3, 5); g.addEdge(4, 5);

const iterResult = dfsIterative(g, 0);
const recurResult = dfsRecursive(g, 0);

console.log("═══ COMPARISON ═══");
console.log("Iterative: [" + iterResult.join(", ") + "]");
console.log("Recursive: [" + recurResult.join(", ") + "]");
console.log("Same order? " + (iterResult.join(",") === recurResult.join(","))  );`}
          />
        </div>

        {/* 9. Dijkstra's Algorithm Implementation */}
        <div className="card" id="sec-dijkstra">
          <h3>11. Dijkstra's Algorithm — Shortest Path in Weighted Graphs</h3>
          <p>Dijkstra's algorithm extends BFS to <strong>weighted graphs</strong>. Instead of a regular queue, it uses a <strong>priority queue</strong> (min-heap) that always processes the vertex with the smallest known distance. This guarantees that when we process a vertex, we've found the shortest path to it.</p>

          <div className="svg-container">
            <svg viewBox="0 0 700 170">
              <text x="350" y="16" className="svg-diagram-label">Dijkstra: Relaxation in Action</text>
              <defs>
                <marker id="arrowDj" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="var(--text-muted)" />
                </marker>
              </defs>

              {/* Step 1: Before relaxation */}
              <text x="120" y="40" textAnchor="middle" fill="var(--text-muted)" fontSize="12" fontWeight="600">Before</text>
              <line x1="72" y1="80" x2="140" y2="60" stroke="var(--text-muted)" strokeWidth="2" />
              <text x="100" y="60" textAnchor="middle" className="svg-diagram-weight">5</text>
              <line x1="72" y1="80" x2="72" y2="140" stroke="var(--text-muted)" strokeWidth="2" />
              <text x="58" y="115" textAnchor="middle" className="svg-diagram-weight">7</text>
              <line x1="155" y1="60" x2="90" y2="140" stroke="var(--text-muted)" strokeWidth="2" />
              <text x="135" y="110" textAnchor="middle" className="svg-diagram-weight">14</text>
              <circle cx="55" cy="80" r="18" fill="#81c784" stroke="#1e293b" strokeWidth="2" />
              <text x="55" y="86" className="svg-diagram-node-text">A</text>
              <text x="55" y="65" textAnchor="middle" fill="#81c784" fontSize="11" fontWeight="bold">0</text>
              <circle cx="160" cy="55" r="18" fill="#64b5f6" stroke="#1e293b" strokeWidth="2" />
              <text x="160" y="61" className="svg-diagram-node-text">B</text>
              <text x="180" y="48" fill="#64b5f6" fontSize="11" fontWeight="bold">∞</text>
              <circle cx="75" cy="148" r="18" fill="#64b5f6" stroke="#1e293b" strokeWidth="2" />
              <text x="75" y="154" className="svg-diagram-node-text">C</text>
              <text x="95" y="158" fill="#64b5f6" fontSize="11" fontWeight="bold">∞</text>

              <text x="240" y="100" fill="var(--text-muted)" fontSize="22">→</text>

              {/* Step 2: After processing A */}
              <text x="380" y="40" textAnchor="middle" fill="var(--text-muted)" fontSize="12" fontWeight="600">Process A (cost 0)</text>
              <line x1="332" y1="80" x2="400" y2="60" stroke="#81c784" strokeWidth="2.5" />
              <text x="360" y="60" textAnchor="middle" className="svg-diagram-weight">5</text>
              <line x1="332" y1="80" x2="332" y2="140" stroke="#81c784" strokeWidth="2.5" />
              <text x="318" y="115" textAnchor="middle" className="svg-diagram-weight">7</text>
              <line x1="415" y1="60" x2="350" y2="140" stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="4" />
              <text x="395" y="110" textAnchor="middle" fill="var(--text-muted)" fontSize="10">14</text>
              <circle cx="315" cy="80" r="18" fill="#81c784" stroke="#1e293b" strokeWidth="3" />
              <text x="315" y="86" className="svg-diagram-node-text">A</text>
              <text x="315" y="65" textAnchor="middle" fill="#81c784" fontSize="11" fontWeight="bold">0 ✓</text>
              <circle cx="420" cy="55" r="18" fill="#ffd54f" stroke="#1e293b" strokeWidth="2" />
              <text x="420" y="61" className="svg-diagram-node-text">B</text>
              <text x="440" y="48" fill="#ffd54f" fontSize="11" fontWeight="bold">5</text>
              <circle cx="335" cy="148" r="18" fill="#ffd54f" stroke="#1e293b" strokeWidth="2" />
              <text x="335" y="154" className="svg-diagram-node-text">C</text>
              <text x="355" y="158" fill="#ffd54f" fontSize="11" fontWeight="bold">7</text>

              <text x="500" y="100" fill="var(--text-muted)" fontSize="22">→</text>

              {/* Step 3: After processing B */}
              <text x="610" y="40" textAnchor="middle" fill="var(--text-muted)" fontSize="12" fontWeight="600">Process B (cost 5)</text>
              <line x1="560" y1="80" x2="625" y2="60" stroke="var(--text-muted)" strokeWidth="1.5" />
              <line x1="560" y1="80" x2="560" y2="140" stroke="var(--text-muted)" strokeWidth="1.5" />
              <line x1="640" y1="68" x2="578" y2="140" stroke="#81c784" strokeWidth="2.5" />
              <text x="622" y="110" textAnchor="middle" fill="#81c784" fontSize="10">5+7=12</text>
              <circle cx="545" cy="80" r="18" fill="#81c784" stroke="#1e293b" strokeWidth="2" />
              <text x="545" y="86" className="svg-diagram-node-text">A</text>
              <text x="545" y="65" textAnchor="middle" fill="#81c784" fontSize="11" fontWeight="bold">0 ✓</text>
              <circle cx="645" cy="55" r="18" fill="#81c784" stroke="#1e293b" strokeWidth="3" />
              <text x="645" y="61" className="svg-diagram-node-text">B</text>
              <text x="665" y="48" fill="#81c784" fontSize="11" fontWeight="bold">5 ✓</text>
              <circle cx="565" cy="148" r="18" fill="#ffd54f" stroke="#1e293b" strokeWidth="2" />
              <text x="565" y="154" className="svg-diagram-node-text">C</text>
              <text x="585" y="158" fill="#ffd54f" fontSize="11" fontWeight="bold">7</text>
              <text x="610" y="165" textAnchor="middle" fill="var(--text-muted)" fontSize="9">12 {'>'} 7, no update</text>
            </svg>
          </div>

          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <div className="step-content">
                <h4>Initialize Distances</h4>
                <p>Set the source distance to 0 and all others to Infinity. Add the source to the priority queue with priority 0.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <div className="step-content">
                <h4>Process Minimum-Distance Vertex</h4>
                <p>Extract the vertex with the <strong>smallest distance</strong> from the priority queue. For each neighbor, compute the distance through the current vertex: <code>newDist = dist[current] + edgeWeight</code>.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <div className="step-content">
                <h4>Relaxation</h4>
                <p>If <code>newDist &lt; dist[neighbor]</code>, we found a shorter path — update the distance and add the neighbor to the queue. This "relaxation" step is what makes Dijkstra work.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">!</div>
              <div className="step-content">
                <h4>Why No Negative Weights?</h4>
                <p>Dijkstra assumes that once a vertex is processed, its distance is final. Negative edges could create a shorter path <em>after</em> processing, violating this assumption. Use Bellman-Ford for negative weights.</p>
              </div>
            </div>
          </div>

          <LiveCodeEditor
            title="Interactive: Dijkstra's Algorithm with Path Reconstruction"
            description="Finds shortest paths in a weighted graph. The output shows distances AND the actual path to each vertex. Try modifying edge weights."
            code={`// ═══ Weighted Graph with Dijkstra's Algorithm ═══

class WeightedGraph {
  constructor() { this.adjList = new Map(); }
  addVertex(v) { if (!this.adjList.has(v)) this.adjList.set(v, []); }
  addEdge(u, v, weight) {
    this.addVertex(u); this.addVertex(v);
    this.adjList.get(u).push({ node: v, weight });
    this.adjList.get(v).push({ node: u, weight });  // undirected
  }
  getNeighbors(v) { return this.adjList.get(v) || []; }
  getVertices() { return [...this.adjList.keys()]; }
}

// Simple priority queue (array-based — production would use a heap)
class MinPQ {
  constructor() { this.items = []; }
  enqueue(vertex, priority) { this.items.push({ vertex, priority }); this.items.sort((a, b) => a.priority - b.priority); }
  dequeue() { return this.items.shift(); }
  get isEmpty() { return this.items.length === 0; }
}

function dijkstra(graph, source) {
  const dist = {};      // shortest distance from source to each vertex
  const prev = {};      // previous vertex on shortest path (for reconstruction)
  const pq = new MinPQ();

  // Step 1: Initialize all distances to Infinity
  for (const v of graph.getVertices()) {
    dist[v] = Infinity;
    prev[v] = null;
  }
  dist[source] = 0;
  pq.enqueue(source, 0);

  console.log("═══ Dijkstra from vertex " + source + " ═══\\n");

  while (!pq.isEmpty) {
    const { vertex: current, priority: currentDist } = pq.dequeue();

    // Skip if we already found a shorter path
    if (currentDist > dist[current]) continue;

    console.log("Process vertex " + current + " (distance: " + dist[current] + ")");

    // Step 2-3: Check each neighbor and relax edges
    for (const { node: neighbor, weight } of graph.getNeighbors(current)) {
      const newDist = dist[current] + weight;

      if (newDist < dist[neighbor]) {
        // Found a shorter path! Update distance and path
        console.log("  " + current + " → " + neighbor + ": " + dist[neighbor] + " → " + newDist + " (improved!)");
        dist[neighbor] = newDist;
        prev[neighbor] = current;
        pq.enqueue(neighbor, newDist);
      }
    }
  }

  // Reconstruct paths
  console.log("\\n═══ Shortest Paths from " + source + " ═══");
  for (const v of graph.getVertices()) {
    const path = [];
    let curr = v;
    while (curr !== null) { path.unshift(curr); curr = prev[curr]; }
    console.log("  → " + v + ": distance = " + dist[v] + ", path = [" + path.join(" → ") + "]");
  }
  return { dist, prev };
}

// ═══ Build a weighted graph ═══
//     A --4-- B
//     |      /|\\
//     2    1  |  3
//     |  /   6|   \\
//     C --5-- D --2-- E

const g = new WeightedGraph();
g.addEdge("A", "B", 4);
g.addEdge("A", "C", 2);
g.addEdge("B", "C", 1);
g.addEdge("B", "D", 6);
g.addEdge("B", "E", 3);
g.addEdge("C", "D", 5);
g.addEdge("D", "E", 2);

dijkstra(g, "A");`}
          />
        </div>

        {/* 12. Why Dijkstra Works — Finalization Proof */}
        <div className="card" id="sec-dijkstra-proof">
          <h3>12. Why Dijkstra Works — The Finalization Argument</h3>
          <p>A common question: why can we safely "finalize" the unfinalized vertex with the smallest cost estimate? The answer is an elegant proof by contradiction from the Harvard CS E-22 course:</p>

          <div className="svg-container">
            <svg viewBox="0 0 700 180">
              {/* Finalized cluster */}
              <rect x="30" y="20" width="240" height="140" rx="16" fill="rgba(129,199,132,0.1)" stroke="#81c784" strokeWidth="2" strokeDasharray="6,3" />
              <text x="150" y="48" textAnchor="middle" fill="#81c784" fontSize="13" fontWeight="600">Finalized (Set A)</text>
              <circle cx="80" cy="90" r="16" fill="#81c784" stroke="#1e293b" strokeWidth="2" />
              <text x="80" y="95" className="svg-diagram-node-text">S</text>
              <circle cx="150" cy="75" r="16" fill="#81c784" stroke="#1e293b" strokeWidth="2" />
              <circle cx="140" cy="130" r="16" fill="#81c784" stroke="#1e293b" strokeWidth="2" />
              <circle cx="210" cy="100" r="16" fill="#81c784" stroke="#1e293b" strokeWidth="2" />
              <line x1="96" y1="86" x2="134" y2="78" stroke="#81c784" strokeWidth="2" />
              <line x1="94" y1="98" x2="126" y2="122" stroke="#81c784" strokeWidth="2" />
              <line x1="160" y1="88" x2="196" y2="96" stroke="#81c784" strokeWidth="2" />

              {/* Arrow to w */}
              <line x1="226" y1="100" x2="330" y2="100" stroke="#ffd54f" strokeWidth="2.5" />
              <polygon points="328,93 342,100 328,107" fill="#ffd54f" />
              <text x="280" y="88" textAnchor="middle" fill="#ffd54f" fontSize="11" fontWeight="bold">cheapest</text>

              {/* w - the vertex being finalized */}
              <circle cx="360" cy="100" r="22" fill="#ffd54f" stroke="#1e293b" strokeWidth="3" />
              <text x="360" y="106" textAnchor="middle" fill="#1e293b" fontSize="14" fontWeight="bold">w</text>
              <text x="360" y="140" textAnchor="middle" fill="#ffd54f" fontSize="11">min cost</text>

              {/* Other unfinalized */}
              <rect x="430" y="20" width="240" height="140" rx="16" fill="rgba(255,112,67,0.08)" stroke="#ff7043" strokeWidth="2" strokeDasharray="6,3" />
              <text x="550" y="48" textAnchor="middle" fill="#ff7043" fontSize="13" fontWeight="600">Unfinalized (Set B)</text>
              <circle cx="480" cy="80" r="16" fill="#ff7043" stroke="#1e293b" strokeWidth="2" opacity="0.6" />
              <circle cx="550" cy="110" r="16" fill="#ff7043" stroke="#1e293b" strokeWidth="2" opacity="0.6" />
              <circle cx="620" cy="80" r="16" fill="#ff7043" stroke="#1e293b" strokeWidth="2" opacity="0.6" />
              <circle cx="600" cy="140" r="16" fill="#ff7043" stroke="#1e293b" strokeWidth="2" opacity="0.6" />
              <text x="550" y="170" textAnchor="middle" fill="var(--text-muted)" fontSize="11">all cost ≥ w.cost</text>
            </svg>
          </div>

          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <div className="step-content">
                <h4>Setup</h4>
                <p>Let <code>w</code> be the unfinalized vertex with the smallest cost estimate. We know <code>w</code>'s current estimate is for the shortest path that passes through <strong>only finalized vertices</strong>.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <div className="step-content">
                <h4>Could there be a shorter path?</h4>
                <p>Any shorter path to <code>w</code> would have to pass through one of the <strong>other unfinalized vertices</strong>. But those vertices all have cost estimates <strong>greater than or equal to</strong> <code>w</code>'s estimate (because we chose <code>w</code> as the minimum).</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <div className="step-content">
                <h4>The key insight</h4>
                <p>Since all edge weights are <strong>non-negative</strong>, going through a more distant vertex and then continuing cannot produce a shorter path. The other vertices' cost estimates may decrease later, but they can never drop <em>below</em> <code>w</code>'s current estimate.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">!</div>
              <div className="step-content">
                <h4>Why negative weights break this</h4>
                <p>If edges could have negative weights, passing through a "more distant" vertex <em>could</em> actually reduce the total cost — violating the assumption in step 3. This is precisely why Dijkstra's algorithm requires non-negative weights, and why Bellman-Ford (which doesn't finalize vertices) is needed for graphs with negative edges.</p>
              </div>
            </div>
          </div>

          <h4 className="mt-4">MST Does Not Give Shortest Paths</h4>
          <p>A Minimum Spanning Tree minimizes <em>total edge cost across the entire tree</em>, but individual paths in the MST are <strong>not necessarily the shortest paths</strong> between those vertices in the original graph. The shortest path may use an edge that was excluded from the MST because it wasn't needed for minimum total connectivity.</p>
        </div>

        {/* 13. Prim's MST Algorithm */}
        <div className="card" id="sec-prim-mst">
          <h3>13. Prim's MST Algorithm — Building a Minimum Spanning Tree</h3>
          <p>Prim's algorithm builds an MST by growing a tree one vertex at a time. It starts with any vertex and repeatedly adds the <strong>cheapest edge</strong> that connects a vertex inside the tree to a vertex outside it.</p>

          <div className="steps">
            <div className="step">
              <div className="step-num">A</div>
              <div className="step-content">
                <h4>Initialize Sets</h4>
                <p>Set <strong>A</strong> = any one starting vertex. Set <strong>B</strong> = all other vertices. The MST starts empty.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">B</div>
              <div className="step-content">
                <h4>Find Cheapest Crossing Edge</h4>
                <p>Among all edges that connect a vertex in A to a vertex in B, select the one with the <strong>lowest cost</strong>. (The Cut Property guarantees this edge must be in the MST.)</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">C</div>
              <div className="step-content">
                <h4>Grow the Tree</h4>
                <p>Add the selected edge to the MST. Move the newly connected vertex from B to A. Repeat until B is empty.</p>
              </div>
            </div>
          </div>

          <LiveCodeEditor
            title="Interactive: Prim's MST Algorithm"
            description="Watch Prim's algorithm build an MST step by step on the highway graph from the Harvard CS E-22 lecture. Try changing edge weights or the starting vertex."
            code={`// ═══ Prim's MST Algorithm ═══
// Based on the highway graph from Harvard CS E-22

class WeightedGraph {
  constructor() { this.adjList = new Map(); }
  addVertex(v) { if (!this.adjList.has(v)) this.adjList.set(v, []); }
  addEdge(u, v, w) {
    this.addVertex(u); this.addVertex(v);
    this.adjList.get(u).push({ node: v, weight: w });
    this.adjList.get(v).push({ node: u, weight: w });
  }
  getNeighbors(v) { return this.adjList.get(v) || []; }
  getVertices() { return [...this.adjList.keys()]; }
}

function primMST(graph, start) {
  const inMST = new Set();       // Set A (in the tree)
  const mstEdges = [];
  let totalCost = 0;

  inMST.add(start);
  console.log("Start with: {" + start + "}");
  console.log("─".repeat(55));

  while (inMST.size < graph.getVertices().length) {
    let bestEdge = null;
    let bestCost = Infinity;

    // Find cheapest edge crossing from A to B
    for (const u of inMST) {
      for (const { node: v, weight } of graph.getNeighbors(u)) {
        if (!inMST.has(v) && weight < bestCost) {
          bestEdge = { from: u, to: v, weight };
          bestCost = weight;
        }
      }
    }

    if (!bestEdge) break;

    inMST.add(bestEdge.to);
    mstEdges.push(bestEdge);
    totalCost += bestEdge.weight;

    console.log("Add edge (" + bestEdge.from + " → " + bestEdge.to +
      ") cost=" + bestEdge.weight +
      "  |  Set A: {" + [...inMST].join(", ") + "}");
  }

  console.log("\\n═══ Minimum Spanning Tree ═══");
  mstEdges.forEach(e => console.log("  " + e.from + " ── " + e.to + "  (cost: " + e.weight + ")"));
  console.log("\\nTotal MST cost: " + totalCost);
  return { edges: mstEdges, totalCost };
}

// ═══ Highway graph from Harvard CS E-22 ═══
//   Portland ──39── Portsmouth
//     |  84           83  54
//   Concord        Worcester ──44── Boston
//     74  63       134    42     49
//       Albany            Providence ──185── New York

const g = new WeightedGraph();
g.addEdge("Portland", "Portsmouth", 39);
g.addEdge("Portland", "Concord", 84);
g.addEdge("Concord", "Worcester", 63);
g.addEdge("Concord", "Albany", 74);
g.addEdge("Portsmouth", "Boston", 54);
g.addEdge("Portsmouth", "Worcester", 83);
g.addEdge("Worcester", "Boston", 44);
g.addEdge("Worcester", "Albany", 134);
g.addEdge("Worcester", "Providence", 42);
g.addEdge("Boston", "Providence", 49);
g.addEdge("Providence", "New York", 185);

primMST(g, "Concord");
// Try: primMST(g, "Boston") or primMST(g, "Portland")`}
          />

          <p className="mt-3"><strong>Time complexity:</strong> O(EV) with a simple scan, or <strong>O(E log V)</strong> with a priority queue. The priority queue version stores unvisited vertices with priority = cost of the cheapest edge connecting them to the MST.</p>
        </div>

        {/* 14. Topological Sort Implementation */}
        <div className="card" id="sec-topo-sort">
          <h3>14. Topological Sort — Ordering Dependencies</h3>
          <p>Topological sort produces a linear ordering of vertices in a <strong>Directed Acyclic Graph (DAG)</strong> such that for every edge u→v, u comes before v. It's the algorithm behind build systems, package managers, and course schedulers.</p>

          <div className="two-col">
            <div className="col-card">
              <h4>Kahn's Algorithm (BFS-based)</h4>
              <p>Track <strong>in-degrees</strong> (how many edges point into each vertex). Start with all vertices that have in-degree 0 (no dependencies). Process them, decrement neighbors' in-degrees, and add newly zero-degree vertices to the queue.</p>
              <p><strong>Bonus:</strong> If the queue empties before all vertices are processed, the graph has a cycle — topological sort is impossible.</p>
            </div>
            <div className="col-card">
              <h4>DFS-based</h4>
              <p>Run DFS from every unvisited vertex. When a vertex finishes (all descendants processed), push it onto a stack. The stack's order (top to bottom) is a valid topological sort.</p>
              <p><strong>Intuition:</strong> A vertex is added to the result only after all vertices it depends on have already been added.</p>
            </div>
          </div>

          <LiveCodeEditor
            title="Interactive: Topological Sort — Course Scheduler"
            description="This models course prerequisites as a directed graph and finds a valid order to take all courses. Try adding new courses or prerequisites."
            code={`// ═══ Topological Sort: Course Scheduler ═══

class DirectedGraph {
  constructor() { this.adjList = new Map(); }
  addVertex(v) { if (!this.adjList.has(v)) this.adjList.set(v, []); }
  addEdge(from, to) {
    this.addVertex(from); this.addVertex(to);
    this.adjList.get(from).push(to);  // directed: from → to only
  }
  getNeighbors(v) { return this.adjList.get(v) || []; }
  getVertices() { return [...this.adjList.keys()]; }
}

// ═══ Kahn's Algorithm (BFS-based topological sort) ═══
function topologicalSort(graph) {
  // Step 1: Compute in-degree for every vertex
  const inDegree = {};
  for (const v of graph.getVertices()) inDegree[v] = 0;
  for (const v of graph.getVertices()) {
    for (const neighbor of graph.getNeighbors(v)) {
      inDegree[neighbor]++;
    }
  }

  console.log("In-degrees: " + JSON.stringify(inDegree));

  // Step 2: Enqueue all vertices with in-degree 0
  const queue = [];
  for (const v of graph.getVertices()) {
    if (inDegree[v] === 0) queue.push(v);
  }
  console.log("Start with (no prerequisites): [" + queue.join(", ") + "]\\n");

  // Step 3: Process queue
  const order = [];
  let step = 0;

  while (queue.length > 0) {
    const current = queue.shift();
    order.push(current);
    step++;
    console.log("Step " + step + ": Take \\"" + current + "\\"");

    for (const neighbor of graph.getNeighbors(current)) {
      inDegree[neighbor]--;
      console.log("  " + neighbor + " in-degree: " + (inDegree[neighbor] + 1) + " → " + inDegree[neighbor]);
      if (inDegree[neighbor] === 0) {
        queue.push(neighbor);
        console.log("  → " + neighbor + " is now available!");
      }
    }
  }

  // Step 4: Check for cycles
  if (order.length !== graph.getVertices().length) {
    console.log("\\n⚠ CYCLE DETECTED! Cannot complete all courses.");
    return null;
  }

  console.log("\\n═══ Valid Course Order ═══");
  console.log(order.map((c, i) => "  " + (i+1) + ". " + c).join("\\n"));
  return order;
}

// ═══ Define courses and prerequisites ═══
// Arrow means "must take first"
// Calculus I → Calculus II → Differential Eq
// Calculus I → Linear Algebra → Machine Learning
// Programming → Data Structures → Algorithms
// Data Structures → Machine Learning

const courses = new DirectedGraph();
courses.addEdge("Calculus I", "Calculus II");
courses.addEdge("Calculus I", "Linear Algebra");
courses.addEdge("Calculus II", "Differential Eq");
courses.addEdge("Linear Algebra", "Machine Learning");
courses.addEdge("Programming", "Data Structures");
courses.addEdge("Data Structures", "Algorithms");
courses.addEdge("Data Structures", "Machine Learning");

console.log("═══ Course Prerequisites ═══");
for (const v of courses.getVertices()) {
  const deps = courses.getNeighbors(v);
  if (deps.length > 0) console.log(v + " → unlocks: " + deps.join(", "));
}
console.log("");

topologicalSort(courses);`}
          />
        </div>

        {/* 15. Cycle Detection */}
        <div className="card" id="sec-cycle-detect">
          <h3>15. Cycle Detection — Finding Circular Dependencies</h3>
          <p>Detecting cycles is critical for validating DAGs (dependency chains), detecting deadlocks in concurrent systems, and ensuring build graphs are acyclic. DFS is the natural tool — if we encounter a vertex that's currently <em>being processed</em> (on the recursion stack), we've found a cycle.</p>

          <div className="steps">
            <div className="step">
              <div className="step-num">!</div>
              <div className="step-content">
                <h4>Three-Color Marking</h4>
                <p>Each vertex has one of three states: <strong>WHITE</strong> (unvisited), <strong>GRAY</strong> (currently being processed — on the DFS stack), <strong>BLACK</strong> (fully processed). An edge from a GRAY vertex to another GRAY vertex means a cycle exists — we've reached a vertex that's still in our current path.</p>
              </div>
            </div>
          </div>

          <LiveCodeEditor
            title="Interactive: Cycle Detection with Path Reporting"
            description="This detects cycles in a directed graph and reports the exact cycle path. Try removing the edge that causes the cycle to make it a valid DAG."
            code={`// ═══ Cycle Detection using DFS (Three-Color Algorithm) ═══

class DirectedGraph {
  constructor() { this.adjList = new Map(); }
  addVertex(v) { if (!this.adjList.has(v)) this.adjList.set(v, []); }
  addEdge(from, to) { this.addVertex(from); this.addVertex(to); this.adjList.get(from).push(to); }
  getVertices() { return [...this.adjList.keys()]; }
  getNeighbors(v) { return this.adjList.get(v) || []; }
}

function detectCycle(graph) {
  const WHITE = 0, GRAY = 1, BLACK = 2;
  const color = {};
  const parent = {};  // track path for cycle reporting

  for (const v of graph.getVertices()) color[v] = WHITE;

  function dfs(vertex) {
    color[vertex] = GRAY;  // mark as "in progress"

    for (const neighbor of graph.getNeighbors(vertex)) {
      if (color[neighbor] === GRAY) {
        // Found a back edge → CYCLE!
        // Reconstruct the cycle path
        const cycle = [neighbor, vertex];
        let curr = vertex;
        while (curr !== neighbor && parent[curr] !== undefined) {
          curr = parent[curr];
          if (curr === neighbor) break;
          cycle.push(curr);
        }
        cycle.reverse();
        return cycle;
      }
      if (color[neighbor] === WHITE) {
        parent[neighbor] = vertex;
        const result = dfs(neighbor);
        if (result) return result;  // propagate cycle found
      }
      // BLACK neighbor: already fully processed, no cycle through it
    }

    color[vertex] = BLACK;  // mark as "fully processed"
    return null;
  }

  for (const v of graph.getVertices()) {
    if (color[v] === WHITE) {
      const cycle = dfs(v);
      if (cycle) return cycle;
    }
  }
  return null;
}

// ═══ Test 1: Graph WITH a cycle ═══
console.log("═══ Test 1: Graph with cycle ═══");
const g1 = new DirectedGraph();
g1.addEdge("A", "B");
g1.addEdge("B", "C");
g1.addEdge("C", "D");
g1.addEdge("D", "B");  // ← This creates a cycle: B → C → D → B
g1.addEdge("D", "E");

const cycle1 = detectCycle(g1);
if (cycle1) {
  console.log("Cycle found: " + cycle1.join(" → ") + " → " + cycle1[0]);
} else {
  console.log("No cycle — valid DAG!");
}

// ═══ Test 2: Graph WITHOUT a cycle (DAG) ═══
console.log("\\n═══ Test 2: DAG (no cycle) ═══");
const g2 = new DirectedGraph();
g2.addEdge("A", "B");
g2.addEdge("A", "C");
g2.addEdge("B", "D");
g2.addEdge("C", "D");
g2.addEdge("D", "E");

const cycle2 = detectCycle(g2);
if (cycle2) {
  console.log("Cycle found: " + cycle2.join(" → ") + " → " + cycle2[0]);
} else {
  console.log("No cycle — valid DAG!");
}

// Try it: Remove the "D" → "B" edge in Test 1 to eliminate the cycle`}
          />
        </div>

        {/* 16. Connected Components */}
        <div className="card" id="sec-components">
          <h3>16. Connected Components — Finding Islands</h3>
          <p>In an undirected graph, a <strong>connected component</strong> is a maximal set of vertices where every vertex is reachable from every other. Finding connected components tells you how many separate "islands" exist in your graph — useful for network analysis, image segmentation, and the classic "Number of Islands" interview problem.</p>

          <LiveCodeEditor
            title="Interactive: Find All Connected Components"
            description="This finds all separate groups in a graph. Try disconnecting vertex 5 from the main graph by removing its edges."
            code={`// ═══ Connected Components using BFS ═══

class Graph {
  constructor() { this.adjList = new Map(); }
  addVertex(v) { if (!this.adjList.has(v)) this.adjList.set(v, []); }
  addEdge(u, v) { this.addVertex(u); this.addVertex(v); this.adjList.get(u).push(v); this.adjList.get(v).push(u); }
  getVertices() { return [...this.adjList.keys()]; }
  getNeighbors(v) { return this.adjList.get(v) || []; }
}

function findComponents(graph) {
  const visited = new Set();
  const components = [];

  for (const vertex of graph.getVertices()) {
    if (visited.has(vertex)) continue;

    // BFS to find all vertices in this component
    const component = [];
    const queue = [vertex];
    visited.add(vertex);

    while (queue.length > 0) {
      const current = queue.shift();
      component.push(current);

      for (const neighbor of graph.getNeighbors(current)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    components.push(component);
  }

  return components;
}

// ═══ Graph with 3 separate components ═══
// Component 1: 0-1-2-3 (connected)
// Component 2: 4-5 (connected to each other)
// Component 3: 6 (isolated)

const g = new Graph();
// Component 1
g.addEdge(0, 1);
g.addEdge(1, 2);
g.addEdge(2, 3);
g.addEdge(0, 3);
// Component 2
g.addEdge(4, 5);
// Component 3 (isolated vertex)
g.addVertex(6);

const components = findComponents(g);

console.log("═══ Connected Components ═══");
console.log("Total components: " + components.length + "\\n");

components.forEach((comp, i) => {
  console.log("Component " + (i + 1) + ": {" + comp.join(", ") + "} (" + comp.length + " vertices)");
});

console.log("\\nThe graph is " + (components.length === 1 ? "CONNECTED" : "DISCONNECTED"));

// Now try adding g.addEdge(3, 4) to connect components 1 and 2!`}
          />
        </div>

        {/* 17. Traveling Salesman Problem */}
        <div className="card" id="sec-tsp">
          <h3>17. The Traveling Salesman Problem (TSP)</h3>
          <p>One of the most famous problems in computer science. A salesperson needs to visit <em>n</em> cities, passing through each <strong>exactly once</strong>, and return to the starting city — finding the tour with the <strong>lowest total cost</strong>.</p>

          <div className="svg-container">
            <svg viewBox="0 0 700 210">
              {/* ── Tour 1 (suboptimal) ── */}
              <text x="165" y="18" className="svg-diagram-label">Tour 1: Cost = 430</text>
              {/* Edges forming the tour path */}
              <line x1="80" y1="55" x2="200" y2="45" stroke="#ff7043" strokeWidth="2.5" />
              <line x1="200" y1="45" x2="260" y2="130" stroke="#ff7043" strokeWidth="2.5" />
              <line x1="260" y1="130" x2="140" y2="170" stroke="#ff7043" strokeWidth="2.5" />
              <line x1="140" y1="170" x2="60" y2="120" stroke="#ff7043" strokeWidth="2.5" />
              <line x1="60" y1="120" x2="80" y2="55" stroke="#ff7043" strokeWidth="2.5" strokeDasharray="6,3" />
              {/* Weight labels */}
              <text x="140" y="38" textAnchor="middle" className="svg-diagram-weight">95</text>
              <text x="242" y="82" textAnchor="middle" className="svg-diagram-weight">105</text>
              <text x="210" y="162" textAnchor="middle" className="svg-diagram-weight">132</text>
              <text x="90" y="155" textAnchor="middle" className="svg-diagram-weight">62</text>
              <text x="58" y="82" textAnchor="middle" className="svg-diagram-weight">36</text>
              {/* City nodes */}
              <circle cx="80" cy="55" r="18" className="svg-diagram-node orange" />
              <text x="80" y="61" className="svg-diagram-node-text">Y</text>
              <circle cx="200" cy="45" r="18" className="svg-diagram-node orange" />
              <text x="200" y="51" className="svg-diagram-node-text">Cm</text>
              <circle cx="260" cy="130" r="18" className="svg-diagram-node orange" />
              <text x="260" y="136" className="svg-diagram-node-text">Ox</text>
              <circle cx="140" cy="170" r="18" className="svg-diagram-node orange" />
              <text x="140" y="176" className="svg-diagram-node-text">L</text>
              <circle cx="60" cy="120" r="18" className="svg-diagram-node orange" />
              <text x="60" y="126" className="svg-diagram-node-text">Ct</text>

              <text x="350" y="110" textAnchor="middle" fill="var(--text-muted)" fontSize="24">vs</text>

              {/* ── Tour 2 (optimal) ── */}
              <text x="545" y="18" className="svg-diagram-label">Tour 2: Cost = 369 ✓</text>
              <line x1="460" y1="55" x2="580" y2="45" stroke="#81c784" strokeWidth="2.5" />
              <line x1="580" y1="45" x2="640" y2="130" stroke="#81c784" strokeWidth="2.5" />
              <line x1="640" y1="130" x2="520" y2="170" stroke="#81c784" strokeWidth="2.5" />
              <line x1="520" y1="170" x2="440" y2="120" stroke="#81c784" strokeWidth="2.5" />
              <line x1="440" y1="120" x2="460" y2="55" stroke="#81c784" strokeWidth="2.5" strokeDasharray="6,3" />
              <text x="520" y="38" textAnchor="middle" className="svg-diagram-weight">95</text>
              <text x="622" y="82" textAnchor="middle" className="svg-diagram-weight">62</text>
              <text x="590" y="162" textAnchor="middle" className="svg-diagram-weight">55</text>
              <text x="470" y="155" textAnchor="middle" className="svg-diagram-weight">62</text>
              <text x="438" y="82" textAnchor="middle" className="svg-diagram-weight">95</text>
              <circle cx="460" cy="55" r="18" className="svg-diagram-node green" />
              <text x="460" y="61" className="svg-diagram-node-text">Y</text>
              <circle cx="580" cy="45" r="18" className="svg-diagram-node green" />
              <text x="580" y="51" className="svg-diagram-node-text">Cm</text>
              <circle cx="640" cy="130" r="18" className="svg-diagram-node green" />
              <text x="640" y="136" className="svg-diagram-node-text">Ox</text>
              <circle cx="520" cy="170" r="18" className="svg-diagram-node green" />
              <text x="520" y="176" className="svg-diagram-node-text">L</text>
              <circle cx="440" cy="120" r="18" className="svg-diagram-node green" />
              <text x="440" y="126" className="svg-diagram-node-text">Ct</text>
              <text x="545" y="205" textAnchor="middle" fill="#81c784" fontSize="11" fontWeight="bold">Optimal tour found!</text>
            </svg>
          </div>

          <div className="two-col">
            <div className="col-card">
              <h4>Why TSP Matters</h4>
              <ul>
                <li><strong>Logistics:</strong> delivery truck routing, garbage collection routes, school bus schedules</li>
                <li><strong>Manufacturing:</strong> minimizing movements of robotic arms and drill machines</li>
                <li><strong>DNA sequencing:</strong> finding the shortest superstring that contains all given fragments</li>
                <li><strong>Circuit design:</strong> minimizing wire length on circuit boards</li>
              </ul>
            </div>
            <div className="col-card">
              <h4>Why TSP is Hard</h4>
              <p>The brute-force approach examines all possible tours. For <em>n</em> cities, there are <strong>(n-1)!/2</strong> unique tours (half are reversed duplicates).</p>
              <div className="complexity-table">
                <table className="table table-dark table-striped table-bordered">
                  <thead><tr><th>Cities (n)</th><th>Tours to Check</th><th>Feasible?</th></tr></thead>
                  <tbody>
                    <tr><td>5</td><td>12</td><td>Instant</td></tr>
                    <tr><td>10</td><td>181,440</td><td>Milliseconds</td></tr>
                    <tr><td>14</td><td>3+ billion</td><td>Hours</td></tr>
                    <tr><td>20</td><td>~60 quadrillion</td><td>Impossible</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <h4 className="mt-4">Approaches to TSP</h4>
          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <div className="step-content">
                <h4>Brute Force — O(n!)</h4>
                <p>Enumerate all possible tours as a tree of choices. Each leaf represents a complete tour. Check every leaf and return the minimum. Correct but <strong>intractable</strong> for n {'>'} 14.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <div className="step-content">
                <h4>Dynamic Programming — O(n² · 2ⁿ)</h4>
                <p>The Held-Karp algorithm uses bitmask DP to track visited subsets. Much faster than brute force but still exponential — practical up to about n ≈ 25.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <div className="step-content">
                <h4>Heuristic Approaches — Polynomial Time</h4>
                <p>For real-world applications, we use algorithms that find <strong>"good enough" solutions</strong> quickly: nearest-neighbor heuristic (greedy), 2-opt improvement (swap edges to uncross paths), genetic algorithms, and simulated annealing. These don't guarantee the optimal tour but typically come within a few percent.</p>
              </div>
            </div>
          </div>

          <p className="mt-3">TSP is classified as <strong>NP-hard</strong> — no polynomial-time algorithm is known, and most computer scientists believe none exists. This places it firmly in the "intractable" category alongside problems like the Boolean satisfiability problem (SAT) and graph coloring.</p>
        </div>

        {/* 18. Advanced Graph Types */}
        <div className="card" id="sec-graph-types">
          <h3>18. Advanced Graph Types — When to Use Which</h3>
          <p>Different problems require different graph models. Choosing the right type determines both correctness and efficiency.</p>

          <div className="svg-container">
            <svg viewBox="0 0 700 200">
              <defs>
                <marker id="arrowAdv" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#ab47bc" />
                </marker>
              </defs>

              {/* ── DAG ── */}
              <text x="110" y="16" className="svg-diagram-label">DAG (no cycles)</text>
              <line x1="110" y1="48" x2="65" y2="90" stroke="#ab47bc" strokeWidth="2" markerEnd="url(#arrowAdv)" />
              <line x1="110" y1="48" x2="155" y2="90" stroke="#ab47bc" strokeWidth="2" markerEnd="url(#arrowAdv)" />
              <line x1="65" y1="108" x2="110" y2="148" stroke="#ab47bc" strokeWidth="2" markerEnd="url(#arrowAdv)" />
              <line x1="155" y1="108" x2="110" y2="148" stroke="#ab47bc" strokeWidth="2" markerEnd="url(#arrowAdv)" />
              <circle cx="110" cy="45" r="15" fill="var(--bg-surface)" stroke="#ab47bc" strokeWidth="2" />
              <text x="110" y="50" className="svg-diagram-node-text">A</text>
              <circle cx="65" cy="100" r="15" fill="var(--bg-surface)" stroke="#ab47bc" strokeWidth="2" />
              <text x="65" y="105" className="svg-diagram-node-text">B</text>
              <circle cx="155" cy="100" r="15" fill="var(--bg-surface)" stroke="#ab47bc" strokeWidth="2" />
              <text x="155" y="105" className="svg-diagram-node-text">C</text>
              <circle cx="110" cy="155" r="15" fill="var(--bg-surface)" stroke="#ab47bc" strokeWidth="2" />
              <text x="110" y="160" className="svg-diagram-node-text">D</text>
              <text x="110" y="190" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Directed, no cycles</text>

              {/* ── Bipartite ── */}
              <text x="350" y="16" className="svg-diagram-label">Bipartite</text>
              {/* Set 1 */}
              <rect x="278" y="32" width="50" height="145" rx="8" fill="rgba(68,138,255,0.08)" stroke="rgba(68,138,255,0.2)" strokeWidth="1" />
              <circle cx="303" cy="60" r="14" fill="var(--bg-surface)" stroke="#448aff" strokeWidth="2" />
              <text x="303" y="65" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="700">1</text>
              <circle cx="303" cy="105" r="14" fill="var(--bg-surface)" stroke="#448aff" strokeWidth="2" />
              <text x="303" y="110" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="700">2</text>
              <circle cx="303" cy="150" r="14" fill="var(--bg-surface)" stroke="#448aff" strokeWidth="2" />
              <text x="303" y="155" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="700">3</text>
              {/* Set 2 */}
              <rect x="372" y="42" width="50" height="115" rx="8" fill="rgba(255,112,67,0.08)" stroke="rgba(255,112,67,0.2)" strokeWidth="1" />
              <circle cx="397" cy="75" r="14" fill="var(--bg-surface)" stroke="#ff7043" strokeWidth="2" />
              <text x="397" y="80" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="700">A</text>
              <circle cx="397" cy="130" r="14" fill="var(--bg-surface)" stroke="#ff7043" strokeWidth="2" />
              <text x="397" y="135" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="700">B</text>
              {/* Edges only between sets */}
              <line x1="317" y1="60" x2="383" y2="75" stroke="var(--text-muted)" strokeWidth="1.5" />
              <line x1="317" y1="105" x2="383" y2="75" stroke="var(--text-muted)" strokeWidth="1.5" />
              <line x1="317" y1="105" x2="383" y2="130" stroke="var(--text-muted)" strokeWidth="1.5" />
              <line x1="317" y1="150" x2="383" y2="130" stroke="var(--text-muted)" strokeWidth="1.5" />
              <text x="350" y="190" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Two sets, edges only between</text>

              {/* ── Complete ── */}
              <text x="580" y="16" className="svg-diagram-label">Complete (K₅)</text>
              {/* Pentagon positions */}
              <line x1="580" y1="45" x2="535" y2="85" stroke="#81c784" strokeWidth="1.5" />
              <line x1="580" y1="45" x2="625" y2="85" stroke="#81c784" strokeWidth="1.5" />
              <line x1="580" y1="45" x2="550" y2="145" stroke="#81c784" strokeWidth="1.5" />
              <line x1="580" y1="45" x2="610" y2="145" stroke="#81c784" strokeWidth="1.5" />
              <line x1="535" y1="85" x2="625" y2="85" stroke="#81c784" strokeWidth="1.5" />
              <line x1="535" y1="85" x2="550" y2="145" stroke="#81c784" strokeWidth="1.5" />
              <line x1="535" y1="85" x2="610" y2="145" stroke="#81c784" strokeWidth="1.5" />
              <line x1="625" y1="85" x2="550" y2="145" stroke="#81c784" strokeWidth="1.5" />
              <line x1="625" y1="85" x2="610" y2="145" stroke="#81c784" strokeWidth="1.5" />
              <line x1="550" y1="145" x2="610" y2="145" stroke="#81c784" strokeWidth="1.5" />
              <circle cx="580" cy="45" r="14" fill="var(--bg-surface)" stroke="#81c784" strokeWidth="2" />
              <circle cx="535" cy="85" r="14" fill="var(--bg-surface)" stroke="#81c784" strokeWidth="2" />
              <circle cx="625" cy="85" r="14" fill="var(--bg-surface)" stroke="#81c784" strokeWidth="2" />
              <circle cx="550" cy="145" r="14" fill="var(--bg-surface)" stroke="#81c784" strokeWidth="2" />
              <circle cx="610" cy="145" r="14" fill="var(--bg-surface)" stroke="#81c784" strokeWidth="2" />
              <text x="580" y="190" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Every vertex connected to every other</text>
            </svg>
          </div>

          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <div className="step-content">
                <h4>Directed Acyclic Graph (DAG)</h4>
                <p>A directed graph with <strong>no cycles</strong>. If you follow the edges, you can never return to a vertex you've already visited. DAGs are the foundation of dependency resolution — any system where "A must happen before B" can be modeled as a DAG.</p>
                <p><strong>Use when:</strong> task scheduling, build systems (Make/Gradle), course prerequisite chains, Git commit history, spreadsheet cell dependencies.</p>
                <p><strong>Key algorithm:</strong> <em>Topological Sort</em> — produces a linear ordering of vertices such that every edge goes from earlier to later in the ordering. Only possible on DAGs.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <div className="step-content">
                <h4>Weighted Graph</h4>
                <p>Each edge carries a <strong>numerical cost</strong> — distance, time, bandwidth, or price. The "shortest path" in a weighted graph minimizes total weight, not just number of edges.</p>
                <p><strong>Use when:</strong> road networks (distance/time), airline routes (cost), network routing (latency), resource allocation (cost optimization).</p>
                <p><strong>Key algorithms:</strong> <em>Dijkstra's</em> (non-negative weights, O(V log V + E)), <em>Bellman-Ford</em> (handles negative weights, O(V·E)), <em>A*</em> (heuristic-guided for faster pathfinding).</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <div className="step-content">
                <h4>Bipartite Graph</h4>
                <p>Vertices split into <strong>two disjoint sets</strong> where edges only connect vertices from different sets — never within the same set. Think of it as a two-sided matching problem.</p>
                <p><strong>Use when:</strong> job assignment (workers ↔ tasks), recommendation engines (users ↔ products), matching platforms (riders ↔ drivers), network flow problems.</p>
                <p><strong>Key algorithm:</strong> <em>Hungarian Algorithm</em> for optimal matching, <em>Hopcroft-Karp</em> for maximum matching.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">4</div>
              <div className="step-content">
                <h4>Complete Graph</h4>
                <p>Every vertex is connected to every other vertex. With <em>n</em> vertices, there are <em>n(n-1)/2</em> edges. Useful as a theoretical model but impractical at scale.</p>
                <p><strong>Use when:</strong> modeling tournaments (every team plays every other), analyzing fully-connected networks, computing the Travelling Salesman Problem.</p>
              </div>
            </div>
          </div>

          <h4 className="mt-4">Choosing the Right Graph Type</h4>
          <div className="complexity-table">
            <table className="table table-dark table-striped table-bordered">
              <thead>
                <tr><th>Graph Type</th><th>Directed?</th><th>Weighted?</th><th>Cycles?</th><th>Best For</th></tr>
              </thead>
              <tbody>
                <tr><td>Undirected</td><td>No</td><td>No</td><td>Possible</td><td>Social networks, connectivity checks</td></tr>
                <tr><td>Directed</td><td>Yes</td><td>No</td><td>Possible</td><td>Web links, followers, state machines</td></tr>
                <tr><td>DAG</td><td>Yes</td><td>Optional</td><td>No</td><td>Dependencies, scheduling, pipelines</td></tr>
                <tr><td>Weighted Undirected</td><td>No</td><td>Yes</td><td>Possible</td><td>Road networks, minimum spanning trees</td></tr>
                <tr><td>Weighted Directed</td><td>Yes</td><td>Yes</td><td>Possible</td><td>Navigation, network routing, cost optimization</td></tr>
                <tr><td>Bipartite</td><td>Either</td><td>Optional</td><td>No odd cycles</td><td>Matching, recommendations, assignment</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 19. Key Graph Algorithms Beyond BFS/DFS */}
        <div className="card" id="sec-algorithms">
          <h3>19. Key Graph Algorithms Beyond BFS & DFS</h3>
          <p>BFS and DFS are the building blocks, but real-world systems use more specialized algorithms built on top of them.</p>

          <div className="two-col">
            <div className="col-card">
              <h4>Dijkstra's Algorithm</h4>
              <p>Finds the <strong>shortest path</strong> from a source to all other vertices in a <em>non-negative weighted</em> graph. Uses a priority queue to always expand the lowest-cost vertex first. Powers every navigation app.</p>
              <p><strong>Time:</strong> O((V + E) log V) with a min-heap</p>
            </div>
            <div className="col-card">
              <h4>A* Search</h4>
              <p>An optimization over Dijkstra that uses a <strong>heuristic function</strong> (estimated distance to goal) to guide the search toward the destination. Explores fewer nodes than Dijkstra while still finding the optimal path.</p>
              <p><strong>Used by:</strong> Google Maps, game pathfinding, robotics</p>
            </div>
            <div className="col-card">
              <h4>Topological Sort</h4>
              <p>Orders vertices in a DAG so that every edge goes from earlier to later. Essential for <strong>dependency resolution</strong> — determining the order to compile files, install packages, or take courses.</p>
              <p><strong>Algorithm:</strong> BFS-based (Kahn's) or DFS-based</p>
            </div>
            <div className="col-card">
              <h4>Minimum Spanning Tree</h4>
              <p>Finds the subset of edges that connects all vertices with the <strong>minimum total weight</strong>. Used for network design — laying cable, building roads, or clustering data.</p>
              <p><strong>Algorithms:</strong> Kruskal's (sort edges) or Prim's (grow tree)</p>
            </div>
          </div>

          <div className="two-col mt-3">
            <div className="col-card">
              <h4>PageRank</h4>
              <p>Google's founding algorithm. Treats the web as a directed graph where pages are nodes and hyperlinks are edges. A page's importance is determined by the number and quality of pages linking to it — essentially a <strong>random walk</strong> on the graph.</p>
            </div>
            <div className="col-card">
              <h4>Community Detection</h4>
              <p>Identifies clusters of densely-connected vertices within a larger graph. The <strong>Louvain algorithm</strong> detects community hierarchies in social networks, fraud rings in financial networks, and topic clusters in citation networks.</p>
            </div>
          </div>
        </div>

        {/* 20. Real-World Applications */}
        <div className="card" id="sec-real-world">
          <h3>20. Real-World Applications of Graphs</h3>
          <p>Graphs are everywhere. Almost any system involving relationships, connections, or networks can be modeled as a graph. Each domain uses a specific graph variant and set of algorithms.</p>

          {/* ── Navigation ── */}
          <h4 className="mt-4">🗺 Navigation & Route Planning</h4>
          <p>Every navigation app models the road network as a <strong>weighted directed graph</strong>. Intersections are vertices, road segments are edges, and weights represent distance or travel time. The San Francisco Bay Area alone has over <strong>500,000 road intersections</strong>.</p>
          <div className="svg-container">
            <svg viewBox="0 0 700 180">
              <defs>
                <marker id="arrowNav" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#81c784" />
                </marker>
              </defs>
              <text x="350" y="16" className="svg-diagram-label">Road Network as a Weighted Directed Graph</text>
              {/* Road edges with traffic weights */}
              <line x1="108" y1="65" x2="242" y2="55" stroke="#81c784" strokeWidth="2" markerEnd="url(#arrowNav)" />
              <text x="175" y="48" className="svg-diagram-weight">5 min</text>
              <line x1="270" y1="55" x2="400" y2="55" stroke="#81c784" strokeWidth="2" markerEnd="url(#arrowNav)" />
              <text x="335" y="48" className="svg-diagram-weight">8 min</text>
              <line x1="108" y1="75" x2="242" y2="130" stroke="#ff7043" strokeWidth="2" markerEnd="url(#arrowNav)" />
              <text x="155" y="115" fill="#ff7043" fontSize="12" fontWeight="bold">12 min</text>
              <line x1="270" y1="135" x2="400" y2="65" stroke="#81c784" strokeWidth="2" markerEnd="url(#arrowNav)" />
              <text x="350" y="110" className="svg-diagram-weight">3 min</text>
              <line x1="428" y1="55" x2="558" y2="90" stroke="#81c784" strokeWidth="2" markerEnd="url(#arrowNav)" />
              <text x="495" y="62" className="svg-diagram-weight">6 min</text>
              {/* Intersection nodes */}
              <circle cx="90" cy="70" r="18" className="svg-diagram-node green" />
              <text x="90" y="76" className="svg-diagram-node-text">A</text>
              <circle cx="260" cy="55" r="18" className="svg-diagram-node green" />
              <text x="260" y="61" className="svg-diagram-node-text">B</text>
              <circle cx="260" cy="135" r="18" className="svg-diagram-node green" />
              <text x="260" y="141" className="svg-diagram-node-text">C</text>
              <circle cx="420" cy="55" r="18" className="svg-diagram-node green" />
              <text x="420" y="61" className="svg-diagram-node-text">D</text>
              <circle cx="575" cy="92" r="18" fill="#ffd54f" stroke="#1e293b" strokeWidth="2" />
              <text x="575" y="98" className="svg-diagram-node-text">E</text>
              {/* Labels */}
              <text x="90" y="100" textAnchor="middle" fill="#81c784" fontSize="10">Start</text>
              <text x="575" y="122" textAnchor="middle" fill="#ffd54f" fontSize="10">Dest</text>
              {/* Best path highlight */}
              <text x="350" y="170" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Dijkstra/A* finds: A→B→D→E (19 min) instead of A→C→D→E (21 min)</text>
            </svg>
          </div>

          {/* ── Social Networks ── */}
          <h4 className="mt-4">👥 Social Networks</h4>
          <p>Facebook uses an <strong>undirected graph</strong> (friendship is mutual), while Twitter/X uses a <strong>directed graph</strong> (following is one-way). BFS finds mutual connections for friend suggestions.</p>
          <div className="svg-container">
            <svg viewBox="0 0 700 190">
              <defs>
                <marker id="arrowSoc" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#ff7043" />
                </marker>
              </defs>
              {/* Facebook — Undirected */}
              <text x="170" y="16" className="svg-diagram-label">Facebook (Undirected)</text>
              <line x1="108" y1="60" x2="168" y2="45" className="svg-diagram-edge blue" />
              <line x1="108" y1="60" x2="108" y2="120" className="svg-diagram-edge blue" />
              <line x1="185" y1="45" x2="248" y2="75" className="svg-diagram-edge blue" />
              <line x1="108" y1="120" x2="185" y2="135" className="svg-diagram-edge blue" />
              <line x1="185" y1="135" x2="248" y2="95" className="svg-diagram-edge blue" />
              <line x1="185" y1="45" x2="185" y2="135" className="svg-diagram-edge blue" strokeDasharray="5,3" />
              <circle cx="90" cy="60" r="16" className="svg-diagram-node blue" />
              <text x="90" y="65" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontWeight="700">Alice</text>
              <circle cx="185" cy="40" r="16" className="svg-diagram-node blue" />
              <text x="185" y="45" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontWeight="700">Bob</text>
              <circle cx="90" cy="125" r="16" className="svg-diagram-node blue" />
              <text x="90" y="130" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontWeight="700">Carol</text>
              <circle cx="185" cy="140" r="16" className="svg-diagram-node blue" />
              <text x="185" y="145" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontWeight="700">Dave</text>
              <circle cx="260" cy="85" r="16" className="svg-diagram-node blue" />
              <text x="260" y="90" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontWeight="700">Eve</text>
              <text x="175" y="175" textAnchor="middle" fill="#448aff" fontSize="10">Mutual friends: Bob↔Dave (suggest!)</text>

              {/* Twitter — Directed */}
              <text x="520" y="16" className="svg-diagram-label">Twitter/X (Directed)</text>
              <line x1="455" y1="55" x2="515" y2="48" stroke="#ff7043" strokeWidth="2" markerEnd="url(#arrowSoc)" />
              <line x1="545" y1="50" x2="600" y2="72" stroke="#ff7043" strokeWidth="2" markerEnd="url(#arrowSoc)" />
              <line x1="455" y1="65" x2="455" y2="115" stroke="#ff7043" strokeWidth="2" markerEnd="url(#arrowSoc)" />
              <line x1="533" y1="55" x2="472" y2="115" stroke="#ff7043" strokeWidth="2" markerEnd="url(#arrowSoc)" />
              <line x1="472" y1="130" x2="520" y2="140" stroke="#ff7043" strokeWidth="2" markerEnd="url(#arrowSoc)" />
              <line x1="550" y1="138" x2="610" y2="92" stroke="#ff7043" strokeWidth="2" markerEnd="url(#arrowSoc)" />
              <circle cx="440" cy="58" r="16" fill="var(--bg-surface)" stroke="#ff7043" strokeWidth="2" />
              <text x="440" y="63" textAnchor="middle" fill="var(--text-primary)" fontSize="9" fontWeight="700">@usr1</text>
              <circle cx="535" cy="45" r="16" fill="var(--bg-surface)" stroke="#ff7043" strokeWidth="2" />
              <text x="535" y="50" textAnchor="middle" fill="var(--text-primary)" fontSize="9" fontWeight="700">@usr2</text>
              <circle cx="620" cy="80" r="16" fill="var(--bg-surface)" stroke="#ff7043" strokeWidth="2" />
              <text x="620" y="85" textAnchor="middle" fill="var(--text-primary)" fontSize="9" fontWeight="700">@usr3</text>
              <circle cx="455" cy="130" r="16" fill="var(--bg-surface)" stroke="#ff7043" strokeWidth="2" />
              <text x="455" y="135" textAnchor="middle" fill="var(--text-primary)" fontSize="9" fontWeight="700">@usr4</text>
              <circle cx="540" cy="140" r="16" fill="var(--bg-surface)" stroke="#ff7043" strokeWidth="2" />
              <text x="540" y="145" textAnchor="middle" fill="var(--text-primary)" fontSize="9" fontWeight="700">@usr5</text>
              <text x="530" y="175" textAnchor="middle" fill="#ff7043" fontSize="10">Follows are one-way (directed edges)</text>
            </svg>
          </div>

          {/* ── Recommendation Engines ── */}
          <h4 className="mt-4">🎬 Recommendation Engines</h4>
          <p>Netflix, Amazon, and Spotify model users and content as a <strong>bipartite graph</strong>. Collaborative filtering traverses paths to find "users who watched X also watched Y."</p>
          <div className="svg-container">
            <svg viewBox="0 0 700 190">
              {/* Users column */}
              <rect x="60" y="22" width="90" height="155" rx="10" fill="rgba(68,138,255,0.06)" stroke="rgba(68,138,255,0.2)" strokeWidth="1" />
              <text x="105" y="18" className="svg-diagram-label">Users</text>
              <circle cx="105" cy="55" r="14" fill="var(--bg-surface)" stroke="#448aff" strokeWidth="2" />
              <text x="105" y="59" textAnchor="middle" fill="var(--text-primary)" fontSize="9" fontWeight="700">Alice</text>
              <circle cx="105" cy="100" r="14" fill="var(--bg-surface)" stroke="#448aff" strokeWidth="2" />
              <text x="105" y="104" textAnchor="middle" fill="var(--text-primary)" fontSize="9" fontWeight="700">Bob</text>
              <circle cx="105" cy="145" r="14" fill="var(--bg-surface)" stroke="#448aff" strokeWidth="2" />
              <text x="105" y="149" textAnchor="middle" fill="var(--text-primary)" fontSize="9" fontWeight="700">Carol</text>

              {/* Movies column */}
              <rect x="250" y="8" width="90" height="180" rx="10" fill="rgba(255,112,67,0.06)" stroke="rgba(255,112,67,0.2)" strokeWidth="1" />
              <text x="295" y="5" className="svg-diagram-label">Movies</text>
              <circle cx="295" cy="40" r="14" fill="var(--bg-surface)" stroke="#ff7043" strokeWidth="2" />
              <text x="295" y="44" textAnchor="middle" fill="var(--text-primary)" fontSize="8" fontWeight="700">Film A</text>
              <circle cx="295" cy="85" r="14" fill="var(--bg-surface)" stroke="#ff7043" strokeWidth="2" />
              <text x="295" y="89" textAnchor="middle" fill="var(--text-primary)" fontSize="8" fontWeight="700">Film B</text>
              <circle cx="295" cy="130" r="14" fill="var(--bg-surface)" stroke="#ff7043" strokeWidth="2" />
              <text x="295" y="134" textAnchor="middle" fill="var(--text-primary)" fontSize="8" fontWeight="700">Film C</text>
              <circle cx="295" cy="170" r="14" fill="var(--bg-surface)" stroke="#ff7043" strokeWidth="2" />
              <text x="295" y="174" textAnchor="middle" fill="var(--text-primary)" fontSize="8" fontWeight="700">Film D</text>

              {/* Watch edges */}
              <line x1="119" y1="52" x2="281" y2="40" stroke="var(--text-muted)" strokeWidth="1.5" />
              <line x1="119" y1="58" x2="281" y2="85" stroke="var(--text-muted)" strokeWidth="1.5" />
              <line x1="119" y1="100" x2="281" y2="40" stroke="var(--text-muted)" strokeWidth="1.5" />
              <line x1="119" y1="100" x2="281" y2="130" stroke="var(--text-muted)" strokeWidth="1.5" />
              <line x1="119" y1="145" x2="281" y2="85" stroke="var(--text-muted)" strokeWidth="1.5" />
              <line x1="119" y1="145" x2="281" y2="170" stroke="var(--text-muted)" strokeWidth="1.5" />

              {/* Recommendation logic */}
              <text x="420" y="45" fill="var(--text-secondary)" fontSize="12">Alice watched A, B</text>
              <text x="420" y="65" fill="var(--text-secondary)" fontSize="12">Bob watched A, C</text>
              <text x="420" y="95" fill="var(--emerald-light)" fontSize="12" fontWeight="600">Both watched A →</text>
              <text x="420" y="115" fill="var(--emerald-light)" fontSize="12" fontWeight="600">Recommend C to Alice!</text>
              <text x="420" y="150" fill="var(--text-muted)" fontSize="11">Path: Alice → Film A → Bob → Film C</text>
              <text x="420" y="170" fill="var(--text-muted)" fontSize="11">(2-hop path in bipartite graph)</text>
            </svg>
          </div>

          {/* ── Search Engines ── */}
          <h4 className="mt-4">🔍 Search Engines & PageRank</h4>
          <p>The web is a <strong>directed graph</strong> — pages are vertices, hyperlinks are edges. PageRank computes each page's importance: a page linked by many important pages becomes important itself.</p>
          <div className="svg-container">
            <svg viewBox="0 0 700 180">
              <defs>
                <marker id="arrowPR" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#ab47bc" />
                </marker>
              </defs>
              <text x="350" y="16" className="svg-diagram-label">PageRank: Link Structure Determines Importance</text>
              {/* Low-rank pages pointing to high-rank page */}
              <line x1="120" y1="60" x2="295" y2="88" stroke="#ab47bc" strokeWidth="1.5" markerEnd="url(#arrowPR)" />
              <line x1="120" y1="130" x2="295" y2="100" stroke="#ab47bc" strokeWidth="1.5" markerEnd="url(#arrowPR)" />
              <line x1="215" y1="45" x2="297" y2="83" stroke="#ab47bc" strokeWidth="1.5" markerEnd="url(#arrowPR)" />
              <line x1="215" y1="150" x2="297" y2="108" stroke="#ab47bc" strokeWidth="1.5" markerEnd="url(#arrowPR)" />
              {/* High-rank page pointing outward */}
              <line x1="340" y1="85" x2="460" y2="60" stroke="#ab47bc" strokeWidth="2" markerEnd="url(#arrowPR)" />
              <line x1="340" y1="105" x2="460" y2="130" stroke="#ab47bc" strokeWidth="2" markerEnd="url(#arrowPR)" />
              <line x1="498" y1="60" x2="570" y2="90" stroke="#ab47bc" strokeWidth="1.5" markerEnd="url(#arrowPR)" />
              {/* Small pages */}
              <circle cx="105" cy="55" r="14" fill="var(--bg-surface)" stroke="#ab47bc" strokeWidth="1.5" />
              <text x="105" y="60" textAnchor="middle" fill="var(--text-muted)" fontSize="9">blog</text>
              <circle cx="105" cy="135" r="14" fill="var(--bg-surface)" stroke="#ab47bc" strokeWidth="1.5" />
              <text x="105" y="140" textAnchor="middle" fill="var(--text-muted)" fontSize="9">news</text>
              <circle cx="200" cy="40" r="14" fill="var(--bg-surface)" stroke="#ab47bc" strokeWidth="1.5" />
              <text x="200" y="45" textAnchor="middle" fill="var(--text-muted)" fontSize="9">wiki</text>
              <circle cx="200" cy="150" r="14" fill="var(--bg-surface)" stroke="#ab47bc" strokeWidth="1.5" />
              <text x="200" y="155" textAnchor="middle" fill="var(--text-muted)" fontSize="9">forum</text>
              {/* High PageRank central page */}
              <circle cx="320" cy="95" r="24" fill="rgba(171,71,188,0.2)" stroke="#ab47bc" strokeWidth="3" />
              <text x="320" y="92" textAnchor="middle" fill="#e1bee7" fontSize="10" fontWeight="700">High</text>
              <text x="320" y="105" textAnchor="middle" fill="#e1bee7" fontSize="10" fontWeight="700">Rank</text>
              {/* Medium pages */}
              <circle cx="480" cy="55" r="16" fill="var(--bg-surface)" stroke="#ab47bc" strokeWidth="2" />
              <text x="480" y="60" textAnchor="middle" fill="var(--text-secondary)" fontSize="9">site X</text>
              <circle cx="480" cy="135" r="16" fill="var(--bg-surface)" stroke="#ab47bc" strokeWidth="2" />
              <text x="480" y="140" textAnchor="middle" fill="var(--text-secondary)" fontSize="9">site Y</text>
              <circle cx="585" cy="92" r="14" fill="var(--bg-surface)" stroke="#ab47bc" strokeWidth="1.5" />
              <text x="585" y="97" textAnchor="middle" fill="var(--text-muted)" fontSize="9">site Z</text>
              <text x="350" y="170" textAnchor="middle" fill="var(--text-muted)" fontSize="11">4 inbound links → high rank → passes authority to outbound links</text>
            </svg>
          </div>

          {/* ── Fraud Detection ── */}
          <h4 className="mt-4">🛡 Fraud Detection & Security</h4>
          <p>Banks build graphs of users, devices, and transactions. <strong>Community detection</strong> algorithms identify fraud rings — clusters of accounts sharing devices or shipping addresses that would be invisible in individual transaction logs.</p>
          <div className="svg-container">
            <svg viewBox="0 0 700 190">
              <text x="350" y="16" className="svg-diagram-label">Fraud Ring Detection via Community Structure</text>
              {/* Legitimate cluster (left) */}
              <ellipse cx="150" cy="105" rx="110" ry="70" fill="rgba(129,199,132,0.06)" stroke="#81c784" strokeWidth="1.5" strokeDasharray="6,3" />
              <text x="150" y="48" textAnchor="middle" fill="#81c784" fontSize="11" fontWeight="600">Normal Community</text>
              <circle cx="100" cy="85" r="13" fill="var(--bg-surface)" stroke="#81c784" strokeWidth="1.5" />
              <text x="100" y="89" textAnchor="middle" fill="var(--text-primary)" fontSize="8">Acc1</text>
              <circle cx="170" cy="75" r="13" fill="var(--bg-surface)" stroke="#81c784" strokeWidth="1.5" />
              <text x="170" y="79" textAnchor="middle" fill="var(--text-primary)" fontSize="8">Acc2</text>
              <circle cx="130" cy="130" r="13" fill="var(--bg-surface)" stroke="#81c784" strokeWidth="1.5" />
              <text x="130" y="134" textAnchor="middle" fill="var(--text-primary)" fontSize="8">Acc3</text>
              <circle cx="200" cy="120" r="13" fill="var(--bg-surface)" stroke="#81c784" strokeWidth="1.5" />
              <text x="200" y="124" textAnchor="middle" fill="var(--text-primary)" fontSize="8">Acc4</text>
              <line x1="113" y1="85" x2="157" y2="77" stroke="#81c784" strokeWidth="1" />
              <line x1="110" y1="95" x2="120" y2="120" stroke="#81c784" strokeWidth="1" />
              <line x1="143" y1="128" x2="187" y2="120" stroke="#81c784" strokeWidth="1" />

              {/* Fraud ring (right) — dense, suspicious */}
              <ellipse cx="520" cy="105" rx="130" ry="75" fill="rgba(255,82,82,0.08)" stroke="#ff5252" strokeWidth="2" strokeDasharray="6,3" />
              <text x="520" y="42" textAnchor="middle" fill="#ff5252" fontSize="11" fontWeight="700">⚠ Suspicious Cluster</text>
              {/* Accounts sharing a device */}
              <circle cx="450" cy="80" r="13" fill="var(--bg-surface)" stroke="#ff5252" strokeWidth="2" />
              <text x="450" y="84" textAnchor="middle" fill="var(--text-primary)" fontSize="8">Acc5</text>
              <circle cx="520" cy="65" r="13" fill="var(--bg-surface)" stroke="#ff5252" strokeWidth="2" />
              <text x="520" y="69" textAnchor="middle" fill="var(--text-primary)" fontSize="8">Acc6</text>
              <circle cx="590" cy="80" r="13" fill="var(--bg-surface)" stroke="#ff5252" strokeWidth="2" />
              <text x="590" y="84" textAnchor="middle" fill="var(--text-primary)" fontSize="8">Acc7</text>
              <circle cx="460" cy="140" r="13" fill="var(--bg-surface)" stroke="#ff5252" strokeWidth="2" />
              <text x="460" y="144" textAnchor="middle" fill="var(--text-primary)" fontSize="8">Acc8</text>
              <circle cx="575" cy="140" r="13" fill="var(--bg-surface)" stroke="#ff5252" strokeWidth="2" />
              <text x="575" y="144" textAnchor="middle" fill="var(--text-primary)" fontSize="8">Acc9</text>
              {/* Shared device node */}
              <rect x="498" y="98" width="44" height="22" rx="5" fill="rgba(255,82,82,0.2)" stroke="#ff5252" strokeWidth="1.5" />
              <text x="520" y="114" textAnchor="middle" fill="#ff5252" fontSize="8" fontWeight="700">Dev1</text>
              {/* Dense connections to shared device */}
              <line x1="455" y1="92" x2="502" y2="104" stroke="#ff5252" strokeWidth="1.5" />
              <line x1="520" y1="78" x2="520" y2="98" stroke="#ff5252" strokeWidth="1.5" />
              <line x1="585" y1="92" x2="538" y2="104" stroke="#ff5252" strokeWidth="1.5" />
              <line x1="465" y1="130" x2="505" y2="118" stroke="#ff5252" strokeWidth="1.5" />
              <line x1="570" y1="130" x2="535" y2="118" stroke="#ff5252" strokeWidth="1.5" />
              {/* Cross-account connections */}
              <line x1="463" y1="82" x2="507" y2="68" stroke="#ff5252" strokeWidth="1" strokeDasharray="3,3" />
              <line x1="533" y1="68" x2="577" y2="82" stroke="#ff5252" strokeWidth="1" strokeDasharray="3,3" />
              <line x1="473" y1="138" x2="562" y2="138" stroke="#ff5252" strokeWidth="1" strokeDasharray="3,3" />
              <text x="520" y="180" textAnchor="middle" fill="#ff5252" fontSize="10">5 accounts sharing 1 device = fraud ring</text>

              {/* Weak link between communities */}
              <line x1="213" y1="115" x2="437" y2="85" stroke="var(--text-muted)" strokeWidth="1" strokeDasharray="4,4" />
              <text x="320" y="90" textAnchor="middle" fill="var(--text-muted)" fontSize="9">sparse cross-link</text>
            </svg>
          </div>

          {/* ── Biology ── */}
          <h4 className="mt-4">🧬 Biology & Contact Tracing</h4>
          <p>Protein interaction networks, gene regulatory networks, and epidemiological contact tracing all use graphs. COVID-19 contact tracing modeled person-to-person contacts as edges, then used BFS-like traversals to identify exposure chains.</p>
          <div className="svg-container">
            <svg viewBox="0 0 700 170">
              <text x="350" y="16" className="svg-diagram-label">Contact Tracing: BFS from Infected Person</text>
              {/* Patient zero */}
              <circle cx="350" cy="60" r="20" fill="rgba(255,82,82,0.3)" stroke="#ff5252" strokeWidth="3" />
              <text x="350" y="65" textAnchor="middle" fill="#ff5252" fontSize="11" fontWeight="700">P0</text>
              <text x="350" y="42" textAnchor="middle" fill="#ff5252" fontSize="9">Infected</text>
              {/* Level 1 contacts */}
              <line x1="333" y1="70" x2="245" y2="105" stroke="#ff8a65" strokeWidth="2" />
              <line x1="350" y1="80" x2="350" y2="115" stroke="#ff8a65" strokeWidth="2" />
              <line x1="367" y1="70" x2="455" y2="105" stroke="#ff8a65" strokeWidth="2" />
              <circle cx="230" cy="110" r="16" fill="rgba(255,138,101,0.2)" stroke="#ff8a65" strokeWidth="2" />
              <text x="230" y="115" textAnchor="middle" fill="#ff8a65" fontSize="10" fontWeight="600">C1</text>
              <circle cx="350" cy="125" r="16" fill="rgba(255,138,101,0.2)" stroke="#ff8a65" strokeWidth="2" />
              <text x="350" y="130" textAnchor="middle" fill="#ff8a65" fontSize="10" fontWeight="600">C2</text>
              <circle cx="470" cy="110" r="16" fill="rgba(255,138,101,0.2)" stroke="#ff8a65" strokeWidth="2" />
              <text x="470" y="115" textAnchor="middle" fill="#ff8a65" fontSize="10" fontWeight="600">C3</text>
              {/* Level 2 contacts */}
              <line x1="216" y1="118" x2="145" y2="145" stroke="#ffd54f" strokeWidth="1.5" />
              <line x1="244" y1="118" x2="290" y2="145" stroke="#ffd54f" strokeWidth="1.5" />
              <line x1="484" y1="118" x2="540" y2="145" stroke="#ffd54f" strokeWidth="1.5" />
              <line x1="484" y1="118" x2="590" y2="140" stroke="#ffd54f" strokeWidth="1.5" />
              <circle cx="130" cy="148" r="12" fill="rgba(255,213,79,0.15)" stroke="#ffd54f" strokeWidth="1.5" />
              <text x="130" y="152" textAnchor="middle" fill="#ffd54f" fontSize="9">C4</text>
              <circle cx="300" cy="152" r="12" fill="rgba(255,213,79,0.15)" stroke="#ffd54f" strokeWidth="1.5" />
              <text x="300" y="156" textAnchor="middle" fill="#ffd54f" fontSize="9">C5</text>
              <circle cx="545" cy="150" r="12" fill="rgba(255,213,79,0.15)" stroke="#ffd54f" strokeWidth="1.5" />
              <text x="545" y="154" textAnchor="middle" fill="#ffd54f" fontSize="9">C6</text>
              <circle cx="600" cy="145" r="12" fill="rgba(255,213,79,0.15)" stroke="#ffd54f" strokeWidth="1.5" />
              <text x="600" y="149" textAnchor="middle" fill="#ffd54f" fontSize="9">C7</text>
              {/* Legend */}
              <rect x="30" y="50" width="10" height="10" rx="2" fill="#ff5252" />
              <text x="45" y="59" fill="var(--text-muted)" fontSize="10">Hop 0: Infected</text>
              <rect x="30" y="68" width="10" height="10" rx="2" fill="#ff8a65" />
              <text x="45" y="77" fill="var(--text-muted)" fontSize="10">Hop 1: Direct contact</text>
              <rect x="30" y="86" width="10" height="10" rx="2" fill="#ffd54f" />
              <text x="45" y="95" fill="var(--text-muted)" fontSize="10">Hop 2: Indirect contact</text>
            </svg>
          </div>
        </div>

        {/* 16. How Top Companies Use Graphs */}
        <div className="card" id="sec-companies">
          <h3>21. How Top Companies Use Graph Algorithms</h3>
          <p>Graph algorithms aren't just academic — they power critical systems at the world's largest tech companies.</p>

          <div className="steps">
            <div className="step">
              <div className="step-num">🚗</div>
              <div className="step-content">
                <h4>Uber — ETA & Route Optimization</h4>
                <p>Uber's entire domain is fundamentally about graphs. The road network is modeled as a massive weighted graph where nodes are GPS coordinates and edges are road segments. To handle the scale (computing ETAs at <strong>half a million requests per second</strong>), Uber can't simply run Dijkstra's algorithm — instead, they partition the graph into regions, precompute optimal routes within each partition, and combine them at query time.</p>
                <p>Their <strong>DeepETA</strong> system layers machine learning on top of graph-based routing, using historical trip data to predict travel times more accurately than pure graph algorithms alone. The system also uses graph sparsification to reduce the number of edges while preserving route quality.</p>
                <p>For rider-driver matching, Uber solves a <strong>bipartite matching problem</strong> — assigning available drivers (one set) to waiting riders (another set) to minimize total wait time.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">🍎</div>
              <div className="step-content">
                <h4>Apple — Maps, Knowledge Graph & Siri</h4>
                <p>Apple Maps uses advanced graph algorithms paired with rich geographic data to power navigation across iPhone, CarPlay, Apple Watch, and web services. Their Maps Navigation team develops algorithms that work on massive road network graphs spanning the globe.</p>
                <p>Behind the scenes, Apple's <strong>Saga platform</strong> continuously constructs a central knowledge graph — integrating billions of facts about real-world entities (businesses, landmarks, addresses) into a single interconnected graph that powers search, Siri answers, and map suggestions. Their upcoming <strong>MapsIntelligence framework</strong> uses AI models that analyze this graph combined with real-time traffic and user location for smarter results.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">🔎</div>
              <div className="step-content">
                <h4>Google — Maps, Search & PageRank</h4>
                <p>Google Maps processes over <strong>2 billion navigations daily</strong> using a modified combination of Dijkstra's algorithm and A* Search. The A* heuristic guides the search toward the destination, dramatically reducing the number of nodes explored compared to standard Dijkstra. Edge weights are dynamically updated with real-time traffic, construction, and accident data.</p>
                <p>Google Search was built on <strong>PageRank</strong> — a graph algorithm that models the web as a directed graph and computes each page's importance based on the link structure. A page linked by many important pages becomes important itself, creating a recursive definition solved by iterative computation on the graph.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">🛒</div>
              <div className="step-content">
                <h4>Amazon — Fraud Detection & Recommendations</h4>
                <p>Amazon uses <strong>Neptune Analytics</strong>, a graph database engine, to detect fraud at scale. Transactions, accounts, and devices form a graph where community detection algorithms (like Louvain) identify suspicious clusters — groups of accounts sharing devices, shipping addresses, or payment methods in ways that suggest coordinated fraud.</p>
                <p>Their recommendation engine ("Customers who bought this also bought...") operates on a massive <strong>bipartite graph</strong> of users and products. Graph algorithms traverse paths between items to find co-purchase patterns and generate personalized suggestions.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">💼</div>
              <div className="step-content">
                <h4>LinkedIn — Professional Network Analysis</h4>
                <p>LinkedIn's entire platform is a social graph with over 900 million member nodes. The "People You May Know" feature uses <strong>graph traversal algorithms</strong> to find users within 2-3 hops of your connections. Endorsement networks, company hierarchies, and skill graphs create overlapping graph layers that power job recommendations, recruiter search, and content feeds.</p>
              </div>
            </div>
          </div>
        </div>

        {/* 17. Graph Algorithm Comparison */}
        <div className="card" id="sec-which-algo">
          <h3>22. Which Algorithm for Which Problem?</h3>
          <p>A quick reference for choosing the right graph algorithm based on your use case:</p>
          <div className="complexity-table">
            <table className="table table-dark table-striped table-bordered">
              <thead>
                <tr><th>Problem</th><th>Algorithm</th><th>Graph Type</th><th>Example</th></tr>
              </thead>
              <tbody>
                <tr><td>Shortest path (unweighted)</td><td><strong>BFS</strong></td><td>Any</td><td>Fewest hops in a network</td></tr>
                <tr><td>Shortest path (weighted, non-negative)</td><td><strong>Dijkstra</strong></td><td>Weighted</td><td>GPS navigation, network routing</td></tr>
                <tr><td>Shortest path (weighted, with negatives)</td><td><strong>Bellman-Ford</strong></td><td>Weighted</td><td>Currency arbitrage detection</td></tr>
                <tr><td>Shortest path (heuristic-guided)</td><td><strong>A*</strong></td><td>Weighted</td><td>Game pathfinding, robot navigation</td></tr>
                <tr><td>All pairs shortest path</td><td><strong>Floyd-Warshall</strong></td><td>Weighted</td><td>Precomputing a distance matrix</td></tr>
                <tr><td>Cycle detection</td><td><strong>DFS</strong></td><td>Directed</td><td>Deadlock detection, dependency validation</td></tr>
                <tr><td>Topological ordering</td><td><strong>Kahn's / DFS</strong></td><td>DAG</td><td>Build systems, course scheduling</td></tr>
                <tr><td>Connected components</td><td><strong>BFS / DFS</strong></td><td>Undirected</td><td>Network segmentation, island counting</td></tr>
                <tr><td>Minimum spanning tree</td><td><strong>Kruskal / Prim</strong></td><td>Weighted Undirected</td><td>Cable laying, network design</td></tr>
                <tr><td>Optimal matching</td><td><strong>Hungarian</strong></td><td>Bipartite</td><td>Job assignment, rider-driver matching</td></tr>
                <tr><td>Page importance / ranking</td><td><strong>PageRank</strong></td><td>Directed</td><td>Search engine ranking, citation analysis</td></tr>
                <tr><td>Community / cluster detection</td><td><strong>Louvain</strong></td><td>Any</td><td>Fraud rings, social communities</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 18. Java Implementation */}
        <div className="card" id="sec-java">
          <h3>23. Java 21 Implementation</h3>
          <CodeBlock code={javaCode} language="java" />
        </div>

        {/* Page Navigation */}
        <div className="page-nav">
          <Link to="/quicksort" className="btn btn-outline-light btn-sm">&larr; Quick Sort</Link>
          <Link to="/tree" className="btn btn-primary btn-sm">Trees &rarr;</Link>
        </div>

        </div>{/* end page-content */}
      </div>{/* end page-with-sidebar */}
    </section>
  );
}
