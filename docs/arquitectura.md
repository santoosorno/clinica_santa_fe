# Arquitectura cliente-servidor y CRUD con procedimientos almacenados

- El frontend (desplegado en Vercel) consume API REST en el backend (Node.js/Express o PHP) mediante fetch/AJAX.
- El backend delega operaciones de base de datos exclusivamente a procedimientos almacenados (SP) para cumplimiento académico.
- Triggers en la BD realizan auditoría automática.
- Esto cumple la condición "cliente-servidor" y uso de SP y triggers.
