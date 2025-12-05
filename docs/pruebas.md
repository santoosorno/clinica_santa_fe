# Plan de Pruebas de Software

## Tipos de pruebas
- Pruebas unitarias: controladores y servicios (backend).
- Pruebas de integración: endpoints CRUD y flujo de reservas.
- Pruebas funcionales: interfaz y flujos principales (reservar cita, login).
- Pruebas de aceptación: checklist para el profesor.

## Casos de prueba (ejemplo)
1. **Login - correcto**: usuario demo/1234 -> debe mostrar éxito.
2. **Crear paciente**: enviar datos válidos -> debe guardarse en BD.
3. **Crear cita**: seleccionar paciente, servicio y fecha -> cita creada.
4. **Cancelar cita**: cambiar estado a cancelada -> estado actualizado.
5. **Seguridad**: intentar acceder a rutas admin sin token -> denegar.
