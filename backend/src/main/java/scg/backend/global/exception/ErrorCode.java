package scg.backend.global.exception;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

@Getter
@RequiredArgsConstructor
public enum ErrorCode {

    MEMBER_NOT_FOUND(HttpStatus.NOT_FOUND, "회원을 찾을 수 없습니다."),
    INVALID_SEMESTER_FORMAT(HttpStatus.BAD_REQUEST, "올바르지 않은 학기 형식입니다."),
    ASSIGNMENT_NOT_FOUND(HttpStatus.NOT_FOUND, "배정을 찾을 수 없습니다."),
    MEMBER_NOT_AVAILABLE(HttpStatus.BAD_REQUEST, "해당 회원은 해당 타임에 가용시간이 없습니다."),
    DUPLICATE_ASSIGNMENT(HttpStatus.BAD_REQUEST, "해당 회원은 이미 해당 타임에 배정되어 있습니다.");

    private final HttpStatus status;
    private final String message;
}
