# Spring Boot, dependency injection and REST

## Request layers

```mermaid
flowchart TD
 A["HTTP request"] --> B["Controller"] --> C["Service"] --> D["Repository"] --> E["Database"]
```

**Outcome.** Follow a request across controller, service, repository and a real PostgreSQL constraint.

## Dependency injection

Dependency injection supplies a component's collaborators rather than having the component construct them internally. Spring creates and wires beans. Constructor injection makes dependencies explicit and supports isolated unit tests.

**Hinglish.** BookingService ko database access chahiye. Service khud database object banane ke bajaye repository constructor se milti hai. Test mein us collaborator ko replace kar sakte ho.

## Request flow

    POST /bookings → Controller → BookingService → ClaimRepository → PostgreSQL
                                                   ← affected row count
    HTTP 201 or 409 ← Controller ← transaction commit ← Service

The controller parses JSON and validates a request. The service coordinates the use case and transaction. The repository issues SQL. PostgreSQL enforces the unique fixed-slot key.

## API lab

Open [booking API](../labs/booking-api/README.md). The included Maven project uses Java 21, Spring Boot, JDBC and PostgreSQL. It creates a claim using INSERT ON CONFLICT DO NOTHING. One inserted row produces 201. A competing request for the same tenant and slot produces 409. GET returns the stored buyer.

A Spring transaction proxy completes its commit when the service method exits successfully, before the caller uses its result. An exception can roll back the transaction according to Spring's rollback rules. Database errors and commit failures require appropriate handling by the application.

## Validation and boundaries

The request record validates a nonblank buyer and an alphanumeric/hyphen slot. The sample uses the synthetic tenant demo. Its response includes the buyer, so it is suitable for a local learning database. Add authentication and tenant authorization before adapting the example to a real service.

**Hinglish.** Controller HTTP samajhta hai, service booking ka use case jodti hai, repository SQL chalati hai. Slot ka final winner database key decide karti hai. Local lab mein demo tenant fixed hai.

**Practice.** Run the API. Send one valid POST, repeat with a different buyer and GET the slot. Predict status and data for each response. Trace a DB outage and a malformed request through the layers.

[Spring REST](https://spring.io/guides/gs/rest-service/) · [JDBC](https://docs.spring.io/spring-framework/reference/data-access/jdbc/core.html) · [Transaction management](https://docs.spring.io/spring-framework/reference/data-access/transaction.html)
