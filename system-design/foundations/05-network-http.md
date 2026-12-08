# Networking and HTTP

## Request path

```mermaid
flowchart TD
 A["Client"] --> B["DNS"]
 B --> C["HTTPS connection"]
 C --> D["API"]
 D --> E["Database"]
```

**Outcome.** Trace a client request through name resolution, connection, TLS, HTTP, application and database.

## Client-server, DNS and TCP/IP

A client sends a request to a server that exposes an address and port. DNS resolves names to records such as IP addresses. TCP provides a reliable ordered byte stream between endpoints. UDP provides datagrams with different guarantees. HTTPS commonly uses TLS over TCP, and HTTP/3 uses QUIC over UDP.

**Hinglish.** Domain ka address DNS se milta hai. Connection aur TLS establish hone ke baad HTTP message jaata hai. App ke code tak pahunchne se pehle bhi time lagta hai.

## TLS and request path

TLS authenticates the server via its certificate chain and protects data in transit. A cold connection may need DNS lookup, TCP connection and TLS handshake. A reused connection can avoid some setup.

    Client → DNS → IP address
    Client → TLS connection → Reverse proxy → Spring API → Database

Use curl -w with time_namelookup, time_connect, time_appconnect and time_total on a permitted HTTPS endpoint. These timestamps are cumulative. A reused connection or proxy changes interpretation.

## HTTP API semantics

| Method | Typical purpose | Idempotent semantics |
|---|---|---|
| GET | Retrieve a resource | Yes |
| PUT | Replace resource representation | Yes |
| DELETE | Remove resource | Yes |
| POST | Submit a request to a resource | Depends on application contract |

Idempotent means repeated identical requests have the same intended effect, although status codes and logging may differ. An application can implement a request key for POST retry safety.

    POST /bookings
    Content-Type: application/json

    {"slotId":"S7","buyer":"A"}

A created booking may return 201 and a Location. A valid request for an occupied slot can return 409. Invalid input can return 400. Missing booking can return 404. The API contract should state its behavior.

## Timeouts and retries

A connection timeout, read timeout and HTTP 409 represent different situations. A timeout tells the client it stopped waiting. The server may have committed before its reply was lost. Retrying a write requires an explicit deduplication or idempotency design.

**Hinglish.** Timeout ka matlab ye nahi ki booking fail ho gayi. Server ne commit karke response bhejne se pehle connection lose kiya ho sakta hai. Blind retry se duplicate effect aa sakta hai.

**Practice.** Trace one request and mark DNS, connection, application and database boundaries. Explain 400, 404 and 409 using the booking API. Describe a lost response and a safe retry contract.

[HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html) · [curl timing](https://curl.se/docs/manpage.html) · [Safe retries](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
