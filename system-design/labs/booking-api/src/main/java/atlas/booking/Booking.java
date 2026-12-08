package atlas.booking;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record Booking(
        @NotBlank @Pattern(regexp = "[A-Za-z0-9-]{1,64}") String slotId,
        @NotBlank @Size(max = 64) String buyer) {}
