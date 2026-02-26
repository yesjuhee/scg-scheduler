package scg.backend.availability.dto;

import scg.backend.global.domain.DayOfWeek;
import scg.backend.global.domain.TimeSlot;

public record SlotRequest(DayOfWeek dayOfWeek, TimeSlot timeSlot, Boolean isPreferred) {
}
