import java.util.List;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

/** Run with a JDK 21+ using: java SlotRace.java */
public class SlotRace {
    record Slot(String tenant, String slotId) {}
    record Result(String buyer, boolean won) {}

    static Result claim(ConcurrentHashMap<Slot, String> owners, Slot slot,
                        String buyer, CountDownLatch ready, CountDownLatch start)
            throws InterruptedException {
        ready.countDown();
        start.await();
        return new Result(buyer, owners.putIfAbsent(slot, buyer) == null);
    }

    public static void main(String[] args) throws Exception {
        var slot = new Slot("demo", "S7");
        var owners = new ConcurrentHashMap<Slot, String>();
        var ready = new CountDownLatch(2);
        var start = new CountDownLatch(1);
        try (var workers = Executors.newFixedThreadPool(2)) {
            Future<Result> a = workers.submit(() -> claim(owners, slot, "A", ready, start));
            Future<Result> b = workers.submit(() -> claim(owners, slot, "B", ready, start));
            ready.await();
            start.countDown();
            var results = List.of(a.get(), b.get());
            var winners = results.stream().filter(Result::won).toList();
            if (winners.size() != 1 || owners.size() != 1 ||
                    !owners.get(slot).equals(winners.getFirst().buyer())) {
                throw new AssertionError("Expected exactly one consistent owner: " + results);
            }
            System.out.println(results + " | stored owner = " + owners.get(slot));
        }
        var server1 = new ConcurrentHashMap<Slot, String>();
        var server2 = new ConcurrentHashMap<Slot, String>();
        if (server1.putIfAbsent(slot, "A") != null || server2.putIfAbsent(slot, "B") != null) {
            throw new AssertionError("Expected both independent maps to accept");
        }
        System.out.println("Separate maps | server 1 = " + server1.get(slot)
                + ", server 2 = " + server2.get(slot));
    }
}
