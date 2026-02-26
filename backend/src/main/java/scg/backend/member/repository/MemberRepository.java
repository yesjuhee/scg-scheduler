package scg.backend.member.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import scg.backend.member.domain.Member;

import java.util.List;

public interface MemberRepository extends JpaRepository<Member, Long> {

    List<Member> findAllByIsActiveTrue();
}
