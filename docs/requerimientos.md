# Requerimientos

## Requerimientos funcionales (RF)
| ID | Requerimiento | Descripción |
|---:|---|---|
| RF1 | Registro de usuarios | Registrar usuarios con rol (admin, recepcionista, médico). |
| RF2 | Autenticación | Inicio de sesión con validación y sesiones. |
| RF3 | CRUD Pacientes | Crear, leer, actualizar, eliminar pacientes. |
| RF4 | CRUD Citas | Crear, leer, actualizar, eliminar citas (procedimientos almacenados). |
| RF5 | Gestión de servicios | Administrar tipos de servicio (consulta, laboratorio, pediatría). |
| RF6 | Visualizar reservas | Listar reservas filtrables por fecha y médico. |
| RF7 | Panel admin | Panel para ver estadísticas y gestionar usuarios. |
| RF8 | Exportar | Exportar lista de citas a CSV/PDF. |
| RF9 | Notificaciones | Notificar vía email (opcional) al paciente. |
| RF10 | Seguridad | Registro de auditoría de acciones críticas. |

## Requerimientos no funcionales (RNF)
| ID | Tipo | Descripción |
|---:|---:|---|
| RNF1 | Rendimiento | Responder operaciones CRUD en < 2s en condiciones normales. |
| RNF2 | Disponibilidad | Disponibilidad objetivo 99% para la demo (hosting separado para backend). |
| RNF3 | Seguridad | Almacenamiento de contraseñas con hashing, uso de HTTPS en producción. |
| RNF4 | Escalabilidad | Arquitectura cliente-servidor que permite escalar backend. |
| RNF5 | Usabilidad | Interfaz responsive y accesible. |
| RNF6 | Mantenibilidad | Código documentado y organizado por capas (routes, controllers, services). |
| RNF7 | Portabilidad | Backend desplegable en Heroku/Render/Vercel+Serverless o VPS. |
