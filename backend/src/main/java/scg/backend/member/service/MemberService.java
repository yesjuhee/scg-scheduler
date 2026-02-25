package scg.backend.member.service;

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

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class MemberService {

    private final MemberRepository memberRepository;

    public List<MemberResponse> getMembers(boolean activeOnly) {
        List<Member> members = activeOnly
                ? memberRepository.findAllByIsActiveTrue()
                : memberRepository.findAll();
        return members.stream().map(MemberResponse::from).toList();
    }

    @Transactional
    public MemberResponse createMember(MemberCreateRequest request) {
        Member member = Member.of(request.name(), request.cohort());
        return MemberResponse.from(memberRepository.save(member));
    }

    @Transactional
    public MemberResponse updateMember(UUID id, MemberUpdateRequest request) {
        Member member = memberRepository.findById(id)
                .orElseThrow(() -> new BusinessException(ErrorCode.MEMBER_NOT_FOUND));
        member.update(request.name(), request.cohort());
        return MemberResponse.from(member);
    }

    @Transactional
    public void deleteMember(UUID id) {
        Member member = memberRepository.findById(id)
                .orElseThrow(() -> new BusinessException(ErrorCode.MEMBER_NOT_FOUND));
        member.deactivate();
    }
}
