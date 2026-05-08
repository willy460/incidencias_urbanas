import psycopg2

def get_connection():
    return psycopg2.connect(
        host="localhost",
        database="incidencias_urbanas",
        user="postgres",
        password="ingeniero"
    )