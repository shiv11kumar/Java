# Fixed-slot booking API

A small learning project for Weeks 07–08. It stores fixed slot claims in PostgreSQL and exposes POST and GET endpoints. A single unique key arbitrates two competing writers.

## Requirements

JDK 21, Maven 3.9+ and a local PostgreSQL database dedicated to this lab. Set these environment variables for your database before running the commands.

    SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/booking_lab
    SPRING_DATASOURCE_USERNAME=YOUR_DB_USER
    SPRING_DATASOURCE_PASSWORD=YOUR_DB_PASSWORD

In Windows PowerShell set each with $env:SPRING_DATASOURCE_URL = "..." and equivalent commands for username and password. Create the empty database first. The app initializes its schema on startup.

    mvn test
    mvn spring-boot:run

Use separate terminals for application and requests. Use curl.exe in PowerShell.

    curl -i -X POST http://localhost:8080/bookings -H "Content-Type: application/json" -d '{"slotId":"S7","buyer":"A"}'
    curl -i -X POST http://localhost:8080/bookings -H "Content-Type: application/json" -d '{"slotId":"S7","buyer":"B"}'
    curl -i http://localhost:8080/bookings/S7

The first successful request returns 201. The next returns 409/SLOT_TAKEN. GET returns the winner. Use a fresh slot ID to repeat. See the [SQL two-session lab](../README.md) for an explicit transaction wait and rollback.

**Integration tests** use the configured real PostgreSQL instance. They send concurrent HTTP requests, check 201 and 409, read back the winner, and verify exactly one row. Invalid and missing cases are also covered. Use synthetic data.

**Scope.** The hard-coded demo tenant and public buyer value make this an educational local API. Adding authentication, tenant authorization and idempotency keys is a later design exercise. A retry after a lost 201 response can return 409 in this lab, so a stable retry result is not yet guaranteed.
