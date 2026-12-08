package atlas.booking;

import java.util.List;
import java.util.UUID;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class BookingApiTest {
    @Autowired TestRestTemplate http;
    @Autowired JdbcTemplate db;

    @ParameterizedTest
    @ValueSource(strings = {"", " ", "S/7"})
    void rejectsInvalidSlot(String slot) {
        var res = http.postForEntity("/bookings", new Booking(slot, "A"), String.class);
        assertEquals(400, res.getStatusCode().value());
    }

    @Test
    void reportsMissingBooking() {
        assertEquals(404, http.getForEntity("/bookings/" + UUID.randomUUID(), String.class)
                .getStatusCode().value());
    }

    @Test
    void concurrentRequestsProduceOneDurableWinner() throws Exception {
        String slot = "test-" + UUID.randomUUID();
        var ready = new CountDownLatch(2);
        var start = new CountDownLatch(1);
        record Attempt(String buyer, ResponseEntity<String> response) {}
        try (var pool = Executors.newFixedThreadPool(2)) {
            var attempts = List.of("A", "B").stream().map(buyer -> pool.submit(() -> {
                ready.countDown();
                if (!start.await(5, TimeUnit.SECONDS)) throw new IllegalStateException("Start timeout");
                return new Attempt(buyer, http.postForEntity("/bookings", new Booking(slot, buyer), String.class));
            })).toList();
            assertTrue(ready.await(5, TimeUnit.SECONDS));
            start.countDown();
            var results = List.of(attempts.get(0).get(10, TimeUnit.SECONDS), attempts.get(1).get(10, TimeUnit.SECONDS));
            assertEquals(List.of(201, 409), results.stream().map(r -> r.response().getStatusCode().value()).sorted().toList());
            var winner = results.stream().filter(r -> r.response().getStatusCode().value() == 201).findFirst().orElseThrow();
            assertEquals("/bookings/" + slot, winner.response().getHeaders().getLocation().getPath());
            assertEquals(new Booking(slot, winner.buyer()), http.getForObject("/bookings/" + slot, Booking.class));
            assertEquals(List.of(winner.buyer()), db.queryForList(
                    "SELECT buyer FROM design_lab.slot_claim WHERE tenant_id='demo' AND slot_id=?", String.class, slot));
        } finally {
            db.update("DELETE FROM design_lab.slot_claim WHERE tenant_id='demo' AND slot_id=?", slot);
        }
    }
}
