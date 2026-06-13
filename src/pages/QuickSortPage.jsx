import { Link } from 'react-router-dom';
import SectionHeader from '../components/layout/SectionHeader';
import CodeBlock from '../components/shared/CodeBlock';
import QuickSortViz from '../components/visualizations/QuickSortViz';

const javaCode = `import java.util.Arrays;

public class QuickSort {

    public static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pivotIndex = partition(arr, low, high);
            quickSort(arr, low, pivotIndex - 1);
            quickSort(arr, pivotIndex + 1, high);
        }
    }

    private static int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                swap(arr, i, j);
            }
        }
        swap(arr, i + 1, high);
        return i + 1;
    }

    private static void swap(int[] arr, int a, int b) {
        int temp = arr[a];
        arr[a] = arr[b];
        arr[b] = temp;
    }

    public static void main(String[] args) {
        int[] data = {38, 27, 43, 3, 9, 82, 10};
        System.out.println("Before: " + Arrays.toString(data));
        quickSort(data, 0, data.length - 1);
        System.out.println("After:  " + Arrays.toString(data));
    }
}`;

export default function QuickSortPage() {
  return (
    <section id="quicksort" className="topic-section">
      <SectionHeader title="Quick Sort" subtitle="An efficient, in-place, divide-and-conquer sorting algorithm" bgClass="qs-bg" />
      <div className="container">
        <div className="card">
          <h3>1. What is Quick Sort?</h3>
          <p>Quick Sort is one of the most efficient sorting algorithms. It works by selecting a <strong>pivot</strong> element and <strong>partitioning</strong> the other elements into two sub-arrays: those less than the pivot and those greater. The sub-arrays are then sorted recursively.</p>
          <div className="complexity-table">
            <table className="table table-dark table-striped table-bordered">
              <thead><tr><th>Case</th><th>Time Complexity</th><th>Space Complexity</th></tr></thead>
              <tbody>
                <tr><td>Best</td><td>O(n log n)</td><td>O(log n)</td></tr>
                <tr><td>Average</td><td>O(n log n)</td><td>O(log n)</td></tr>
                <tr><td>Worst</td><td>O(n²)</td><td>O(n)</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h3>2. How It Works — Step by Step</h3>
          <div className="steps">
            {[
              { num: '1', title: 'Choose a Pivot', desc: 'Select an element as the pivot. We use the last element.' },
              { num: '2', title: 'Partition', desc: 'Rearrange so all smaller elements come before the pivot, all greater come after.' },
              { num: '3', title: 'Recurse', desc: 'Recursively apply to the sub-arrays before and after the pivot.' },
              { num: '4', title: 'Base Case', desc: 'When a sub-array has zero or one element, it is already sorted.' },
            ].map(s => (
              <div className="step" key={s.num}>
                <div className="step-num">{s.num}</div>
                <div className="step-content"><h4>{s.title}</h4><p>{s.desc}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>3. Partition Algorithm in Detail</h3>
          <p>The partition function is the heart of Quick Sort. Here's how the Lomuto partition scheme works:</p>
          <div className="steps">
            {[
              { num: 'a', desc: 'Set pivot = arr[high] (last element) and i = low - 1.' },
              { num: 'b', desc: 'Iterate j from low to high - 1. If arr[j] <= pivot, increment i and swap arr[i] with arr[j].' },
              { num: 'c', desc: 'After the loop, swap arr[i + 1] with arr[high] (place pivot in correct position).' },
              { num: 'd', desc: 'Return i + 1 as the partition index.' },
            ].map(s => (
              <div className="step" key={s.num}>
                <div className="step-num">{s.num}</div>
                <div className="step-content"><p>{s.desc}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>4. Interactive Visualization</h3>
          <p>Watch Quick Sort in action. Click <strong>Step</strong> to advance one operation, or <strong>Auto Play</strong> to animate continuously.</p>
          <QuickSortViz />
        </div>

        <div className="card">
          <h3>5. Java 21 Implementation</h3>
          <CodeBlock code={javaCode} language="java" />
        </div>

        <div className="card">
          <h3>6. Pivot Selection Strategies</h3>
          <div className="two-col">
            <div className="col-card"><h4>Last Element (Lomuto)</h4><p>Simple to implement. Can degrade to O(n²) on already-sorted arrays.</p></div>
            <div className="col-card"><h4>Random Pivot</h4><p>Randomly choose an index and swap with high before partitioning. Avoids worst-case on fixed patterns.</p></div>
            <div className="col-card"><h4>Median-of-Three</h4><p>Take the median of arr[low], arr[mid], and arr[high]. Balances partitions better.</p></div>
            <div className="col-card"><h4>Hoare Partition</h4><p>Uses two pointers moving toward each other. Fewer swaps on average.</p></div>
          </div>
        </div>

        <div className="page-nav">
          <Link to="/" className="btn btn-outline-light btn-sm">&larr; Home</Link>
          <Link to="/graph" className="btn btn-primary btn-sm">Graphs &rarr;</Link>
        </div>
      </div>
    </section>
  );
}
