# Simulation transcripts

[Course home](../README.md)

The offline reader animates each trace with step, back, play, pause and replay controls. These static transcripts show the same outcomes.

## Scope of a Java lock / Ek Java lock ki boundary

### Shared map / Ek hi map

1. **Caller A → Map A** · putIfAbsent(S7,A). A asks the shared map to insert S7 only if absent. / A shared map mein S7 khaali ho tabhi entry daalta hai.
2. **Map A → Caller A** · inserted. There was no entry. A owns S7 in this JVM. / Pehle entry nahi thi. Is JVM mein A owner bana.
3. **Caller B → Map A** · putIfAbsent(S7,B). B targets the same map, even though both callers were ready together. / B bhi usi map mein gaya, chahe dono callers saath ready the.
4. **Map A → Caller B** · existing owner A. B receives the existing owner. One mapping exists. / B ko purana owner A mila. Sirf ek mapping hai.

### Separate maps / Alag JVM maps

1. **Caller A → Map A** · putIfAbsent(S7,A). A inserts into the map on server 1. / A server 1 ke map mein entry daalta hai.
2. **Caller B → Map B** · putIfAbsent(S7,B). B inserts into the independent map on server 2. / B server 2 ke alag map mein entry daalta hai.
3. **Map A → Caller A** · accepted A. Server 1 reports that A won. / Server 1 ne A ko winner bataya.
4. **Map B → Caller B** · accepted B. Server 2 also reports success. Local atomicity leaves two claims across servers. / Server 2 ne B ko bhi winner bola. Dono servers mila kar do claims ho gaye.

## Two sessions, one slot / Do sessions, ek slot

### A commits / A commit karta hai

1. **Session A → Unique index** · INSERT A. A inserts tenant T, slot S7 in an open transaction. / A khuli transaction mein T ka S7 insert karta hai.
2. **Session B → Unique index** · INSERT B waits. B targets the same unique key. The database waits for A's outcome. / B bhi wahi key maangta hai. DB A ke transaction ke result tak wait karta hai.
3. **Session A → Unique index** · COMMIT A. A's claim becomes durable at commit under the lab's ordinary commit settings. / A ke commit hone par uska claim save ho gaya.
4. **Unique index → Session B** · zero rows. B's ON CONFLICT DO NOTHING returns no row. The API can report a conflict. / B ko zero rows mili. API slot occupied bata sakti hai.

### A rolls back / A rollback karta hai

1. **Session A → Unique index** · INSERT A. A's tentative insert holds the competing key. / A ki tentative entry ke kaaran doosri request rukti hai.
2. **Session B → Unique index** · INSERT B waits. B waits on the same tenant and slot. / B same tenant aur slot ke liye wait kar raha hai.
3. **Session A → Unique index** · ROLLBACK A. A abandons the transaction, removing its tentative row. / A rollback karta hai. Uski row hat jaati hai.
4. **Unique index → Session B** · B may insert. B's insert returns its row. B must commit to keep it. Equal wall-clock times do not pick the winner. / B ki row return hui. Use commit karne par claim bachega. Clock dono ki same ho sakti hai.

## Cache-aside and freshness / Cache mein purana jawab

### Cold then warm / Pehle miss phir hit

1. **Reader → Cache** · GET S7. The reader looks up S7. This cache starts empty. / Reader S7 maangta hai. Cache abhi khaali hai.
2. **Reader → Primary** · read after miss. The application reads FREE from the primary after the miss. / Miss ke baad app ko primary se FREE milta hai.
3. **Reader → Cache** · fill FREE. The application caches FREE with a finite lifetime. / App FREE ko expiry ke saath cache karti hai.
4. **Cache → Reader** · warm hit. A later read returns FREE from cache with no database read. / Agli read ko FREE seedha cache se milta hai.

### Stale availability / Purani availability

1. **Reader → Cache** · cache FREE. A prior read has cached FREE. / Pehle ki read ne FREE cache kar rakha hai.
2. **Buyer → Primary** · reserve S7. A buyer commits the claim. Invalidation has not reached the cache. / Buyer ka claim commit hua. Cache ko abhi update nahi mila.
3. **Cache → Reader** · still FREE. The next reader sees a stale green badge. / Agla reader purana green badge dekhta hai.
4. **Reader → Primary** · reserve: conflict. The primary already owns the claim. The new reservation fails safely. / Primary mein slot liya ja chuka hai. Nayi reservation reject hoti hai.

## Message redelivery / Ek event dobara aaya

### Acknowledged / Ack mil gayi

1. **Broker → Worker** · deliver E7. The broker delivers event E7 with delta +1. / Broker E7 bhejta hai, jis se count 1 badhega.
2. **Worker → Inbox + total** · E7 and +1. The worker records E7 and increments the local count atomically. / Worker E7 aur count ka update saath commit karta hai.
3. **Worker → Broker** · ack. Acknowledgement advances this consumer's progress. The local count is 1. / Ack se is consumer ki progress badhti hai. Local count 1 hai.

