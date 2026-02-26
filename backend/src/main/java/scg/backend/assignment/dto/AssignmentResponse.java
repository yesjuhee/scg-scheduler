package scg.backend.assignment.dto;

import java.time.LocalDateTime;
import scg.backend.assignment.domain.Assignment;
import scg.backend.global.domain.DayOfWeek;
import scg.backend.global.domain.TimeSlot;

public record AssignmentResponse(
        Long id,
        Long memberId,
        String memberName,
        DayOfWeek dayOfWeek,
        TimeSlot timeSlot,
        String semester,
        Boolean isConfirmed,
        LocalDateTime assignedAt
) {
    public AssignmentResponse(final Assignment assignment) {
        this(
                assignment.getId(),
                assignment.getMember().getId(),
                assignment.getMember().getName(),
                assignment.getDayOfWeek(),
                assignment.getTimeSlot(),
                assignment.getSemester(),
                assignment.getIsConfirmed(),
                assignment.getAssignedAt()
        );
    }
}
