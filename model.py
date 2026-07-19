import pymysql
from config import Config
import ssl


class Database:

    def __init__(self):
        try:
            # Buat SSL context untuk TiDB Cloud
            ssl_context = ssl.create_default_context()
            ssl_context.check_hostname = False
            ssl_context.verify_mode = ssl.CERT_NONE
            
            # Koneksi ke TiDB Cloud dengan SSL
            self.conn = pymysql.connect(
                host=Config.TIDB_HOST,
                port=int(Config.TIDB_PORT),
                user=Config.TIDB_USER,
                password=Config.TIDB_PASSWORD,
                database=Config.TIDB_DATABASE,
                ssl=ssl_context,  # WAJIB untuk TiDB Cloud
                cursorclass=pymysql.cursors.DictCursor,
                autocommit=True,
                connect_timeout=10
            )
            print("✓ Koneksi database berhasil!")
        except Exception as e:
            print(f"✗ Error koneksi database: {e}")
            raise

    def execute_query(self, query, params=None, fetch=False):
        try:
            with self.conn.cursor() as cursor:
                cursor.execute(query, params)
                
                if fetch:
                    return cursor.fetchall()
                
                self.conn.commit()
                return None
        except Exception as e:
            print(f" Error query: {e}")
            print(f"Query: {query}")
            raise

    def close(self):
        if self.conn:
            self.conn.close()