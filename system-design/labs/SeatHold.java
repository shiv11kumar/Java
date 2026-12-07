import java.time.Duration;
import java.time.Instant;
import java.util.Objects;

/** A deterministic state-machine exercise. Run with: java SeatHold.java */
public class SeatHold {
    enum State { FREE, HELD, SOLD }

    static final class Seat {
        private State state = State.FREE;
        private String owner;
        private Instant expiry;

        private void releaseExpired(Instant now) {
            if (state == State.HELD && !now.isBefore(expiry)) {
                state = State.FREE;
                owner = null;
                expiry = null;
            }
        }

        synchronized boolean hold(String buyer, Instant now, Duration duration) {
            Objects.requireNonNull(now);
            if (buyer == null || buyer.isBlank() || duration.isZero() || duration.isNegative()) {
                throw new IllegalArgumentException("A hold needs a buyer and positive duration");
            }
            Instant deadline = now.plus(duration);
            releaseExpired(now);
            if (state != State.FREE) return false;
            state = State.HELD;
            owner = buyer;
            expiry = deadline;
            return true;
        }

        synchronized boolean confirm(String buyer, Instant now) {
            releaseExpired(Objects.requireNonNull(now));
            if (state != State.HELD || !owner.equals(buyer)) return false;
            state = State.SOLD;
            return true;
        }
    }

    static void require(boolean condition, String explanation) {
        if (!condition) throw new AssertionError(explanation);
    }

    public static void main(String[] args) {
        var start = Instant.parse("2026-01-01T10:00:00Z");
        var ttl = Duration.ofMinutes(2);
        var cutoff = start.plus(ttl);
        for (int offset : new int[]{-1, 0, 1}) {
            var seat = new Seat();
            require(seat.hold("A", start, ttl), "First hold");
            require(!seat.confirm("B", start), "Reject the wrong owner");
            boolean sold = seat.confirm("A", cutoff.plusNanos(offset));
            require(sold == (offset < 0), "Cutoff comparison");
            require(seat.hold("B", cutoff.plusSeconds(1), ttl) == !sold, "Sale or reopen");
            System.out.println("Cutoff offset " + offset + " ns: sold = " + sold);
        }
    }
}
