package scg.backend.availability.dto;

import scg.backend.availability.domain.Availability;
import scg.backend.global.domain.DayOfWeek;
import scg.backend.global.domain.TimeSlot;

public record AvailabilityResponse(
        Long id,
        Long memberId,
        String memberName,
        DayOfWeek dayOfWeek,
        TimeSlot timeSlot,
        Boolean isPreferred,
        String semester
) {

    public AvailabilityResponse(final Availability availability) {
        this(
                availability.getId(),
                availability.getMember().getId(),
                availability.getMember().getName(),
                availability.getDayOfWeek(),
                availability.getTimeSlot(),
                availability.getIsPreferred(),
                availability.getSemester()
        );
    }
}
