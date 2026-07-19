import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    DEBUG = True
    SECRET_KEY = os.getenv("FLASK_SECRET_KEY", "GilbertSecretKey2026")
    
    TIDB_HOST = os.getenv("TIDB_HOST", "gateway01.ap-southeast-1.prod.aws.tidbcloud.com")
    TIDB_PORT = os.getenv("TIDB_PORT", "4000")
    TIDB_USER = os.getenv("TIDB_USER", "3yaERDKN3PbD3EF.root")
    TIDB_PASSWORD = os.getenv("TIDB_PASSWORD", "ZSWuZxZgQXz12LPV")
    TIDB_DATABASE = os.getenv("TIDB_DATABASE", "portfolio_db")
    
    CLOUDINARY_CLOUD_NAME = os.getenv("CLOUDINARY_CLOUD_NAME", "di6fffjrcx")
    CLOUDINARY_API_KEY = os.getenv("CLOUDINARY_API_KEY", "578537858811441")
    CLOUDINARY_API_SECRET = os.getenv("CLOUDINARY_API_SECRET", "MGXXW6BMmrSL8LHfCfc4xfwAytg")
    
    RESEND_API_KEY = os.getenv("RESEND_API_KEY", "re_AhGPm3n7_9XqZ21DXtUUDw7ECUQivs1dA")
    FROM_EMAIL = os.getenv("FROM_EMAIL", "onboarding@resend.dev")
    TO_EMAIL = os.getenv("TO_EMAIL", "gilbertjambormias15@gmail.com")