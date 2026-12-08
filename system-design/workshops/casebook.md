# Six design briefs

[Course home](../README.md) · [Four design diagrams](design-views.md)

## Parking exit

Weeks 09, 10, 18

**Scope**

A vehicle can hold one active ticket. Return a stable receipt for a repeated exit. Scope pricing to a single currency.

*Hinglish.* Ek gaadi ka ek active ticket. Exit retry par wahi receipt mile. Price ek currency mein rakho.

**Contract**

close(ticketId, at) returns Receipt or InvalidExit. Ticket owns OPEN/CLOSED; FeePolicy quotes using recorded entry and exit instants.

*Hinglish.* Ticket apni state rakhe. FeePolicy recorded time se amount de. Caller ko receipt ya InvalidExit mile.

**Worked trace**

For entry 09:00 and exit 10:01, a tariff of 20 units per started hour charges 40. Store the receipt with the close transition; a retry after a tariff change reads the original.

*Hinglish.* 09:00 se 10:01 par do started hours hue, toh 40 units. Receipt close ke saath save hui toh tariff badalne par bhi wahi bill milega.

**Change request**

Add a grace period and a lost-ticket rule. Show which classes change, how an already-issued receipt behaves, and why close twice cannot charge twice.

*Hinglish.* Grace period aur lost-ticket rule jodo. Purani receipt aur repeat exit ke test se proof do.

