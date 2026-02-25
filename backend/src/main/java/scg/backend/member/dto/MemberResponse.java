package scg.backend.member.dto;

import scg.backend.member.domain.Member;

import java.time.LocalDateTime;
import java.util.UUID;

public record MemberResponse(UUID id, String name, Integer cohort, Boolean isActive, LocalDateTime createdAt) {

    public static MemberResponse from(Member member) {
        return new MemberResponse(
                member.getId(),
                member.getName(),
                member.getCohort(),
                member.getIsActive(),
                member.getCreatedAt()
        );
    }
}
