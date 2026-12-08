package atlas.booking;

import java.net.URI;
import java.util.Map;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/bookings")
class BookingController {
    private final BookingService bookings;

    BookingController(BookingService bookings) {
        this.bookings = bookings;
    }

    @PostMapping
    ResponseEntity<?> reserve(@Valid @RequestBody Booking request) {
        if (bookings.reserve(request)) {
            return ResponseEntity.created(URI.create("/bookings/" + request.slotId())).body(request);
        }
        return ResponseEntity.status(409).body(Map.of("code", "SLOT_TAKEN"));
    }

    @GetMapping("/{slotId}")
    ResponseEntity<Booking> get(@PathVariable String slotId) {
        return ResponseEntity.of(bookings.find(slotId));
    }
}
