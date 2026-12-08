# Concurrency and shared state

## Two callers and one atomic claim

```mermaid
flowchart TD
 A["Thread A"] --> C["Shared atomic map"]
 B["Thread B"] --> C
 C --> D["One owner"]
```

**Outcome.** Explain a race, choose an atomic operation or lock, and state the boundary of its guarantee.

## Process, thread and race

A process has its own address space. Threads in a process share heap objects while having their own stacks. A race occurs when an outcome depends on an uncontrolled ordering.

    Thread A reads FREE
    Thread B reads FREE
    Thread A writes A and reports success
    Thread B writes B and reports success

**Hinglish.** Dono threads FREE dekh sakte hain. Dono ka timestamp same ho sakta hai ya alag. Problem read aur write ke beech interleaving hai. Final state mein ek value bachegi, par dono callers ko success mil sakta hai.

## Atomicity, visibility and ordering

Atomicity means an operation behaves indivisibly relative to relevant competing operations. Visibility concerns which writes another thread observes. Happens-before defines ordering and visibility guarantees in Java.

A volatile write can become visible to readers of that variable. The expression count++ still consists of read, increment and write. Use AtomicInteger.incrementAndGet() for an atomic increment or protect the complete invariant with a lock.

    var owners = new java.util.concurrent.ConcurrentHashMap<String, String>();
    String previous = owners.putIfAbsent("T1:S7", "A");
    boolean won = previous == null;

putIfAbsent makes that one map operation atomic. If booking requires several fields and a counter to change together, design a wider critical section or transaction.

## Locks, deadlock and executors

synchronized coordinates callers that use the same monitor. ReentrantLock permits explicit lock and unlock, with try/finally for release. Acquire multiple locks in a consistent order to reduce deadlock risk. Avoid holding locks during slow network calls.

An ExecutorService manages task execution. Bound concurrency to protect dependencies. A CountDownLatch lets test workers wait at a common start gate, instead of guessing timing with sleep.

**Hinglish.** Lock ek shared darwaza hai. Dono threads same lock use karein tabhi rule lagega. Do alag servers ke local locks ek doosre ko nahi dekhte. Shared database constraint distributed write ka arbitration point de sakta hai.

## Practice

Run [SlotRace.java](../labs/README.md). Observe one owner for a shared map. Compare two independent maps. Use ten contenders, check exactly one winner and record actual output. Explain a lock-order cycle. Show why volatile alone cannot make check-then-write atomic.

[Java concurrency](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/package-summary.html) · [AtomicInteger](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/atomic/AtomicInteger.html)
