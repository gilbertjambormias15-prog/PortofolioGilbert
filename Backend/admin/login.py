from flask import Blueprint, request, jsonify
from model import Database

login_bp = Blueprint('login', __name__)

@login_bp.route('/login', methods=['POST'])
def login():
    data = request.json
    username = data.get('username')
    password = data.get('password')

    if not username or not password:
        return jsonify({"message": "Username dan password wajib diisi"}), 400

    db = Database()
    try:
        # Cek apakah user ada di database
        query = "SELECT id, username, password_hash, role FROM users WHERE username = %s"
        user = db.execute_query(query, params=(username,), fetch=True)

        if user and len(user) > 0:
            user_data = user[0]
            
            # Cek password (Sesuai data dummy kita sebelumnya, password_hash = 'admin123')
            # Catatan: Untuk proyek production, gunakan werkzeug.security.check_password_hash
            if user_data['password_hash'] == password:
                return jsonify({
                    "message": "Login berhasil",
                    "token": "portfolio_admin_token_secure_123", # Dummy token
                    "role": user_data['role']
                }), 200
            else:
                return jsonify({"message": "Password yang Anda masukkan salah"}), 401
        else:
            return jsonify({"message": "Username tidak ditemukan"}), 401

    except Exception as e:
        print(f"Login Error: {e}")
        return jsonify({"message": "Terjadi kesalahan pada server", "error": str(e)}), 500
    finally:
        db.close()