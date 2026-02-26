package scg.backend.availability.service;

import java.util.List;
import java.util.regex.Pattern;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import scg.backend.availability.domain.Availability;
import scg.backend.availability.dto.AvailabilityResponse;
import scg.backend.availability.dto.AvailabilitySaveRequest;
import scg.backend.availability.repository.AvailabilityRepository;
import scg.backend.global.exception.BusinessException;
import scg.backend.global.exception.ErrorCode;
import scg.backend.member.domain.Member;
import scg.backend.member.repository.MemberRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AvailabilityService {

    private static final Pattern SEMESTER_PATTERN = Pattern.compile("\\d{4}-[12]");

    private final AvailabilityRepository availabilityRepository;
    private final MemberRepository memberRepository;

    public List<AvailabilityResponse> getAvailabilities(final String semester) {
        final List<Availability> availabilities = availabilityRepository.findAllBySemester(semester);
        return availabilities.stream()
                .map(AvailabilityResponse::new)
                .toList();
    }

    public List<AvailabilityResponse> getMemberAvailabilities(final Long memberId, final String semester) {
        validateMemberExists(memberId);
        final List<Availability> availabilities = availabilityRepository.findAllByMemberIdAndSemester(
                memberId,
                semester
        );
        return availabilities.stream()
                .map(AvailabilityResponse::new)
                .toList();
    }

    @Transactional
    public List<AvailabilityResponse> saveAvailabilities(final Long memberId, final AvailabilitySaveRequest request) {
        final Member member = memberRepository.findById(memberId)
                .orElseThrow(() -> new BusinessException(ErrorCode.MEMBER_NOT_FOUND));
        final String semester = request.semester();
        validateSemesterFormat(semester);

        availabilityRepository.deleteAllByMemberAndSemester(member, semester);

        final List<Availability> availabilities = request.slots().stream()
                .map(slot -> new Availability(
                        member,
                        slot.dayOfWeek(),
                        slot.timeSlot(),
                        slot.isPreferred(),
                        semester
                ))
                .toList();
        availabilityRepository.saveAll(availabilities);

        return availabilityRepository.findAllByMemberIdAndSemester(memberId, semester).stream()
                .map(AvailabilityResponse::new)
                .toList();
    }

    private void validateMemberExists(final Long memberId) {
        if (!memberRepository.existsById(memberId)) {
            throw new BusinessException(ErrorCode.MEMBER_NOT_FOUND);
        }
    }

    private void validateSemesterFormat(final String semester) {
        if (!SEMESTER_PATTERN.matcher(semester).matches()) {
            throw new BusinessException(ErrorCode.INVALID_SEMESTER_FORMAT);
        }
    }
}
