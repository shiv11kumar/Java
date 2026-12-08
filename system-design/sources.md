# Annotated reading list

[Course home](README.md) · [Research and teaching choices](research.md)

- [Dev.java · Language and collections](https://dev.java/learn/) — Start with language basics, objects and collections. Choose one key and one collection for Week 1.

- [Oracle · Record classes](https://docs.oracle.com/en/java/javase/21/language/records.html) — Read the record class members section. Test what happens when a component refers to mutable data.

- [Oracle · java.util.concurrent](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/package-summary.html) — Read the synchronization and memory-consistency sections, then identify what a start latch guarantees.

- [Spring · Building a REST service](https://spring.io/guides/gs/rest-service/) — Trace a request through the controller and extend the example with a service boundary.

- [JUnit · User guide](https://docs.junit.org/6.1.3/overview.html) — Use the writing-tests guide to express an input table as parameterized tests.

- [IETF · RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) — Read section 9.2.2 and distinguish method semantics from application-level replay keys.

- [PostgreSQL · Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) — Study unique, primary and exclusion constraints. Decide whether fixed slots or overlapping intervals must be protected.

- [PostgreSQL · Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html) — Read the Read Committed treatment of conflicting writers, then predict the losing session's result.

- [PostgreSQL · Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) — Compare estimated rows with actual rows and observe the chosen access path.

- [PostgreSQL · Multicolumn indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html) — Design an index for one equality predicate followed by a range predicate.

- [Martin Fowler · Repository](https://martinfowler.com/eaaCatalog/repository.html) — Choose the operations the domain needs from a storage interface.

- [Refactoring.Guru · Pattern catalog](https://refactoring.guru/design-patterns/catalog) — Look up Factory Method, Adapter, Decorator and State after an initial design attempt.

- [Refactoring.Guru · Strategy](https://refactoring.guru/design-patterns/strategy) — Compare policy substitution with adding conditionals at the caller.

- [Simon Brown · C4 diagrams](https://c4model.com/diagrams) — Choose a context view for users and dependencies, a container view for deployable applications and data stores.

- [AWS · Caching practices](https://aws.amazon.com/caching/best-practices/) — Compare lazy loading, invalidation and TTL for a public-read path.

- [Apache Kafka · Design](https://kafka.apache.org/41/design/design/) — Find message delivery semantics, consumer position and log compaction. Define the effect boundary for replay.

- [Chris Richardson · Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html) — Follow a relay crash after publication. Identify why a consumer can see duplicates.

- [AWS Builders’ Library · Safe retries](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Follow the discussion of client request identifiers and same ID with different intent.

- [AWS Builders’ Library · Timeouts and jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — Estimate nested retry amplification and decide which layer owns the retry budget.

- [Ongaro and Ousterhout · Raft](https://raft.github.io/) — Read paper sections 5.1–5.4. Trace a term, majority and log commitment in a five-voter group.

- [DeCandia et al. · Dynamo, SOSP 2007](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf) — Read sections 4.2–4.6 on partitioning, replication and versioning. Compare the workload assumptions with booking.

- [Chris Richardson · Saga](https://microservices.io/patterns/data/saga.html) — Identify a compensation and what users see before it finishes.

- [OpenTelemetry · Signals](https://opentelemetry.io/docs/concepts/signals/) — Choose a metric for aggregate health and a trace for one slow request.

- [Google SRE Workbook · Implementing SLOs](https://sre.google/workbook/implementing-slos/) — Define eligible and good events, a window and a target before calculating the error budget.

- [Martin Fowler · Parallel Change](https://martinfowler.com/bliki/ParallelChange.html) — Apply expand, migrate and contract to one schema change with two live app versions.

- [OWASP · Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — Identify each resource check and test a same-ID, different-tenant lookup.

- [PostgreSQL · Row security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) — Check default policy behavior and the relationship between table ownership and enforcement.

- [PostgreSQL · Point-in-time recovery](https://www.postgresql.org/docs/current/continuous-archiving.html) — Connect the base backup, WAL archive and recovery target to an isolated restore exercise.

- [Grafana k6 · Thresholds](https://grafana.com/docs/k6/latest/using-k6/thresholds/) — Turn a latency target and an allowed error rate into two separate checks.

- [AWS · Well-Architected](https://aws.amazon.com/architecture/well-architected/) — Review reliability, operational excellence, security, performance, cost and sustainability as distinct trade-offs.

- [GitHub Engineering · October 21 incident analysis](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/) — Trace a network split from database topology through backlog and recovery. Separate integrity from freshness.

- [Martin Kleppmann · Distributed locking](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html) — Trace a delayed write and the destination's fencing-token check.

- [MDN · Server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) — Inspect event IDs and reconnect behavior for a progress screen.

- [MIT · Distributed Systems readings and labs](https://pdos.csail.mit.edu/6.824/schedule.html) — Use the Raft and key/value readings for a second pass after Week 25.

- [AlgoMaster · System Design course overview](https://algomaster.io/learn/system-design/course-introduction) — Public scope benchmark for networking, storage, messaging and distributed systems.

- [AlgoMaster · LLD roadmap](https://algomaster.io/learn/lld/course-roadmap) — Public scope benchmark for modeling, design principles and patterns.

- [IES practice guide · Organizing instruction and study](https://ies.ed.gov/ncee/wwc/PracticeGuide/1) — Use a worked example before independent problems; pair diagrams with verbal explanations and retrieve ideas later.

- [W3C WAI · Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) — Give moving explanations manual controls and readable static states.

- [GitHub Docs · Creating diagrams](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) — Use fenced Mermaid diagrams in the repository's Markdown reader.

- [RocksDB project · Storage engine overview](https://github.com/meta/rocksdb/wiki/RocksDB-Overview) — Trace a write from memory to sorted files and identify compaction costs.

- [RocksDB project · Bloom filters](https://github.com/meta/rocksdb/wiki/RocksDB-Bloom-Filter) — Trace an absent key, a false positive and an avoided file read.
