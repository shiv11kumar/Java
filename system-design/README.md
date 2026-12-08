# System Design Atlas

An English + Roman Hinglish course in **low-level design (LLD)** and **high-level design (HLD)**. Follow one booking from its first Java object through simultaneous requests, database contention, message replay and recovery. Apply the same ideas to parking, chat, short links, tenant onboarding and media jobs.

**Start reading** · [Prerequisite self-check](prerequisites.md) · [Week 01](weeks/01-08.md#week-01--java-values-and-collections) · [Open the offline interactive reader file](index.html)

**To play the animations:** open the index.html file on GitHub, click **Download raw file**, then open the downloaded HTML in a browser. Everything needed for lessons and animation is in that one file. Use **English / Hinglish** at the top. On GitHub itself, the chapters render as Markdown and Mermaid. [Read the static simulation transcripts](labs/transcripts.md).

## Start with one question

**Two buyers request exactly the same slot at the same time. Which guarantee decides the outcome?**

| Design view | English | Hinglish |
|---|---|---|
| Low-level design | Define the types, interfaces, state transitions and invariants inside a module. An atomic claim operation on a shared Java map can select one owner inside one JVM. | Ek module ke andar ka rule banao. Shared Java map par ek atomic claim tay karta hai ki is JVM mein slot ka malik kaun hai. |
| High-level design | Define the components, data owners, communication and failure behavior across the system. Across two servers, enforce the fixed-slot invariant in shared storage and define the client response to a retry. | Do servers ke alag maps hain. Shared DB par tenant-slot ka rule lagao aur lost reply ke baad retry ko kya jawab milega, woh tay karo. |

![Two database sessions request one fixed slot. Watch commit versus rollback.](labs/slot-contention.gif)

*Both sessions may have identical client timestamps. If A commits, B gets no inserted row. If A rolls back, B can commit its own claim. / Timestamps barabar ho sakte hain. Faisla shared key aur transaction ka result karta hai.* [Run it in PostgreSQL](labs/README.md).

## Detailed foundations

[Open category-wise notes for Weeks 01–08](foundations/README.md). The interactive reader also offers a **Foundation notes** section. Use the [Spring booking lab](labs/booking-api/README.md) to run the project and its integration tests.

## The route

| Weeks | Study days | Focus | What you produce |
|---|---|---|---|
| [01–08](weeks/01-08.md) | 001–056 | Java, DSA, concurrency, SQL, HTTP, Spring, testing | A tested request path and an experiment with two competing writers. |
| [09–18](weeks/09-18.md) | 057–126 | OOP, SOLID, UML, design patterns, aggregates and machine coding | A Java domain model, a state diagram and tests that survive a requirement change. |
| [19–24](weeks/19-24.md) | 127–168 | Capacity, protocols, storage, shard keys, caching and messaging | A quantified read/write architecture with freshness and delivery guarantees. |
| [25–29](weeks/25-29.md) | 169–203 | Consensus, transactions, resilience, tenant isolation and operations | A failure trace, an SLO, a migration decision and a recovery experiment. |
| [30–31](weeks/30-31.md) | 204–217 | Eight system design prompts | Short-link, feed, chat and media sketches; defense of two among payment, ticketing, nearby search and distributed jobs. |
| [32–36](weeks/32-36.md) | 218–252 | Fixed-slot booking capstone and interview defense | A portfolio with code, diagrams, load evidence, a restore report and four scored mock rounds. |

**Pace.** Six sessions of 100–120 minutes plus a 60–75 minute review is about 11–13¼ hours per unit. At seven approved study days per week, 36 units take about eight to nine months. At five approved study days per week, allow about 51 weeks plus revisions. Treat Week 26 as a six-month checkpoint on the seven-day rhythm. / Ye study units hain. PASS late mile toh usi din ki revision karo.

**Daily practice.** Spend roughly 20–25 min on a definition and its diagram, 40–50 min building or testing, 30–35 min on the assigned Java DSA problem and 10 min recording evidence. For the lighter review day, use 25–30 min for recall and a design defense, 30–35 min for one DSA task and 5–10 min for evidence. Previewing a week in the reader is for navigation.

**First study session.** Follow the repository’s [Day 001 assignment](../curriculum/days/day-001.md): compile a small Java program, inspect its bytecode, and solve Two Sum with distinct indices. Submit source, actual output, complexity and at least three DSA edge cases. The [study contract](../STUDY_CONTRACT.md) and [progress log](../progress/PROGRESS.md) govern advancement. This folder supplies the system-design course at weekly granularity.

## Practice by format

| Format | Where to begin |
|---|---|
| Animated experiments | Shared versus separate maps; DB commit versus rollback; cold versus stale cache; message redelivery; Raft majority; transactional outbox; replica freshness. [Transcripts](labs/transcripts.md) |
| Executable exercises | One-JVM contention, an expiring seat hold with boundary tests, and competing PostgreSQL sessions. [Lab steps](labs/README.md) |
| Diagram reading | Read a class diagram, state machine, ER model and lost-response sequence for one booking. [Four design views](workshops/design-views.md) |
| Case studies | Six worked design briefs with API/data choices, concrete traces and a changed requirement. [Casebook](workshops/casebook.md) |
| Advanced topics | Quorums, causal order, 2PC/sagas, B-tree/LSM trade-offs, multi-region recovery and cost. [Advanced studio](workshops/advanced.md) |
| Design review | Capstone acceptance matrix, weekly loop and interview scorecards. [Practice and review](workshops/review.md) |
| Research | [Teaching choices](research.md) and [annotated engineering sources](sources.md) |

## Editing the course

Source content and presentation live in `source/`. Install the reader build dependency with `npm install --prefix source`, then rebuild using `python source/build.py` from this directory. The build needs Python 3.9+, Node.js 20+ and Graphviz `dot`. Reading and playing the downloaded HTML requires only a browser. Diagrams use English engineering labels in both languages. Each lesson pairs those labels with an English explanation and a Roman Hinglish interpretation.