### Lost acknowledgement / Ack kho gayi

1. **Broker → Worker** · deliver E7. The worker receives E7 for the first time. / Worker ko pehli baar E7 milta hai.
2. **Worker → Inbox + total** · E7 and +1. Inbox and local total commit together. The worker stops before acknowledgement. / Inbox aur total saath commit hue. Ack se pehle worker ruk gaya.
3. **Broker → Worker** · deliver E7 again. The broker redelivers to a recovered worker. / Broker recovered worker ko E7 dobara bhejta hai.
4. **Worker → Inbox + total** · E7 exists: skip. The unique inbox ID suppresses the repeated local increment. An external email has a separate guarantee. / Inbox mein E7 pehle se hai. Count 1 hi rehta hai. External email ka rule alag hai.
5. **Worker → Broker** · ack replay. The replay is acknowledged after checking the committed outcome. / Committed result dekhkar replay ki ack bhejte hain.

## Raft majority / Raft mein majority

### Three reachable / Teen voters connected

1. **Client → Leader** · write X. Assume a five-voter group and a current-term entry on a valid leader. / Paanch voters hain. Valid leader current term ki entry likhta hai.
2. **Leader → Other voters** · replicate X. The leader sends the entry to two reachable followers with compatible logs. / Leader do reachable followers ko matching history ke saath entry bhejta hai.
3. **Other voters → Leader** · two durable acks. Leader plus two followers form a majority of three. / Leader aur do followers mila kar teen ki majority bani.
4. **Leader → Client** · committed. The leader may advance commit and respond after applying the entry. / Leader commit aage badha kar entry apply karta hai aur reply de sakta hai.

### Two reachable / Sirf do connected

1. **Client → Leader** · write X. The old leader is now on the two-voter side of a 2–3 network split. / Purana leader network split mein do-voter side par hai.
2. **Leader → Other voters** · one follower. It can reach only one other voter in the five-voter configuration. / Usko paanch mein se apne alawa ek hi voter milta hai.
3. **Other voters → Leader** · one durable ack. Two copies fall short of three. This side cannot commit the new entry. / Do copies hain, teen chahiye. Is side par nayi entry commit nahi ho sakti.
4. **Leader → Client** · no success. The client can time out. The majority side may elect a leader; recovery follows Raft's log rules. / Client ka timeout ho sakta hai. Badi side leader chun sakti hai. Recovery log ke rules se hogi.

## The transactional outbox / Booking aur event ka rishta

### Dual-write gap / Do alag writes

1. **Client → Booking DB** · commit booking. The booking transaction completes. This design stores no pending event. / Booking commit hui. Is design mein pending event save nahi hua.
2. **Client → Broker** · publish fails. The process stops before publication completes. / Publish pura hone se pehle process ruk gaya.
3. **Booking DB → Client** · booking exists. The booking exists. Without another recovery mechanism there is no durable work item to publish. / Booking hai. Alag recovery na ho toh event bhejne ka durable record nahi hai.

### Durable intent / Event saath save hua

1. **Client → Booking DB** · booking + E7. One database transaction stores both booking and outbox event E7. / Booking aur E7 ek hi database transaction mein save hue.
2. **Relay → Booking DB** · read pending E7. After recovery the relay can discover the pending event. / Recovery ke baad relay pending E7 dhoondh leta hai.
3. **Relay → Broker** · publish E7. The broker accepts E7. A crash before marking sent can lead to repeat publication. / Broker ne E7 liya. Sent mark se pehle crash hua toh E7 phir publish ho sakta hai.
4. **Relay → Booking DB** · mark sent. After confirmed publication the relay records progress. Deduplicate downstream by event ID. / Publish confirm hone par relay progress save kare. Consumer event ID se duplicates pehchane.

## Replica freshness / Replica kitna fresh hai?

### Read the replica / Replica se padho

1. **Buyer → Primary** · update status. The primary commits CONFIRMED; the replica still holds PENDING. / Primary par CONFIRMED commit hua, replica pe abhi PENDING hai.
2. **Buyer → Replica** · read status. The next request goes to the replica before replay catches up. / Agli request replay se pehle replica par gayi.
3. **Replica → Buyer** · PENDING. The user sees their previous state despite a successful write. / Write success thi par user ko apni purani state dikhi.
4. **Primary → Replica** · replay commit. Replication later updates the replica. Lag is a time-varying quantity. / Baad mein replay se replica update hota hai. Lag badal sakta hai.

### Read your write / Apni write turant dekho

1. **Buyer → Primary** · update status. The primary commits CONFIRMED. / Primary par CONFIRMED commit hua.
2. **Buyer → Primary** · critical follow-up. The confirmation screen routes its critical follow-up read to the current primary, assuming no failover in this trace. / Is trace mein failover nahi hai. Confirmation screen follow-up read current primary par bhejti hai.
3. **Primary → Buyer** · CONFIRMED. The reader sees its committed value. Other traffic can still use replicas. / Reader ko committed value milti hai. Baaki reads replica use kar sakti hain.
