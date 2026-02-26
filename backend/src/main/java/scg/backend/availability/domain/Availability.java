package scg.backend.availability.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;
import scg.backend.global.domain.DayOfWeek;
import scg.backend.global.domain.TimeSlot;
import scg.backend.member.domain.Member;

@Entity
@Table(name = "availabilities")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@EntityListeners(AuditingEntityListener.class)
public class Availability {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "member_id", nullable = false)
    private Member member;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 3)
    private DayOfWeek dayOfWeek;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 6)
    private TimeSlot timeSlot;

    @Column(nullable = false)
    private Boolean isPreferred;

    @Column(nullable = false, length = 10)
    private String semester;

    @CreatedDate
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    public Availability(
            final Member member,
            final DayOfWeek dayOfWeek,
            final TimeSlot timeSlot,
            final Boolean isPreferred,
            final String semester
    ) {
        this.member = member;
        this.dayOfWeek = dayOfWeek;
        this.timeSlot = timeSlot;
        this.isPreferred = isPreferred;
        this.semester = semester;
    }
}
