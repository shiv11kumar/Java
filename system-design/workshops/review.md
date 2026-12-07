# Practice, capstone and interviews

## One week of work

| Study day within the unit | Design work | Hinglish prompt |
|---|---|---|
| 1 | Define the concept, identify its boundary and trace the worked example. | Rule kahan tak sahi hai? |
| 2 | Redraw the diagram without looking. Label the data and caller at each edge. | Har arrow mein kya jaata hai? |
| 3 | Implement the week's smallest normal path or calculate its baseline workload. | Chhota working example dikhao. |
| 4 | Change one assumption: crash, retry, stale value, concurrent request or skew. | Ek cheez bigdi toh user kya dekhega? |
| 5 | Test the invariant. For an HLD exercise, produce a trace or a number that could disprove your design. | Kaunsa result tumhara design galat sabit karega? |
| 6 | Compare two designs. Name a trigger that would change the decision. | Doosra option kab behtar hoga? |
| 7 | Explain the design from memory, fix a mismatch and submit evidence. | Screen band karke samjhao, phir evidence dikhao. |

Each assigned day also includes **one Java DSA solution**, actual tests with at least three edge cases, and time/space complexity. Follow the repository's assigned day card and its [study contract](../../STUDY_CONTRACT.md). The weekly experiments provide additional examples for the design half.

## Booking capstone acceptance

| Week | Demonstration | Evidence to submit |
|---|---|---|
| 32 | Define fixed slots, tenant scope and a measurable success/latency target. | Request + response JSON, two failure responses, data model and C4 context diagram. |
| 33 | Two different intents compete for one slot. The same intent is then replayed after a lost response. | Two connection traces, one final owner, one durable reply and a test for reused key + changed payload. |
| 34 | Stop the relay after publish. Restart consumer after its local commit and before ack. | Outbox and inbox rows, retry timeline and one observed local effect. State the external provider guarantee. |
| 35 | Compare 100 contenders on one slot with 100 contenders on distinct slots. Restore into a practice DB. | Workload, environment, counts, p95, error classes, resource utilization and observed recovery point/time. |
| 36 | Defend the architecture after a 10× peak increase or regional outage. | Reproducible run commands, two design alternatives, trigger to reconsider, four mock records and the weakest-round retry. |

### Example booking contract

```http
POST /bookings
Idempotency-Key: attempt-17
Content-Type: application/json

{"slotId":"S7","buyerId":"buyer-a"}
```

Assume a verified tenant context and an authorized buyer. A successful response is 201 with a stable booking ID. A different intent for an occupied slot receives 409/SLOT_TAKEN. Reusing the request key with another payload receives 409/KEY_REUSED. This design records both successful and terminal business outcomes for 24 hours, a teaching assumption. A timed-out in-flight attempt can retry the same key within that window. Choose and document retention and behavior after expiry.

**Hinglish.** Network timeout ke baad client nayi key banayega toh woh doosri intent ho sakti hai. Wahi kaam retry karte waqt wahi key rakho. Badla payload aaye toh purana answer dena galat hoga.

## Timed reviews

| Round | Timing | Independent scorecard |
|---|---|---|
| LLD, 60 min | 5 scope, 10 model, 10 contracts, 25 code, 10 tests/defense | Requirements 10, invariants/model 20, contracts 20, runnable code 25, tests/concurrency 15, trade-offs 10. |
| HLD, 45 min | 5 scope, 5 estimates, 8 API/data, 12 request path, 12 failure/bottleneck, 3 recap | Scope/NFRs 15, estimates 10, API/data 15, end-to-end design 20, failure/bottleneck 25, trade-offs 15. |

Use each scorecard for feedback. The repository's daily PASS uses its own 100-point rubric: correctness 40, tests/edges 20, explanation 15, maintainability 15 and complexity/trade-offs 10. Both the build task and DSA solution need review. PASS requires at least 80 and no blocking correctness defect. / Daily PASS reviewer deta hai. Mock score ko daily approval mat samjho.

**Blank design record.** Context and actors → measurable requirement → API and data owner → diagram → one normal trace → one failure trace → alternative and cost → measurement → revisit trigger.
