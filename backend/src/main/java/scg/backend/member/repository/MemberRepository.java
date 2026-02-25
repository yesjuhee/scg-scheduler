package scg.backend.member.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import scg.backend.member.domain.Member;

import java.util.List;
import java.util.UUID;

public interface MemberRepository extends JpaRepository<Member, UUID> {

    List<Member> findAllByIsActiveTrue();
}
