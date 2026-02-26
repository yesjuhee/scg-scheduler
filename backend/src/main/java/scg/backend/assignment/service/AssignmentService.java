package scg.backend.assignment.service;

import java.util.List;
import java.util.regex.Pattern;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import scg.backend.assignment.domain.Assignment;
import scg.backend.assignment.dto.AssignmentCreateRequest;
import scg.backend.assignment.dto.AssignmentResponse;
import scg.backend.assignment.repository.AssignmentRepository;
import scg.backend.availability.repository.AvailabilityRepository;
import scg.backend.global.exception.BusinessException;
import scg.backend.global.exception.ErrorCode;
import scg.backend.member.domain.Member;
import scg.backend.member.repository.MemberRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AssignmentService {

    private static final Pattern SEMESTER_PATTERN = Pattern.compile("\\d{4}-[12]");

    private final AssignmentRepository assignmentRepository;
    private final AvailabilityRepository availabilityRepository;
    private final MemberRepository memberRepository;

    public List<AssignmentResponse> getAssignments(final String semester) {
        final List<Assignment> assignments = assignmentRepository.findAllBySemester(semester);
        return assignments.stream()
                .map(AssignmentResponse::new)
                .toList();
    }

    @Transactional
    public AssignmentResponse createAssignment(final AssignmentCreateRequest request) {
        final Member member = memberRepository.findById(request.memberId())
                .orElseThrow(() -> new BusinessException(ErrorCode.MEMBER_NOT_FOUND));

        validateSemesterFormat(request.semester());

        if (assignmentRepository.existsByMemberIdAndDayOfWeekAndTimeSlotAndSemester(
                request.memberId(), request.dayOfWeek(), request.timeSlot(), request.semester()
        )) {
            throw new BusinessException(ErrorCode.DUPLICATE_ASSIGNMENT);
        }

        if (!availabilityRepository.existsByMemberIdAndDayOfWeekAndTimeSlotAndSemester(
                request.memberId(), request.dayOfWeek(), request.timeSlot(), request.semester()
        )) {
            throw new BusinessException(ErrorCode.MEMBER_NOT_AVAILABLE);
        }

        final Assignment assignment = new Assignment(
                member,
                request.dayOfWeek(),
                request.timeSlot(),
                request.semester()
        );
        final Assignment saved = assignmentRepository.save(assignment);
        return new AssignmentResponse(saved);
    }

    @Transactional
    public void deleteAssignment(final Long id) {
        if (!assignmentRepository.existsById(id)) {
            throw new BusinessException(ErrorCode.ASSIGNMENT_NOT_FOUND);
        }
        assignmentRepository.deleteById(id);
    }

    @Transactional
    public AssignmentResponse confirmAssignment(final Long id) {
        final Assignment assignment = assignmentRepository.findById(id)
                .orElseThrow(() -> new BusinessException(ErrorCode.ASSIGNMENT_NOT_FOUND));
        assignment.confirm();
        return new AssignmentResponse(assignment);
    }

    private void validateSemesterFormat(final String semester) {
        if (!SEMESTER_PATTERN.matcher(semester).matches()) {
            throw new BusinessException(ErrorCode.INVALID_SEMESTER_FORMAT);
        }
    }
}
