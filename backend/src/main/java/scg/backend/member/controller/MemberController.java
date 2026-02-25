package scg.backend.member.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import scg.backend.member.dto.MemberCreateRequest;
import scg.backend.member.dto.MemberResponse;
import scg.backend.member.dto.MemberUpdateRequest;
import scg.backend.member.service.MemberService;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/members")
@RequiredArgsConstructor
public class MemberController {

    private final MemberService memberService;

    @GetMapping
    public List<MemberResponse> getMembers(@RequestParam(defaultValue = "true") boolean activeOnly) {
        return memberService.getMembers(activeOnly);
    }

    @PostMapping
    public ResponseEntity<MemberResponse> createMember(@RequestBody MemberCreateRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(memberService.createMember(request));
    }

    @PutMapping("/{id}")
    public MemberResponse updateMember(@PathVariable UUID id, @RequestBody MemberUpdateRequest request) {
        return memberService.updateMember(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMember(@PathVariable UUID id) {
        memberService.deleteMember(id);
        return ResponseEntity.noContent().build();
    }
}
