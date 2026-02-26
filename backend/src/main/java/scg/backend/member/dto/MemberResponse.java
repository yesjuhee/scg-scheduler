package scg.backend.member.dto;

import scg.backend.member.domain.Member;

import java.time.LocalDateTime;

public record MemberResponse(Long id, String name, Integer cohort, Boolean isActive, Boolean isScheduleConfirmed, LocalDateTime createdAt) {

    public MemberResponse(final Member member) {
        this(
                member.getId(),
                member.getName(),
                member.getCohort(),
                member.getIsActive(),
                member.getIsScheduleConfirmed(),
                member.getCreatedAt()
        );
    }
}
