-- Audit log table (requerido por triggers)
CREATE TABLE IF NOT EXISTS audit_log (id INT AUTO_INCREMENT PRIMARY KEY, action_type VARCHAR(120), description TEXT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);

-- Stored Procedures (MySQL) - CRUD ejemplos

DELIMITER $$
CREATE PROCEDURE sp_create_patient(IN p_name VARCHAR(200), IN p_phone VARCHAR(30), IN p_email VARCHAR(120), IN p_birth DATE)
BEGIN
  INSERT INTO patients(full_name, phone, email, birthdate) VALUES(p_name, p_phone, p_email, p_birth);
  SELECT LAST_INSERT_ID() AS new_id;
END$$

CREATE PROCEDURE sp_read_patient(IN p_id INT)
BEGIN
  SELECT * FROM patients WHERE id = p_id;
END$$

CREATE PROCEDURE sp_update_patient(IN p_id INT, IN p_name VARCHAR(200), IN p_phone VARCHAR(30), IN p_email VARCHAR(120), IN p_birth DATE)
BEGIN
  UPDATE patients SET full_name=p_name, phone=p_phone, email=p_email, birthdate=p_birth WHERE id=p_id;
  SELECT ROW_COUNT() AS affected;
END$$

CREATE PROCEDURE sp_delete_patient(IN p_id INT)
BEGIN
  DELETE FROM patients WHERE id=p_id;
  SELECT ROW_COUNT() AS affected;
END$$

-- CRUD para appointments (crear usando procedimientos)
CREATE PROCEDURE sp_create_appointment(IN p_patient INT, IN p_doctor INT, IN p_service INT, IN p_datetime DATETIME)
BEGIN
  INSERT INTO appointments(patient_id, doctor_id, service_id, appointment_datetime) VALUES(p_patient, p_doctor, p_service, p_datetime);
  SELECT LAST_INSERT_ID() AS new_id;
END$$

DELIMITER ;


-- Triggers (5 ejemplos)
DELIMITER $$
CREATE TRIGGER trg_after_insert_appointment AFTER INSERT ON appointments
FOR EACH ROW
BEGIN
  INSERT INTO audit_log(action_type, description, created_at) VALUES('INSERT_APPOINTMENT', CONCAT('Cita ID=',NEW.id,' paciente=',NEW.patient_id), NOW());
END$$

CREATE TRIGGER trg_before_update_appointment BEFORE UPDATE ON appointments
FOR EACH ROW
BEGIN
  IF OLD.status <> NEW.status THEN
    INSERT INTO audit_log(action_type, description, created_at) VALUES('UPDATE_APPOINTMENT_STATUS', CONCAT('ID=',OLD.id,' from=',OLD.status,' to=',NEW.status), NOW());
  END IF;
END$$

CREATE TRIGGER trg_after_insert_patient AFTER INSERT ON patients
FOR EACH ROW
BEGIN
  INSERT INTO audit_log(action_type, description, created_at) VALUES('INSERT_PATIENT', CONCAT('Paciente ID=',NEW.id,' nombre=',NEW.full_name), NOW());
END$$

CREATE TRIGGER trg_after_update_patient AFTER UPDATE ON patients
FOR EACH ROW
BEGIN
  INSERT INTO audit_log(action_type, description, created_at) VALUES('UPDATE_PATIENT', CONCAT('Paciente ID=',NEW.id), NOW());
END$$

CREATE TRIGGER trg_after_delete_patient AFTER DELETE ON patients
FOR EACH ROW
BEGIN
  INSERT INTO audit_log(action_type, description, created_at) VALUES('DELETE_PATIENT', CONCAT('Paciente ID=',OLD.id), NOW());
END$$
DELIMITER ;
