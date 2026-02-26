package scg.backend.global.exception;

public record ErrorResponse(String code, String message) {

    public ErrorResponse(final ErrorCode errorCode) {
        this(errorCode.name(), errorCode.getMessage());
    }
}
