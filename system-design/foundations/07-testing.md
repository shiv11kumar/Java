# Testing, diagnosis and evidence

## Testing boundaries

```mermaid
flowchart TD
 A["Domain rule"] --> B["Unit test"]
 C["HTTP contract"] --> D["Web test"]
 E["Database constraint"] --> F["Integration test"]
```

**Outcome.** Test domain behavior, HTTP validation and a real database invariant at their respective boundaries.

## Types of test

A unit test isolates a small unit and checks its behavior. A mock can stand in for a collaborator and verify calls. An integration test exercises the connection between real components. An end-to-end test follows a user-facing path through a running system.

**Hinglish.** Service ka rule alag test karna fast hai. Controller ka HTTP response check karna ek aur boundary hai. Database uniqueness ka proof real PostgreSQL par competing writes se milega.

## JUnit and Mockito

JUnit supplies test methods and assertions. Parameterized tests exercise multiple inputs. Mockito creates test doubles for collaborations. Set up relevant behavior, call the public method and assert the outcome. Prefer observable outcomes over verifying every internal call.

    // Example idea using JUnit 5
    assertEquals(400, response.getStatusCode().value());

A mock repository returning success cannot prove a database constraint exists. Use it to test service behavior for a chosen repository result. Use a real database test for the constraint and transaction.

## Concurrent API test

The [booking project](../labs/booking-api/README.md) starts a real HTTP server for integration tests. Two worker threads signal readiness using a latch, then send POST requests to the same fixed slot. Test assertions expect status codes 201 and 409, GET the winning booking and verify one database row.

**Hinglish.** Latch se dono workers ko start gate milta hai. Test threads ka exact CPU schedule control nahi karta. Outcome aur final database row verify karta hai. Separate SQL lab ko pause karke lock wait visibly observe kar sakte ho.

## Test matrix

| Case | Expected observation |
|---|---|
| Blank or invalid slot | 400 |
| Unknown slot | 404 |
| Two different buyers, same slot | One 201, one 409 |
| Stored row | Exactly one winner |
| A rolls back in SQL lab | Waiting B can insert and commit |

**Practice.** Add buyer blank and long input tests. Introduce a missing unique constraint in a disposable schema and observe what breaks. Record commands, actual results, test data and what each test can prove. Submit actual code and the day's one DSA solution for review.

[JUnit guide](https://docs.junit.org/6.1.3/overview.html) · [Spring testing](https://docs.spring.io/spring-boot/3.5/reference/testing/index.html) · [MockMvc](https://docs.spring.io/spring-framework/reference/testing/mockmvc/overview.html)
