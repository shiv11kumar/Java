package atlas.booking;

import java.util.Optional;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
class BookingService {
    private final ClaimRepository claims;

    BookingService(ClaimRepository claims) {
        this.claims = claims;
    }

    @Transactional
    public boolean reserve(Booking booking) {
        return claims.insert(booking);
    }

    public Optional<Booking> find(String slotId) {
        return claims.find(slotId);
    }
}
