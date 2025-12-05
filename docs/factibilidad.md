# Estudio de factibilidad

## Factibilidad técnica
- Requisitos técnicos mínimos: Servidor con Node.js >= 14 o PHP 7.4, base de datos MySQL/MariaDB, espacio de hosting para frontend (Vercel) y backend (Render/Heroku/Server).<br>
- Dependencias: Express (Node.js) o PHP, MySQL, drivers, librerías para autenticación (bcrypt), y cliente HTTP para enviar emails (nodemailer).<br>
- Riesgos técnicos: integración de correo, migraciones de BD, y certificados SSL en entorno local.

## Factibilidad operativa
- Capacitación mínima al personal: 1 sesión de 1 hora para uso del panel. Interfaz amigable para recepcionistas.
- Requerimientos de operación: backup diario de BD; usuario responsable (admin).

## Factibilidad económica
- Costos estimados (anuales) para producción: hosting backend USD 60-200; base de datos gestionada USD 0-100 (según proveedor); dominio USD 10-15; certificados incluidos por hosting. Para la demo, costes = 0 usando cuentas gratuitas.

## Factibilidad legal
- Tratamiento de datos personales: respetar normativa local sobre protección de datos (evitar almacenar información sensible sin consentimiento). Para demo académico, usar datos ficticios.
- Recomendación: incluir política de privacidad si se pone en producción.
