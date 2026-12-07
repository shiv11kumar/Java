# Advanced studio

[Course home](../README.md)

## Quorum and version conflicts

**Investigate**

Read N=3, R=2, W=2 for a fixed replica set. Draw two concurrent writes. Intersecting read/write sets alone do not order concurrent writes or make a sloppy quorum linearizable.

*Hinglish.* Teen fixed replicas mein R=2 aur W=2 ka overlap banao. Do concurrent writes ka winner sirf overlap se decide nahi hota.

**Submit**

Draw both read results and state how a client resolves siblings.

*Hinglish.* Dono read results aur sibling conflict resolve karne ka rule dikhao.

[DeCandia et al. · Dynamo, SOSP 2007](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf) · [Ongaro and Ousterhout · Raft](https://raft.github.io/)

## Clocks and causal histories

**Investigate**

Two offline devices edit a cart. Wall-clock timestamps can disagree with causality. Version vectors can distinguish an ancestor from concurrent versions.

*Hinglish.* Do offline devices cart badalte hain. Clock ka time causal order ki guarantee nahi deta. Version vectors mein alag histories pehchano.

**Submit**

For [2,1], [2,2] and [1,3], identify domination and concurrency; explain whether add and remove commute.

*Hinglish.* Teen vectors mein dominating aur concurrent pair nikaalo. Add aur remove ka order badalne par result dekho.

[DeCandia et al. · Dynamo, SOSP 2007](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf) · [MIT · Distributed Systems readings and labs](https://pdos.csail.mit.edu/6.824/schedule.html)

## Coordinating writes across services

**Investigate**

Compare two-phase commit with a saga for payment authorization and inventory. Trace a prepared participant waiting for a coordinator versus an explicit void operation after a failed reservation.

*Hinglish.* 2PC mein prepared participant coordinator ka wait kar sakta hai. Saga mein reservation fail ho toh payment ko void karne ka alag kaam hota hai.

**Submit**

Make a failure matrix with user-visible state, blocked resources and the recovery owner.

*Hinglish.* Failure matrix mein visible state, blocked resource aur recovery owner likho.

[Chris Richardson · Saga](https://microservices.io/patterns/data/saga.html) · [MIT · Distributed Systems readings and labs](https://pdos.csail.mit.edu/6.824/schedule.html)

## Storage engines and selective reads

**Investigate**

A B-tree supports ordered lookup and range scans. An LSM design batches writes and moves work into compaction. A Bloom filter can skip some absent-key reads, with false positives.

*Hinglish.* B-tree range scan mein kaam aata hai. LSM write ko batch karta hai aur baad mein compaction hota hai. Bloom filter kabhi absent key ko possible bol sakta hai.

**Submit**

Draw the disk-read path for a present and an absent key. Compare read, write and space amplification for the same workload.

*Hinglish.* Present aur absent key ka path draw karo. Same workload par read, write aur space amplification compare karo.

[PostgreSQL · Multicolumn indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html) · [RocksDB project · Storage engine overview](https://github.com/meta/rocksdb/wiki/RocksDB-Overview) · [RocksDB project · Bloom filters](https://github.com/meta/rocksdb/wiki/RocksDB-Bloom-Filter)

## Recovery after a region split

**Investigate**

Read GitHub's incident timeline. Split data freshness, write safety and backlog drainage into separate problems.

*Hinglish.* GitHub incident mein freshness, safe writes aur queued kaam ko alag problems ki tarah dekho.

**Submit**

Choose RPO and RTO targets for the booking exercise. Mark measured versus assumed timings and describe a failback rehearsal.

*Hinglish.* Booking ke RPO aur RTO chuno. Measured aur assumed waqt mark karo aur failback rehearsal likho.

[GitHub Engineering · October 21 incident analysis](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/) · [PostgreSQL · Point-in-time recovery](https://www.postgresql.org/docs/current/continuous-archiving.html) · [Google SRE Workbook · Implementing SLOs](https://sre.google/workbook/implementing-slos/)

## Cost and isolation at scale

**Investigate**

Under an assumed 30-day month, 100 GB/day retained for 30 days needs 3 TB logical at steady state. Three total copies use 9 TB before overhead. A tenant with 60% of writes may be the limiting resource.

*Hinglish.* 30 din retention aur 100 GB/day par 3 TB logical data hoga. Teen copies 9 TB, overhead alag. Ek tenant 60 pratishat writes de toh hot shard dekhna hoga.

**Submit**

Price GB-month, requests and egress independently using stated hypothetical rates; decide a per-tenant quota and degradation policy.

*Hinglish.* GB-month, requests aur egress ka alag hisaab do. Har tenant ki quota aur overload policy tay karo.

[AWS · Well-Architected](https://aws.amazon.com/architecture/well-architected/) · [DeCandia et al. · Dynamo, SOSP 2007](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf)
