import { Link } from 'react-router-dom';
import SectionHeader from '../components/layout/SectionHeader';
import CodeBlock from '../components/shared/CodeBlock';
import TreeTraversalViz from '../components/visualizations/TreeTraversalViz';

const javaCode = `import java.util.*;

public class BinarySearchTree {

    private record Node(int value, Node[] children) {
        // children[0] = left, children[1] = right
        // Using a simple mutable wrapper for clarity:
    }

    // Simple mutable node for the BST
    static class TreeNode {
        int value;
        TreeNode left, right;

        TreeNode(int value) {
            this.value = value;
        }
    }

    private TreeNode root;

    // ───────────────── Insert ─────────────────

    public void insert(int value) {
        root = insertRec(root, value);
    }

    private TreeNode insertRec(TreeNode node, int value) {
        if (node == null) return new TreeNode(value);

        if (value < node.value) {
            node.left = insertRec(node.left, value);
        } else if (value > node.value) {
            node.right = insertRec(node.right, value);
        }
        // Duplicate values are ignored
        return node;
    }

    // ───────────────── Search ─────────────────

    public boolean search(int value) {
        return searchRec(root, value);
    }

    private boolean searchRec(TreeNode node, int value) {
        if (node == null) return false;
        if (value == node.value) return true;
        return value < node.value
            ? searchRec(node.left, value)
            : searchRec(node.right, value);
    }

    // ───────────────── Inorder (Left, Root, Right) ─────────────────

    public List<Integer> inorder() {
        List<Integer> result = new ArrayList<>();
        inorderRec(root, result);
        return result;
    }

    private void inorderRec(TreeNode node, List<Integer> result) {
        if (node == null) return;
        inorderRec(node.left, result);
        result.add(node.value);
        inorderRec(node.right, result);
    }

    // ───────────────── Preorder (Root, Left, Right) ─────────────────

    public List<Integer> preorder() {
        List<Integer> result = new ArrayList<>();
        preorderRec(root, result);
        return result;
    }

    private void preorderRec(TreeNode node, List<Integer> result) {
        if (node == null) return;
        result.add(node.value);
        preorderRec(node.left, result);
        preorderRec(node.right, result);
    }

    // ───────────────── Postorder (Left, Right, Root) ─────────────────

    public List<Integer> postorder() {
        List<Integer> result = new ArrayList<>();
        postorderRec(root, result);
        return result;
    }

    private void postorderRec(TreeNode node, List<Integer> result) {
        if (node == null) return;
        postorderRec(node.left, result);
        postorderRec(node.right, result);
        result.add(node.value);
    }

    // ───────────────── Level-Order (BFS) ─────────────────

    public List<Integer> levelOrder() {
        List<Integer> result = new ArrayList<>();
        if (root == null) return result;

        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);

        while (!queue.isEmpty()) {
            TreeNode current = queue.poll();
            result.add(current.value);

            if (current.left != null)  queue.offer(current.left);
            if (current.right != null) queue.offer(current.right);
        }
        return result;
    }

    // ───────────────── Demo ─────────────────

    public static void main(String[] args) {
        var bst = new BinarySearchTree();

        // Build the tree:  50, 30, 70, 20, 40, 60, 80, 10
        for (int val : new int[]{50, 30, 70, 20, 40, 60, 80, 10}) {
            bst.insert(val);
        }

        System.out.println("Inorder:     " + bst.inorder());
        System.out.println("Preorder:    " + bst.preorder());
        System.out.println("Postorder:   " + bst.postorder());
        System.out.println("Level-Order: " + bst.levelOrder());
        System.out.println("Search 40:   " + bst.search(40));  // true
        System.out.println("Search 99:   " + bst.search(99));  // false

        // Inorder:     [10, 20, 30, 40, 50, 60, 70, 80]
        // Preorder:    [50, 30, 20, 10, 40, 70, 60, 80]
        // Postorder:   [10, 20, 40, 30, 60, 80, 70, 50]
        // Level-Order: [50, 30, 70, 20, 40, 60, 80, 10]
    }
}`;

