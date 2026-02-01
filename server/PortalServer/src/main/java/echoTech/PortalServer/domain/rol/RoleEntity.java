package echoTech.PortalServer.domain.rol;

import jakarta.persistence.*;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "TBROLE")
@Getter @Setter
@EqualsAndHashCode @ToString
public class RoleEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "IDROLE")
    private Long idRole;

    @Column(name = "ROLENAME")
    private String roleName;

}
