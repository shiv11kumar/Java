# Two buyers, one fixed slot

## Lab A · One Java process

With JDK 21 or later, run `java SlotRace.java` from this directory. Both workers wait at a start latch and may be scheduled in either order. Expect one winner and one stored owner. Two independent maps then both accept the same key. The latch creates contention without depending on wall-clock resolution.

**Hinglish.** Dono threads ko ek line par ready karo. Kaun pehle schedule hua yeh badal sakta hai, par shared map mein owner ek hi rehna chahiye. Do process ke do maps mein yeh rule toot jaata hai.

## Lab B · Two real PostgreSQL sessions

Use a dedicated practice database and two psql terminals connected to that database. From this directory run `psql -d YOUR_LAB_DATABASE -f slot-schema.sql` once. Choose a fresh slot such as S7a for each trial. Substitute the same slot in both sessions. Default PostgreSQL Read Committed isolation is assumed.

**1. Session A** opens a transaction and leaves it open.

```sql
BEGIN;
INSERT INTO design_lab.slot_claim VALUES ('demo','S7a','A') RETURNING buyer;
```

**2. Session B** issues its own claim while A is still open. This command waits.

```sql
BEGIN;
INSERT INTO design_lab.slot_claim VALUES ('demo','S7a','B')
ON CONFLICT (tenant_id,slot_id) DO NOTHING RETURNING buyer;
```

**3. Session A** runs `COMMIT;`. B's insert now finishes with zero rows. In B run `COMMIT;`. In either terminal inspect the durable result.

```sql
SELECT tenant_id, slot_id, buyer FROM design_lab.slot_claim
WHERE tenant_id='demo' AND slot_id='S7a';
```

**4. Change one event.** Repeat with fresh slot S7b. Run `ROLLBACK;` in A at step 3. B now returns B, and B's commit makes that the lasting owner. Try a different tenant with the same slot ID and predict the result.

**Hinglish.** A ne commit kiya toh B ko zero rows milti hain. A ne rollback kiya toh B ko mauka milta hai. Dono requests ka timestamp bilkul same ho, phir bhi faisla shared unique key se hota hai. Do sessions ko real concurrency dikhane ke liye alag terminals mein rakho.

**Evidence to save.** Both sessions' outputs, the final row for each trial and a sentence describing the uniqueness boundary. This lab covers fixed pre-created slot identities. Model variable-length overlaps with an explicit range constraint or a scheduling rule in a later design.

[PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · [Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)

## Lab C · A deadline is a business rule

Run `java SeatHold.java` with JDK 21+. This self-contained machine-coding example uses a supplied time value, a single shared Seat object and synchronized transitions. A hold belongs to one buyer. Confirming one nanosecond before expiry succeeds; exactly at expiry and one nanosecond after, the old hold expires and the slot can be held again. Tests also cover the wrong buyer and reopening after expiry.

**Hinglish.** Fake time se cutoff ko bilkul exact test karo. Agar expiry tak sale confirm nahi hui toh naya buyer hold kar sakta hai. Production mein current time trusted service se aayega. Multiple servers ke liye transition ko shared storage mein atomic banana hoga.

**Change request.** Add owner-only cancellation. Write a test for a delayed cancellation arriving after another buyer has taken the reopened seat. Decide whether a hold ID or version is necessary.
