
import json
import os
import pymssql


def respuesta(status, mensaje, datos=None):
    cuerpo = {"mensaje": mensaje}
    if datos:
        cuerpo.update(datos)

    return {
        "statusCode": status,
        "headers": {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Allow-Methods": "OPTIONS,POST"
        },
        "body": json.dumps(cuerpo, ensure_ascii=False)
    }


def lambda_handler(event, context):

    # Permitir solicitudes CORS
    if event.get("httpMethod") == "OPTIONS":
        return respuesta(200, "Solicitud permitida")

    # Leer los datos enviados por API Gateway
    try:
        body = event.get("body")

        if isinstance(body, str):
            datos = json.loads(body)
        elif isinstance(body, dict):
            datos = body
        else:
            datos = event

    except (json.JSONDecodeError, TypeError):
        return respuesta(400, "El formato JSON no es válido")

    nombre = str(datos.get("nombre", "")).strip()
    apellido = str(datos.get("apellido", "")).strip()
    correo = str(datos.get("correo", "")).strip()

    if not nombre or not apellido or not correo:
        return respuesta(400, "Todos los campos son obligatorios")

    # Obtener configuración de RDS
    servidor = os.environ.get("DB_SERVER")
    puerto = int(os.environ.get("DB_PORT", "1433"))
    base_datos = os.environ.get("DB_NAME")
    usuario = os.environ.get("DB_USER")
    password = os.environ.get("DB_PASSWORD")

    if not all([servidor, base_datos, usuario, password]):
        print("Faltan variables de entorno de conexión")
        return respuesta(500, "La configuración de la base de datos está incompleta")

    conexion = None

    try:
        # Conectar con SQL Server en Amazon RDS
        conexion = pymssql.connect(
            server=servidor,
            port=puerto,
            user=usuario,
            password=password,
            database=base_datos,
            login_timeout=10,
            timeout=15
        )

        cursor = conexion.cursor()

        # Registrar propietario y recuperar su identificador
        cursor.execute(
            """
            INSERT INTO dbo.Propietarios (Nombre, Apellido, Correo)
            OUTPUT INSERTED.IdPropietario
            VALUES (%s, %s, %s)
            """,
            (nombre, apellido, correo)
        )

        id_propietario = cursor.fetchone()[0]
        conexion.commit()
        cursor.close()

        return respuesta(
            201,
            "Propietario registrado correctamente",
            {"idPropietario": id_propietario}
        )

    except pymssql.IntegrityError:
        if conexion:
            conexion.rollback()
        return respuesta(409, "El correo ya se encuentra registrado")

    except Exception as error:
        print("Error al conectar o registrar en RDS:", str(error))
        if conexion:
            conexion.rollback()
        return respuesta(500, "No se pudo registrar el propietario en la base de datos")

    finally:
        if conexion:
            conexion.close()
