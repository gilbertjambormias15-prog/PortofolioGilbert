from flask import Blueprint, request, jsonify
import resend
from config import Config
from model import Database

contact_bp = Blueprint('contact', __name__)

@contact_bp.route('/contact', methods=['POST'])
def submit_contact():
    data = request.json
    
    nama = data.get('nama')
    email = data.get('email')
    pesan = data.get('pesan')
    
    # Validasi input
    if not nama or not email or not pesan:
        return jsonify({"error": "Semua field wajib diisi"}), 400
    
    db = Database()
    
    try:
        # 1️⃣ Simpan pesan ke Database TiDB
        query = """
            INSERT INTO contacts (nama, email, pesan)
            VALUES (%s, %s, %s)
        """
        db.execute_query(query, params=(nama, email, pesan))
        print(f"✅ Pesan disimpan ke database dari: {nama}")
        
        # 2️ Kirim Email via Resend
        resend.api_key = Config.RESEND_API_KEY
        
        email_params = {
            "from": Config.FROM_EMAIL,
            "to": Config.TO_EMAIL,
            "subject": f"📩 Pesan Baru dari Portfolio - {nama}",
            "html": f"""
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                    <div style="background: linear-gradient(135deg, #4682B4, #87CEEB); padding: 30px; border-radius: 10px 10px 0 0;">
                        <h1 style="color: white; margin: 0;">📩 Pesan Baru</h1>
                        <p style="color: white; margin: 10px 0 0 0;">Dari website portfolio Gilbert</p>
                    </div>
                    
                    <div style="background: white; padding: 30px; border: 1px solid #b8e0f2; border-radius: 0 0 10px 10px;">
                        <div style="margin-bottom: 20px;">
                            <strong style="color: #1a3a52;">👤 Nama:</strong>
                            <p style="margin: 5px 0; color: #2c5f7f;">{nama}</p>
                        </div>
                        
                        <div style="margin-bottom: 20px;">
                            <strong style="color: #1a3a52;"> Email:</strong>
                            <p style="margin: 5px 0; color: #2c5f7f;">{email}</p>
                        </div>
                        
                        <div style="margin-bottom: 20px;">
                            <strong style="color: #1a3a52;"> Pesan:</strong>
                            <div style="background: #f0f9ff; padding: 15px; border-radius: 8px; margin-top: 10px; color: #2c5f7f; line-height: 1.6;">
                                {pesan}
                            </div>
                        </div>
                        
                        <hr style="border: none; border-top: 1px solid #b8e0f2; margin: 20px 0;">
                        
                        <p style="color: #87CEEB; font-size: 12px; text-align: center;">
                            Pesan ini dikirim otomatis dari website portfolio Gilbert Jambormias
                        </p>
                    </div>
                </div>
            """
        }
        
        email_response = resend.Emails.send(email_params)
        
        print(f"✅ Email berhasil dikirim ke {Config.TO_EMAIL}")
        print(f"   Resend ID: {email_response.get('id')}")
        
        return jsonify({
            "success": True, 
            "message": "Pesan berhasil dikirim!"
        })
        
    except Exception as e:
        print(f"❌ Error: {str(e)}")
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()