export default function TreePage() {
  return (
    <section id="tree" className="topic-section">
      <SectionHeader
        title="Trees"
        subtitle="Hierarchical data structures with powerful traversal algorithms"
        bgClass="tree-bg"
      />
      <div className="container">

        {/* 1. Tree Fundamentals */}
        <div className="card">
          <h3>1. Tree Fundamentals</h3>
          <p>A <strong>tree</strong> is a hierarchical, acyclic graph where one node is designated as the <strong>root</strong> and every other node is connected by exactly one path from the root.</p>

          <div className="two-col">
            <div className="col-card">
              <h4>Key Terminology</h4>
              <ul>
                <li><strong>Root</strong> &mdash; the topmost node (no parent)</li>
                <li><strong>Parent / Child</strong> &mdash; nodes directly connected, one level apart</li>
                <li><strong>Leaf</strong> &mdash; a node with no children</li>
                <li><strong>Height</strong> &mdash; longest path from root to a leaf</li>
                <li><strong>Depth</strong> &mdash; distance from root to a node</li>
                <li><strong>Subtree</strong> &mdash; a node and all its descendants</li>
              </ul>
            </div>
            <div className="col-card">
              <h4>Binary Search Tree Property</h4>
              <p>For every node in a <strong>BST</strong>:</p>
              <ul>
                <li>All values in the <strong>left subtree</strong> are <strong>less than</strong> the node's value</li>
                <li>All values in the <strong>right subtree</strong> are <strong>greater than</strong> the node's value</li>
              </ul>
              <p>This property enables O(log n) search, insert, and delete on balanced trees.</p>
            </div>
          </div>

          <h4>Example BST</h4>
          <div className="svg-container">
            <svg viewBox="0 0 500 260">
              <line x1="250" y1="45" x2="140" y2="95" stroke="#475569" strokeWidth="2"/>
              <line x1="250" y1="45" x2="360" y2="95" stroke="#475569" strokeWidth="2"/>
              <line x1="140" y1="115" x2="80" y2="165" stroke="#475569" strokeWidth="2"/>
              <line x1="140" y1="115" x2="200" y2="165" stroke="#475569" strokeWidth="2"/>
              <line x1="360" y1="115" x2="300" y2="165" stroke="#475569" strokeWidth="2"/>
              <line x1="360" y1="115" x2="420" y2="165" stroke="#475569" strokeWidth="2"/>
              <line x1="80" y1="185" x2="50" y2="230" stroke="#475569" strokeWidth="2"/>

              <circle cx="250" cy="35" r="22" fill="#1e293b" stroke="#ff7043" strokeWidth="2.5"/>
              <text x="250" y="41" textAnchor="middle" fill="#e2e8f0" fontSize="15" fontWeight="bold">50</text>
              <circle cx="140" cy="105" r="22" fill="#1e293b" stroke="#81c784" strokeWidth="2"/>
              <text x="140" y="111" textAnchor="middle" fill="#e2e8f0" fontSize="15">30</text>
              <circle cx="360" cy="105" r="22" fill="#1e293b" stroke="#81c784" strokeWidth="2"/>
              <text x="360" y="111" textAnchor="middle" fill="#e2e8f0" fontSize="15">70</text>
              <circle cx="80" cy="175" r="22" fill="#1e293b" stroke="#64b5f6" strokeWidth="2"/>
              <text x="80" y="181" textAnchor="middle" fill="#e2e8f0" fontSize="15">20</text>
              <circle cx="200" cy="175" r="22" fill="#1e293b" stroke="#64b5f6" strokeWidth="2"/>
              <text x="200" y="181" textAnchor="middle" fill="#e2e8f0" fontSize="15">40</text>
              <circle cx="300" cy="175" r="22" fill="#1e293b" stroke="#64b5f6" strokeWidth="2"/>
              <text x="300" y="181" textAnchor="middle" fill="#e2e8f0" fontSize="15">60</text>
              <circle cx="420" cy="175" r="22" fill="#1e293b" stroke="#64b5f6" strokeWidth="2"/>
              <text x="420" y="181" textAnchor="middle" fill="#e2e8f0" fontSize="15">80</text>
              <circle cx="50" cy="240" r="22" fill="#1e293b" stroke="#ffd54f" strokeWidth="2"/>
              <text x="50" y="246" textAnchor="middle" fill="#e2e8f0" fontSize="15">10</text>

              <text x="250" y="8" textAnchor="middle" fill="#ff7043" fontSize="11">Root</text>
              <text x="470" y="181" textAnchor="start" fill="#64b5f6" fontSize="11">Leaf</text>
              <text x="10" y="246" textAnchor="end" fill="#ffd54f" fontSize="11">Leaf</text>
            </svg>
          </div>
        </div>

        {/* 2. BST Insert & Search */}
        <div className="card">
          <h3>2. BST Insert &amp; Search</h3>
          <div className="steps">
            <div className="step">
              <div className="step-num">I</div>
              <div className="step-content">
                <h4>Insert</h4>
                <p>Start at the root. If the new value is <strong>less</strong> than the current node, go left; if <strong>greater</strong>, go right. When you reach a <code>null</code> position, insert the new node there.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">S</div>
              <div className="step-content">
                <h4>Search</h4>
                <p>Start at the root. Compare the target value with the current node: go left if smaller, right if larger, or return if equal. If you reach <code>null</code>, the value doesn't exist in the tree.</p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Tree Traversals */}
        <div className="card">
          <h3>3. Tree Traversals &mdash; Step by Step</h3>
          <p>Four standard ways to visit every node in a binary tree:</p>

          <div className="traversal-grid">
            <div className="col-card">
              <h4>Inorder (Left &rarr; Root &rarr; Right)</h4>
              <p>Visits nodes in <strong>ascending sorted order</strong> for a BST.</p>
              <p className="traversal-result">10 &rarr; 20 &rarr; 30 &rarr; 40 &rarr; 50 &rarr; 60 &rarr; 70 &rarr; 80</p>
              <ol>
                <li>Recursively traverse left subtree</li>
                <li>Visit current node</li>
                <li>Recursively traverse right subtree</li>
              </ol>
            </div>
            <div className="col-card">
              <h4>Preorder (Root &rarr; Left &rarr; Right)</h4>
              <p>Useful for <strong>copying</strong> a tree or generating prefix expressions.</p>
              <p className="traversal-result">50 &rarr; 30 &rarr; 20 &rarr; 10 &rarr; 40 &rarr; 70 &rarr; 60 &rarr; 80</p>
              <ol>
                <li>Visit current node</li>
                <li>Recursively traverse left subtree</li>
                <li>Recursively traverse right subtree</li>
              </ol>
            </div>
            <div className="col-card">
              <h4>Postorder (Left &rarr; Right &rarr; Root)</h4>
              <p>Useful for <strong>deleting</strong> a tree or evaluating postfix expressions.</p>
              <p className="traversal-result">10 &rarr; 20 &rarr; 40 &rarr; 30 &rarr; 60 &rarr; 80 &rarr; 70 &rarr; 50</p>
              <ol>
                <li>Recursively traverse left subtree</li>
                <li>Recursively traverse right subtree</li>
                <li>Visit current node</li>
              </ol>
            </div>
            <div className="col-card">
              <h4>Level-Order (BFS)</h4>
              <p>Visits nodes <strong>level by level</strong>, from top to bottom, left to right.</p>
              <p className="traversal-result">50 &rarr; 30 &rarr; 70 &rarr; 20 &rarr; 40 &rarr; 60 &rarr; 80 &rarr; 10</p>
              <ol>
                <li>Enqueue root</li>
                <li>Dequeue, visit, enqueue children</li>
                <li>Repeat until queue is empty</li>
              </ol>
            </div>
          </div>
        </div>

        {/* 4. Interactive Visualization */}
        <div className="card">
          <h3>4. Interactive Traversal Visualization</h3>
          <p>Select a traversal type and step through or auto-play to see which nodes are visited and in what order.</p>
          <TreeTraversalViz />
        </div>

        {/* 5. Java 21 Implementation */}
        <div className="card">
          <h3>5. Java 21 Implementation</h3>
          <CodeBlock code={javaCode} language="java" />
        </div>

        {/* Page Navigation */}
        <div className="page-nav">
          <Link to="/graph" className="btn btn-outline-light btn-sm">&larr; Graphs</Link>
          <Link to="/complexity" className="btn btn-primary btn-sm">Complexity &rarr;</Link>
        </div>
      </div>
    </section>
  );
}
