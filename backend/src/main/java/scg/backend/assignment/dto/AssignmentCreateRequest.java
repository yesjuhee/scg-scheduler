package scg.backend.assignment.dto;

import scg.backend.global.domain.DayOfWeek;
import scg.backend.global.domain.TimeSlot;

public record AssignmentCreateRequest(Long memberId, DayOfWeek dayOfWeek, TimeSlot timeSlot, String semester) {
}
