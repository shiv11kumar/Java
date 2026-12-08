# SQL, transactions and two competing buyers

## Competing transactions

```mermaid
flowchart TD
 A["Session A"] --> C["Unique tenant and slot key"]
 B["Session B"] --> C
 C --> D["One committed claim"]
```

**Outcome.** Design relational keys, use joins and indexes, trace a transaction, and run the two-session fixed-slot experiment.

## Schema and constraints

A row stores one fact. A primary key identifies a row, a foreign key refers to a parent, and a unique constraint prevents duplicate key combinations. NOT NULL rejects missing required values. A transaction groups writes into a commit or rollback.

    CREATE TABLE facility (
        tenant_id text NOT NULL,
        facility_id text NOT NULL,
        name text NOT NULL,
        PRIMARY KEY (tenant_id, facility_id)
    );
    CREATE TABLE slot (
        tenant_id text NOT NULL,
        slot_id text NOT NULL,
        facility_id text NOT NULL,
        starts_at timestamptz NOT NULL,
        PRIMARY KEY (tenant_id, slot_id),
        FOREIGN KEY (tenant_id, facility_id)
            REFERENCES facility (tenant_id, facility_id)
    );

**Hinglish.** Har slot apne tenant aur facility se linked hai. Composite foreign key galti se doosre tenant ki facility ka reference rokta hai. Database constraint har writer par apply hota hai.

## Joins

    SELECT f.name, s.slot_id
    FROM facility f
    LEFT JOIN slot s
      ON s.tenant_id = f.tenant_id
     AND s.facility_id = f.facility_id;

INNER JOIN retains matching rows. LEFT JOIN also retains a facility with no matching slot, using NULL for slot columns. A WHERE condition requiring a right-side value can remove those unmatched rows. Filter a right-side value in ON when preserving unmatched left rows is the goal.

## Indexes and query plans

An index is a data structure used to locate rows. For a query filtering tenant_id by equality and starts_at by a time range, try an index on (tenant_id, starts_at). Measure with EXPLAIN (ANALYZE, BUFFERS) using representative synthetic data. ANALYZE actually runs the query. Small tables may favor a sequential scan. Indexes add write and storage costs.

## Transactions and isolation

BEGIN starts a transaction. COMMIT persists its changes according to configured durability. ROLLBACK cancels uncommitted changes. PostgreSQL Read Committed takes a new snapshot per statement. Repeated reads can see committed changes. Serializable transactions can fail with serialization errors and the whole transaction must be retried.

**Hinglish.** Transaction ke beech doosra writer usi key par aa sakta hai. Dono ke clocks same hon, tab bhi database ke shared unique index par conflict decide hota hai. First writer commit kare toh doosra conflict dekh sakta hai. Rollback kare toh doosra proceed kar sakta hai.

## Fixed-slot experiment

Run [two PostgreSQL sessions](../labs/README.md). For one synthetic tenant and slot, session A inserts without committing. Session B inserts the same key with ON CONFLICT DO NOTHING RETURNING buyer. B waits. Commit A and B returns zero rows. Repeat with a new slot and roll back A. B returns its row and must commit.

| Case | Final result |
|---|---|
| A commits | One row owned by A |
| A rolls back, B commits | One row owned by B |
| Same slot, different tenant | Different composite key |

A fixed slot key handles fixed slots. Variable-length overlapping appointments need another model, such as a PostgreSQL exclusion constraint on ranges with a clearly defined boundary convention.

**Practice.** Capture both terminal outputs and final row. Compare the plan for a tenant and time range before and after an index. Describe one nonrepeatable-read example and the retry path for serialization failure.

[Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · [Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) · [EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
