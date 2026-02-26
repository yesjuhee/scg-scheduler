package scg.backend.availability.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import scg.backend.availability.domain.Availability;
import scg.backend.global.domain.DayOfWeek;
import scg.backend.global.domain.TimeSlot;
import scg.backend.member.domain.Member;

public interface AvailabilityRepository extends JpaRepository<Availability, Long> {

    List<Availability> findAllBySemester(String semester);

    List<Availability> findAllByMemberIdAndSemester(Long memberId, String semester);

    void deleteAllByMemberAndSemester(Member member, String semester);

    boolean existsByMemberIdAndDayOfWeekAndTimeSlotAndSemester(
            Long memberId,
            DayOfWeek dayOfWeek,
            TimeSlot timeSlot,
            String semester
    );
}
