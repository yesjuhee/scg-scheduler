package scg.backend.member.service;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import scg.backend.global.exception.BusinessException;
import scg.backend.global.exception.ErrorCode;
import scg.backend.member.domain.Member;
import scg.backend.member.dto.MemberCreateRequest;
import scg.backend.member.dto.MemberResponse;
import scg.backend.member.dto.MemberUpdateRequest;
import scg.backend.member.repository.MemberRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class MemberService {

    private final MemberRepository memberRepository;

    public List<MemberResponse> getMembers(final boolean activeOnly) {
        final List<Member> members = activeOnly
                ? memberRepository.findAllByIsActiveTrue()
                : memberRepository.findAll();
        return members.stream()
                .map(MemberResponse::new)
                .toList();
    }

    @Transactional
    public MemberResponse createMember(final MemberCreateRequest request) {
        final Member member = memberRepository.save(new Member(request.name(), request.cohort()));
        return new MemberResponse(member);
    }

    @Transactional
    public MemberResponse updateMember(final Long id, final MemberUpdateRequest request) {
        final Member member = memberRepository.findById(id)
                .orElseThrow(() -> new BusinessException(ErrorCode.MEMBER_NOT_FOUND));
        member.update(request.name(), request.cohort());
        return new MemberResponse(member);
    }

    @Transactional
    public void deleteMember(final Long id) {
        final Member member = memberRepository.findById(id)
                .orElseThrow(() -> new BusinessException(ErrorCode.MEMBER_NOT_FOUND));
        member.deactivate();
    }

    @Transactional
    public MemberResponse confirmMemberSchedule(final Long id) {
        final Member member = memberRepository.findById(id)
                .orElseThrow(() -> new BusinessException(ErrorCode.MEMBER_NOT_FOUND));
        member.confirmSchedule();
        return new MemberResponse(member);
    }

    @Transactional
    public MemberResponse unconfirmMemberSchedule(final Long id) {
        final Member member = memberRepository.findById(id)
                .orElseThrow(() -> new BusinessException(ErrorCode.MEMBER_NOT_FOUND));
        member.unconfirmSchedule();
        return new MemberResponse(member);
    }
}
