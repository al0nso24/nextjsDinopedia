CREATE DATABASE dinosaurios;
USE dinosaurios;

-- Tabla de dinosarurios
CREATE TABLE dinosauriofav (
	nro INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
	nom_dinosaurio VARCHAR(100) NOT NULL
)

SELECT * FROM dinosauriofav;

SELECT nom_dinosaurio, count(nom_dinosaurio) as total FROM dinosauriofav
GROUP BY nom_dinosaurio;

DELIMITER //
CREATE PROCEDURE buscarDinoxnumero(num int)
BEGIN
	SELECT nom_dinosaurio FROM dinosauriofav WHERE nro=num;
END //
DELIMITER ;

CALL buscarDinoxnumero('8')