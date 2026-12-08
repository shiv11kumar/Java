# One reservation at four levels

Read the pictures in order. Each answers a different question about the same fixed-slot booking. Names are illustrative. / Ek hi booking ke chaar views hain. Har diagram ko uske sawaal ke saath padho.

## 1 · Who makes the decision inside one application?

```mermaid
classDiagram
    class BookingService {
        +reserve(command) Outcome
    }
    class ClaimStore {
        <<interface>>
        +tryClaim(key, buyer) Outcome
    }
    class PostgresClaimStore
    class SlotKey {
        +tenantId
        +slotId
    }
    BookingService --> ClaimStore : calls
    ClaimStore <|.. PostgresClaimStore : implements
    ClaimStore ..> SlotKey : accepts
```

**Decision.** The Java service depends on a claim operation atomic at the store. Splitting the port into isFree and save would expose a race. / Service ko ek atomic tryClaim chahiye. Do alag calls ke beech doosra buyer aa sakta hai.

## 2 · Which lifecycle paths are legal?

```mermaid
stateDiagram-v2
    [*] --> Free
    Free --> Held : hold
    Held --> Free : release or expire
    Held --> Sold : owner confirms before expiry
    Sold --> [*]
```

**Decision.** This variant adds temporary holds. Use a server-side clock and serialize confirm versus expire. Define equality at the deadline as expired. / Is variant mein hold temporary hai. Expiry ke barabar waqt par sale reject hoti hai.

## 3 · What data survives a retry?

```mermaid
erDiagram
    TENANT ||--o{ FIXED_SLOT : defines
    FIXED_SLOT ||--o| ACTIVE_CLAIM : has
    TENANT ||--o{ REQUEST_RESULT : scopes
    BOOKING ||--o| ACTIVE_CLAIM : backs
    BOOKING ||--o{ OUTBOX_EVENT : emits
```

**Keys.** Use (tenant_id, slot_id) for the active claim and (tenant_id, request_key) for the stored intent/result. Store a payload fingerprint, final response and booking ID where applicable. A failed claim can have a request result with no booking ID. Scope foreign keys to the tenant too. / Active claim aur request result ki keys alag hain. Request pehle aa chuki ho toh fingerprint dekhkar purana result do.

## 4 · What happens when the response disappears?

```mermaid
sequenceDiagram
    participant C as Buyer
    participant A as Booking API
    participant D as Primary DB
    C->>A: Reserve S7 with key K
    A->>D: Store request, claim, response and event
    D-->>A: Committed as booking 42
    A--xC: Reply lost
    C->>A: Replay K with same intent
    A->>D: Read committed result for K
    D-->>A: Booking 42
    A-->>C: Return stored success
```

**Decision.** The retry can hit another API instance. Shared committed state identifies the previous result. If the key is still in flight, wait within a bounded deadline or expose a documented retryable status. / Retry doosre server par bhi aa sakti hai. Durable record se wahi booking milni chahiye.

## Advanced variants

| Change | Experiment and design question |
|---|---|
| Variable-length visits | A 10:00–10:45 visit overlaps a 10:30–11:00 visit even though their start times differ. Compare a range exclusion constraint per provider with a fixed-grid model. Define interval endpoints. |
| Two regions | Introduce a partition. Give each slot an authoritative write region or choose another globally coordinated write path. State what a disconnected region returns. |
| Cancellation | Save history separately and release only the active claim for the matching booking ID. Replay a delayed cancellation after another buyer has reserved the reopened slot. |
| Retry-key expiry | Define a supported retry horizon. Reusing the same key after expiry may have a different effect; specify what the client can rely on. |

[PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · [C4 model](https://c4model.com/diagrams) · [Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html)
