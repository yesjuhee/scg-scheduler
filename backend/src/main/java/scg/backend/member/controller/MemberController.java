package scg.backend.member.controller;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import scg.backend.member.dto.MemberCreateRequest;
import scg.backend.member.dto.MemberResponse;
import scg.backend.member.dto.MemberUpdateRequest;
import scg.backend.member.service.MemberService;

@RestController
@RequestMapping("/api/v1/members")
@RequiredArgsConstructor
public class MemberController {

    private final MemberService memberService;

    @GetMapping
    public List<MemberResponse> getMembers(@RequestParam(defaultValue = "true") final boolean activeOnly) {
        return memberService.getMembers(activeOnly);
    }

    @PostMapping
    public ResponseEntity<MemberResponse> createMember(@RequestBody final MemberCreateRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(memberService.createMember(request));
    }

    @PutMapping("/{id}")
    public MemberResponse updateMember(@PathVariable final Long id, @RequestBody final MemberUpdateRequest request) {
        return memberService.updateMember(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMember(final @PathVariable Long id) {
        memberService.deleteMember(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/confirm-schedule")
    public MemberResponse confirmSchedule(@PathVariable final Long id) {
        return memberService.confirmMemberSchedule(id);
    }

    @PatchMapping("/{id}/unconfirm-schedule")
    public MemberResponse unconfirmSchedule(@PathVariable final Long id) {
        return memberService.unconfirmMemberSchedule(id);
    }
}