[Refactoring.Guru · Strategy](https://refactoring.guru/design-patterns/strategy) · [Martin Fowler · Repository](https://martinfowler.com/eaaCatalog/repository.html)

## Short-link redirects

Weeks 19, 20, 23

**Scope**

Create stable aliases and serve public redirects. Assume 864,000 reads/day, a 12× busy interval and editable destinations.

*Hinglish.* Stable alias banao aur public redirect do. Roz 8.64 lakh reads, peak 12× aur destination editable hai.

**Contract**

POST /links creates an alias with a unique key. GET /r/{alias} can return 302 with an explicit cache policy. Store alias, destination, owner and version.

*Hinglish.* Alias unique key ke saath save karo. GET par 302 aur clear cache policy do. Version se update track karo.

**Worked trace**

At 120 peak reads/s and an assumed 90% hit rate, about 12 reads/s reach storage in steady state. Cache outage can send all 120/s. Retry alias collisions at creation.

*Hinglish.* 120 peak reads/s mein 90 pratishat hit ho toh DB par lagbhag 12/s. Cache band hua toh 120/s aa sakte hain. Alias collision par nayi key lo.

**Change request**

Change a destination just after a cache fill. Choose a staleness target and test it. Account for browser caches when revocation must take effect quickly.

*Hinglish.* Fill ke turant baad destination badlo. Staleness limit test karo. Fast revocation mein browser ki cache bhi gino.

[IETF · RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) · [AWS · Caching practices](https://aws.amazon.com/caching/best-practices/) · [PostgreSQL · Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)

## Room chat

Weeks 24, 30

**Scope**

A sender sees acknowledgements; a disconnected member can resume. Define ordering within one room and allow gaps in allocated sequence numbers.

*Hinglish.* Sender ko ack mile aur disconnected member wapas padh sake. Ordering ek room tak rakho. Sequence mein gaps allowed hain.

**Contract**

POST /rooms/{id}/messages takes a client message ID. Store room_id, ordered room sequence and body; enforce uniqueness for sender retries. Resume after a durable cursor.

*Hinglish.* Client message ID retry pe same rahe. Room sequence aur body store karo. Reconnect par saved cursor ke aage padhna hai.

**Worked trace**

Three messages in room R have committed sequences 8, 9, 10. A client last saw 8. Fetch 9 and 10 in order; overlap live delivery with catch-up and deduplicate by ID.

*Hinglish.* Client ke paas 8 tak hai. History se 9 aur 10 lo. Catch-up aur live overlap mein ID se duplicate hatao.

**Change request**

Explain how sequence assignment and visibility stay consistent under concurrent writers. A hot room makes the ordering owner a bottleneck. Choose an explicit growth limit.

*Hinglish.* Concurrent writers mein sequence aur visibility ka rule samjhao. Ek bahut busy room ke ordering owner ki limit batao.

[Apache Kafka · Design](https://kafka.apache.org/41/design/design/) · [DeCandia et al. · Dynamo, SOSP 2007](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf)

## Multi-tenant onboarding

Weeks 14, 27, 28

**Scope**

An operator submits a facility for manual approval. Only its tenant can see the application; an authorized reviewer can approve once.

*Hinglish.* Operator facility ka form de. Sirf sahi tenant use dekh sake aur authorized reviewer ek baar approve kare.

**Contract**

POST /facilities creates DRAFT; submit changes to PENDING. Approval uses tenant + ID + expected version. Record actor and transition in the same transaction.

*Hinglish.* DRAFT se PENDING aur phir approval. Tenant, ID aur expected version se update karo. Actor aur transition saath save karo.

**Worked trace**

Two reviewers load version 4. A conditional update from PENDING at version 4 affects one row for the winner; the second must reload. Tenant-scoped list and detail queries agree.

*Hinglish.* Dono reviewers ne version 4 dekha. Condition wali update ek ko milti hai. Doosra current row dobara padhe. List aur detail ka tenant scope same ho.

**Change request**

Test overlapping local IDs across two synthetic tenants, a stale approval and an already-approved retry. Draw the audit trail and check it with the application role.

*Hinglish.* Do tenants mein same local ID, stale approval aur retry test karo. Audit trail ko app role se verify karo.

[OWASP · Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · [PostgreSQL · Row security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) · [PostgreSQL · Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html)

## Media processing

Weeks 22, 24, 30

**Scope**

Accept a large upload, generate two renditions and expose progress. An unfinished rendition must never appear as ready.

*Hinglish.* Bada upload lo, do output sizes banao aur progress dikhao. Adhoora output ready kabhi na dikhe.

**Contract**

Upload bytes under an object key. POST /jobs references a verified upload. Persist (asset, rendition, version) as a unique work identity and a status record.

*Hinglish.* Bytes object key par rakho. Job mein verified upload ka reference do. Asset, rendition aur version milkar kaam ki identity bante hain.

**Worked trace**

With 5 jobs/s and 2 workers each finishing 2 jobs/s, backlog grows 1/s. A third identical worker gives 1/s spare capacity at that rate if no other resource saturates.

*Hinglish.* 5 jobs/s aati hain. Do workers milkar 4/s karte hain, toh backlog 1/s badhta hai. Teesra worker ho toh 1/s extra bachega, jab tak koi aur limit na aaye.

**Change request**

Crash after bytes are written but before READY commits. Use deterministic output keys and an integrity check before recording completion. Measure age of oldest waiting job.

*Hinglish.* Bytes save ke baad READY se pehle crash karo. Stable output key aur integrity check se resume karo. Sabse purani job ka wait naapna hai.

[Chris Richardson · Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html) · [Apache Kafka · Design](https://kafka.apache.org/41/design/design/) · [OpenTelemetry · Signals](https://opentelemetry.io/docs/concepts/signals/)

## Fixed-slot appointment platform

Weeks 32–36

**Scope**

One active claim per (tenant, slot), stable replay of the same intent and eventual delivery of notifications. Specify how long replay records survive.

*Hinglish.* Har tenant-slot par ek active claim. Same intent ko wahi result mile. Notification baad mein pahunch sakti hai. Replay ki duration likho.

**Contract**

POST /bookings with a tenant-scoped request key. In one transaction claim the request key, validate its payload, claim the slot, and store response plus outbox on success. Define whether 409 is also saved.

*Hinglish.* Request key ko pehle claim karo. Payload verify karo. Slot, result aur success event ek transaction mein rakho. 409 ko replay karoge ya nahi, contract mein likho.

**Worked trace**

Assume 100,000 successful bookings/day at 600 bytes logical each. That is 60 MB/day and about 21.9 GB/year before indexes, WAL, replicas or backups. Hot-slot contention needs its own test.

*Hinglish.* Roz ek lakh bookings aur 600 bytes par 60 MB/day, ya 21.9 GB/year logical data. Index, replica aur backup alag jodo. Hot slot alag test karo.

**Change request**

Prove one winner, replay after lost reply, rejection of changed intent, tenant isolation and idempotent local consumption. Record RPO/RTO and compare a measured restore with the targets.

*Hinglish.* Ek winner, lost reply ka replay, badla payload reject, tenant isolation aur local consumption ka proof do. Restore ke actual results ko RPO/RTO se compare karo.

[PostgreSQL · Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · [PostgreSQL · Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html) · [Chris Richardson · Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html) · [Google SRE Workbook · Implementing SLOs](https://sre.google/workbook/implementing-slos/) · [PostgreSQL · Point-in-time recovery](https://www.postgresql.org/docs/current/continuous-archiving.html)
