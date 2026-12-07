# Arquitectura AWS – VetCare

## 1. Región
- Proveedor: Amazon Web Services (AWS).
- Región: US East (N. Virginia).
- Código: us-east-1.

## 2. Base de datos – Amazon RDS
- Motor: Microsoft SQL Server Express.
- Versión: SQL Server 2019.
- Identificador de instancia: dweb.
- Base de datos: VetCare.
- Puerto: 1433.

La base de datos almacena la información de propietarios, mascotas y citas.

## 3. Función AWS Lambda
- Nombre: VetCare_RegistrarPropietario.
- Runtime: Python 3.13.
- Arquitectura: x86_64.
- Handler: lambda_function.lambda_handler.
- Librería de conexión: pymssql 2.4.7.
- Capa configurada: VetCare-pymssql.

La función recibe los datos del propietario, valida los campos obligatorios y registra la información en SQL Server mediante una conexión a Amazon RDS.

## 4. API Gateway
- API: VetCare_API.
- Entorno: dev.
- Método: POST.
- Recurso: /propietarios.

La API permite que el frontend Angular envíe solicitudes para registrar propietarios.

## 5. Comunicación de componentes

El flujo de registro es:

1. El usuario completa el formulario de propietarios en Angular.
2. Angular envía una solicitud HTTP POST a API Gateway.
3. API Gateway invoca la función AWS Lambda.
4. Lambda valida los datos recibidos.
5. Lambda se conecta a Amazon RDS.
6. SQL Server registra el propietario y devuelve su identificador.
7. Lambda responde al frontend con el resultado de la operación.

## 6. Base de datos

La base de datos VetCare contiene las siguientes tablas:

- Propietarios: almacena los datos de los propietarios.
- Mascotas: almacena las mascotas asociadas a cada propietario.
- Citas: almacena las citas asociadas a cada mascota.

Se han definido claves primarias y relaciones mediante claves foráneas.

## 7. Estado de implementación

- Registro de propietarios: integrado y probado con AWS Lambda, API Gateway y RDS.
- Módulo de mascotas: interfaz desarrollada; integración con RDS pendiente.
- Módulo de citas: interfaz desarrollada; actualmente utiliza almacenamiento local del navegador.
- Administración: interfaz incluida en el proyecto; funcionalidades pendientes de validación.

## 8. Seguridad

Las credenciales de conexión a la base de datos se configuran mediante variables de entorno de Lambda. No deben publicarse contraseñas, claves de acceso ni archivos de credenciales en el repositorio.

## 9. Archivos de respaldo y documentación

- AWS/Lambda/VetCare_RegistrarPropietario.py
- AWS/SQL/VetCare_Estructura.sql
- AWS/Documentacion/Arquitectura_AWS.md
- AWS/Evidencias/

La infraestructura desplegada permanece en la cuenta AWS. El repositorio contiene el código y la documentación del proyecto.