package scg.backend.assignment.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import scg.backend.assignment.domain.Assignment;
import scg.backend.global.domain.DayOfWeek;
import scg.backend.global.domain.TimeSlot;

public interface AssignmentRepository extends JpaRepository<Assignment, Long> {

    List<Assignment> findAllBySemester(String semester);

    boolean existsByMemberIdAndDayOfWeekAndTimeSlotAndSemester(
            Long memberId,
            DayOfWeek dayOfWeek,
            TimeSlot timeSlot,
            String semester
    );
}
