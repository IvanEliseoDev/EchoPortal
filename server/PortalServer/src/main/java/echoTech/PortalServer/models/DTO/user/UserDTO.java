package echoTech.PortalServer.models.DTO.user;

import jakarta.validation.constraints.*;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Getter @Setter
@EqualsAndHashCode @ToString
public class UserDTO {

    private Long idUser;

    @NotBlank(message = "Email is blank")
    @Email(message = "El formato del correo es inválido.")
    @Size(max = 300, message = "El correo no puede exceder los 300 caracteres.")
    private String Email;

    @NotBlank(message = "Password is blank")
    @Size(max = 500, message = "la contraseña no puede exceder los 300 caracteres.")
    private String Password;

    @NotNull(message = "ID_Role is null")
    @Positive
    private Integer idRole;
}
