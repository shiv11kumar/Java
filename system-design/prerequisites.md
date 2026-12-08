# Prerequisite checks

[Course home](README.md)

Start with Weeks 1–8 as a beginner. Use these checks for extra practice. The Java project’s assignment review determines progression.

## Java & terminal

**Learn**

JDK, source, bytecode, classes, interfaces, generics, exceptions, equality and immutable values.

*Hinglish.* JDK se compile/run karo. Object ki identity aur value ki equality ka farq samjho.

**Show it**

Compile Hello.java, inspect javap -c Hello, and retrieve a value using a newly constructed equal record key.

*Hinglish.* Hello compile karo, bytecode dekho aur nayi equal key se purani value nikaalo.

Practice in week 1–2. [Dev.java · Language and collections](https://dev.java/learn/) · [Oracle · Record classes](https://docs.oracle.com/en/java/javase/21/language/records.html)

## DSA & Big-O

**Learn**

Arrays, hash maps, stacks, queues, heaps, trees and graphs. Choose a data structure from the operations you need.

*Hinglish.* Operations dekho: lookup, FIFO, priority ya dependency. Phir structure chuno.

**Show it**

Trace a queue and heap on five jobs. Solve Day 001 Two Sum with distinct indices and three edge cases.

*Hinglish.* Paanch jobs queue aur heap mein trace karo. Two Sum mein same index do baar use mat karo.

Practice in week 1–3. [Dev.java · Language and collections](https://dev.java/learn/)

## OS & concurrency

**Learn**

Processes, threads, shared memory, file descriptors, visibility, atomicity, locks and deadlocks.

*Hinglish.* Ek process ka heap doosre process se alag hota hai. Shared write ke liye coordination chahiye.

**Show it**

Explain why two processes cannot share an ordinary Java lock; force two threads to contend using a latch.

*Hinglish.* Do process ek normal Java lock kyun share nahi karte samjhao. Latch se do threads ko takraao.

Practice in week 4. [Oracle · java.util.concurrent](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/package-summary.html)

## Relational data

**Learn**

Tables, joins, nullability, foreign and composite keys, indexes, transactions and isolation.

*Hinglish.* Data ka relation banao, phir galat row ko DB mein hi roko. Index aur transaction ka kaam alag hai.

**Show it**

Join tenants to slots including tenants with zero slots. Make a duplicate tenant-slot key fail in two sessions.

*Hinglish.* Zero slots wale tenants bhi result mein lao. Do sessions mein duplicate tenant-slot rok kar dikhao.

Practice in week 5, 21. [PostgreSQL · Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · [PostgreSQL · Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html)

## Networks & Git

**Learn**

DNS, TCP/IP, TLS, HTTP, status codes, ports and timeouts. Know how to commit and inspect a diff.

*Hinglish.* Request ka safar trace karo aur apna experiment Git diff se samjhao.

**Show it**

Explain a connect timeout versus HTTP 409. Capture one request and commit the observed output with your code.

*Hinglish.* Connect timeout aur 409 ka farq batao. Ek request ka output code ke saath commit karo.

Practice in week 6. [IETF · RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2)

## Spring & testing

**Learn**

Dependency injection, controller, service, repository, DTO, JUnit, test doubles and integration tests.

*Hinglish.* Object ki dependency bahar se do. Rule ka unit test aur DB ki guarantee ka integration test banao.

**Show it**

Run one endpoint, test invalid input, then demonstrate one real persistence constraint. A fake repository is enough for the service-only test.

*Hinglish.* Ek endpoint chalao. Invalid input aur real DB constraint dono ka evidence dikhao.

Practice in week 7–8. [Spring · Building a REST service](https://spring.io/guides/gs/rest-service/) · [JUnit · User guide](https://docs.junit.org/6.1.3/overview.html)

## Estimation & units

**Learn**

Rates, percentiles, ratios and storage units. Label every assumption and the interval it covers.

*Hinglish.* Average aur peak alag rakho. Bytes, bits, seconds aur din convert karna aana chahiye.

**Show it**

Convert 864,000 daily reads to 10/s average. With 12× peak and 2 kB per reply, show the 240 kB/s payload calculation.

*Hinglish.* Roz ke reads se average aur peak nikaalo. Short-link response ka bandwidth apne haath se gino.

Practice in week 19. [Grafana k6 · Thresholds](https://grafana.com/docs/k6/latest/using-k6/thresholds/) · [Google SRE Workbook · Implementing SLOs](https://sre.google/workbook/implementing-slos/)
