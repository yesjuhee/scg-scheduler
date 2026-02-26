package scg.backend.assignment.controller;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import scg.backend.assignment.dto.AssignmentCreateRequest;
import scg.backend.assignment.dto.AssignmentResponse;
import scg.backend.assignment.service.AssignmentService;

@RestController
@RequestMapping("/api/v1/assignments")
@RequiredArgsConstructor
public class AssignmentController {

    private final AssignmentService assignmentService;

    @GetMapping
    public List<AssignmentResponse> getAssignments(@RequestParam final String semester) {
        return assignmentService.getAssignments(semester);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AssignmentResponse createAssignment(@RequestBody final AssignmentCreateRequest request) {
        return assignmentService.createAssignment(request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteAssignment(@PathVariable final Long id) {
        assignmentService.deleteAssignment(id);
    }

    @PutMapping("/{id}/confirm")
    public AssignmentResponse confirmAssignment(@PathVariable final Long id) {
        return assignmentService.confirmAssignment(id);
    }
}
