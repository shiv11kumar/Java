# DSA for backend design

## Queue and heap

```mermaid
flowchart TD
 A["Incoming jobs"] --> B["FIFO queue"]
 A --> C["Priority heap"]
 B --> D["Oldest job"]
 C --> E["Highest priority job"]
```

**Outcome.** Choose a structure from the access pattern, trace an algorithm and explain time and auxiliary-space complexity.

## Complexity and assumptions

Big-O describes an asymptotic upper bound, not exact milliseconds. A loop scanning n items once takes O(n) time and O(1) extra space. Two nested full scans take O(n²). Doubling n from 100 to 200 changes illustrative n² work from 10,000 to 40,000.

**Hinglish.** Big-O batata hai input badhne par kaam kaise badhta hai. Network, hardware aur actual data bhi latency decide karte hain. Complexity ke saath measurement bhi zaroori hai.

## Arrays, lists and maps

Arrays provide O(1) indexed access. Inserting in the middle shifts elements O(n). A linked list can update a known node in O(1), while finding it takes O(n). A hash map typically gives expected O(1) lookup with well-distributed keys.

**Worked example, Two Sum.** For [2, 7, 11, 15], target 9, look up target minus current in a map of previously seen values. At index 1, 9 - 7 = 2 and index 0 is available. Check before insert so an element cannot use the same index twice.

    static int[] twoSum(int[] a, int target) {
        java.util.Map<Long, Integer> seen = new java.util.HashMap<>();
        for (int i = 0; i < a.length; i++) {
            long complement = (long) target - a[i];
            Integer previous = seen.get(complement);
            if (previous != null) return new int[]{previous, i};
            seen.putIfAbsent((long) a[i], i);
        }
        throw new IllegalArgumentException("No pair");
    }

Expected O(n) time and O(n) extra space. Casting before subtraction avoids integer overflow. Test [3,3] target 6, [-1,4] target 3, [2,7] target 9, no pair and extreme integers.

## Stack, queue and heap

Stack is last-in-first-out. Use it for depth-first traversal or undo history. Queue is first-in-first-out. Use it for pending jobs and breadth-first traversal. A min-heap exposes its smallest key. Insertion and removing the head cost O(log n).

**Hinglish.** FIFO queue mein oldest eligible job pehle milegi. Priority queue mein urgent job pehle aayegi. Equal priority ke liye arrival sequence tie-breaker rakho. Busy urgent workload normal jobs ko starve kar sakta hai.

## Trees and graphs

A tree is an acyclic connected graph. A binary search tree follows an ordering invariant. A balanced tree has logarithmic height. An unbalanced tree can become a chain with O(n) search.

A graph models entities and relationships. BFS uses a queue and finds shortest path in edge count for an unweighted graph. DFS uses a stack or recursion. Both traverse in O(V + E) with adjacency lists. Track visited nodes to handle cycles.

**Practice.** Model upload → resize → publish as a directed graph. Draw a cycle and explain why no topological order exists. Run FIFO and priority policies over five jobs. Separately solve the active day's one assigned Java DSA problem and report three edge cases.

[Java collections](https://dev.java/learn/api/collections-framework/) · [PriorityQueue API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html)
