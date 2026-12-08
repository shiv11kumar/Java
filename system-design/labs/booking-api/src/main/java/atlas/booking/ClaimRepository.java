package atlas.booking;

import java.util.Optional;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
class ClaimRepository {
    private final JdbcTemplate db;

    ClaimRepository(JdbcTemplate db) {
        this.db = db;
    }

    boolean insert(Booking booking) {
        int inserted = db.update("""
                INSERT INTO design_lab.slot_claim (tenant_id, slot_id, buyer)
                VALUES ('demo', ?, ?)
                ON CONFLICT (tenant_id, slot_id) DO NOTHING
                """, booking.slotId(), booking.buyer());
        return inserted == 1;
    }

    Optional<Booking> find(String slotId) {
        return db.query("""
                SELECT slot_id, buyer FROM design_lab.slot_claim
                WHERE tenant_id = 'demo' AND slot_id = ?
                """, (rs, row) -> new Booking(rs.getString("slot_id"), rs.getString("buyer")), slotId)
                .stream().findFirst();
    }
}
