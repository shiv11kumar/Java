# Java foundations and collections

## Java compilation

```mermaid
flowchart LR
 A["Java source"] --> B["Compiler"] --> C["Bytecode"] --> D["JVM"]
```

**Outcomes.** Compile Java, choose collections, define stable equality, use generics and explain immutable values.

## JDK, JVM and bytecode

**English.** The JDK contains development tools including the compiler. The compiler translates source into JVM bytecode. The JVM loads and executes compatible bytecode with runtime libraries. A JRE describes a Java runtime environment. Runtime packaging varies across Java releases and vendors.

**Hinglish.** Source code tum likhte ho. Compiler class bytecode banata hai. JVM bytecode load aur execute karti hai. Same bytecode compatible JVM aur dependencies ke saath alag OS par chal sakta hai.

    public class Hello {
        public static void main(String[] args) {
            System.out.println("Hello, backend");
        }
    }

Run javac Hello.java, java Hello, and javap -c Hello. A syntax error appears at compilation. An uncaught exception appears during execution. Newer-target bytecode on an older JVM can produce UnsupportedClassVersionError.

## Classes, objects and ownership

A class defines structure and behavior. An object is a runtime instance. An interface expresses a contract implemented by classes. Encapsulation keeps state changes behind operations that enforce rules.

**Hinglish.** Class blueprint hai, object us blueprint se bani instance. Booking khud decide kare cancelled booking dobara confirm karna allowed hai ya nahi. Public mutable fields se koi bhi rule bypass kar sakta hai.

    interface PricePolicy {
        long priceInPaise(int minutes);
    }

Composition lets a service receive a PricePolicy. A second policy can be supplied without changing the service contract. Define behavior for zero and invalid duration.

## Collections and choice

| Structure | Property | Example | Typical operation |
|---|---|---|---|
| ArrayList | Ordered, indexed, duplicates allowed | Visit history | Index O(1), append amortized O(1) |
| HashSet | Unique by equality | Facility codes | Expected O(1) add and lookup |
| HashMap | Key to value | Slot ID to booking | Expected O(1) lookup with suitable hashing |
| ArrayDeque | Operations at both ends | FIFO work queue | Amortized O(1) end operations |
| PriorityQueue | Head follows comparator | Earliest deadline | O(log n) insertion/removal |

**Hinglish.** Order important ho toh list, uniqueness ke liye set, lookup ke liye map. FIFO queue mein pehle aaya pehle nikla. Priority queue mein comparator decide karta hai. HashMap ki iteration order ka promise assume mat karo.

## Equality, hashCode and keys

Equal objects must have equal hash codes. Equal hash codes do not prove equality. Mutating key fields used by equality after insertion can break lookup. A record generates value-based equality from components and is shallowly immutable.

    record SlotKey(String tenant, String slot) {}
    var owners = new java.util.HashMap<SlotKey, String>();
    owners.put(new SlotKey("T1", "S7"), "A");
    System.out.println(owners.get(new SlotKey("T1", "S7"))); // A
    System.out.println(owners.get(new SlotKey("T2", "S7"))); // null

**Hinglish.** Naya object hai par tenant aur slot same hain, toh record equality same hogi. Tenant badalte hi key alag hai. Equality fields stable rakho.

## Generics, exceptions and immutable values

List<String> prevents adding an Integer through that typed reference. List<Integer> is not a subtype of List<Number>. For a producer use ? extends Number to read values as Number. For a consumer use ? super Integer to add integers. These are compile-time type contracts.

A checked exception must be handled or declared. RuntimeException subclasses are unchecked. Validate inputs at boundaries and retain causes when translating failures.

    record Receipt(String currency, java.util.List<String> items) {
        Receipt {
            if (currency == null || currency.isBlank())
                throw new IllegalArgumentException("currency required");
            items = java.util.List.copyOf(items);
        }
    }

List.copyOf protects the list structure. Mutable elements also need protection. Money should include currency and a precise unit such as integer minor units.

**Practice.** Test equal keys, different tenants and an absent key. Pass a mutable list into Receipt, mutate the original and check the receipt. Explain why a mutable element needs further copying.

[Java learning](https://dev.java/learn/) · [Records](https://docs.oracle.com/en/java/javase/21/language/records.html) · [Collections](https://dev.java/learn/api/collections-framework/)
