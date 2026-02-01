package echoTech.PortalServer.domain.user;

import echoTech.PortalServer.domain.rol.RoleEntity;
import jakarta.persistence.*;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "TBUSER")
@Getter @Setter
@EqualsAndHashCode @ToString
public class UserEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "IDUSER")
    private Long idUser;

    @Column(name = "EMAIL")
    private String Email;

    @Column(name = "PASSWORD")
    private String Password;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "IDROL", nullable = false)
    private RoleEntity rol;


}
