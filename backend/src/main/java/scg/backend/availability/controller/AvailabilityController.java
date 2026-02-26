package scg.backend.availability.controller;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import scg.backend.availability.dto.AvailabilityResponse;
import scg.backend.availability.dto.AvailabilitySaveRequest;
import scg.backend.availability.service.AvailabilityService;

@RestController
@RequiredArgsConstructor
public class AvailabilityController {

    private final AvailabilityService availabilityService;

    @GetMapping("/api/v1/availabilities")
    public List<AvailabilityResponse> getAvailabilities(@RequestParam final String semester) {
        return availabilityService.getAvailabilities(semester);
    }

    @GetMapping("/api/v1/members/{memberId}/availabilities")
    public List<AvailabilityResponse> getMemberAvailabilities(
            @PathVariable final Long memberId,
            @RequestParam final String semester
    ) {
        return availabilityService.getMemberAvailabilities(memberId, semester);
    }

    @PutMapping("/api/v1/members/{memberId}/availabilities")
    public List<AvailabilityResponse> saveAvailabilities(
            @PathVariable final Long memberId,
            @RequestBody final AvailabilitySaveRequest request
    ) {
        return availabilityService.saveAvailabilities(memberId, request);
    }
}
