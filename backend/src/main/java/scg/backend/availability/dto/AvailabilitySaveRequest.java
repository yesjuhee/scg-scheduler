package scg.backend.availability.dto;

import java.util.List;

public record AvailabilitySaveRequest(String semester, List<SlotRequest> slots) {
}
