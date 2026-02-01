package echoTech.PortalServer.repository.user;

import echoTech.PortalServer.domain.user.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<UserEntity, Long> {

}
