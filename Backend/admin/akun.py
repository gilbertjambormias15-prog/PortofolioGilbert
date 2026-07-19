from flask import Blueprint, request, jsonify
from model import Database

akun_bp = Blueprint('akun', __name__)

# GET - Ambil data profile
@akun_bp.route('/profile', methods=['GET'])
def get_profile():
    db = Database()
    try:
        profile = db.execute_query(
            "SELECT * FROM profiles WHERE user_id = 1 LIMIT 1",
            fetch=True
        )
        return jsonify(profile[0] if profile else {})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

# PUT - Update profile
@akun_bp.route('/profile/<int:id>', methods=['PUT'])
def update_profile(id):
    data = request.json
    db = Database()
    try:
        query = """
            UPDATE profiles SET 
                nama_lengkap = %s,
                nama_panggilan = %s,
                email = %s,
                telepon = %s,
                tempat_lahir = %s,
                tanggal_lahir = %s,
                universitas = %s,
                fakultas = %s,
                prodi = %s,
                semester = %s,
                alamat = %s,
                deskripsi = %s,
                foto_url = %s
            WHERE id = %s
        """
        db.execute_query(query, params=(
            data.get('nama_lengkap'),
            data.get('nama_panggilan'),
            data.get('email'),
            data.get('telepon'),
            data.get('tempat_lahir'),
            data.get('tanggal_lahir'),
            data.get('universitas'),
            data.get('fakultas'),
            data.get('prodi'),
            data.get('semester'),
            data.get('alamat'),
            data.get('deskripsi'),
            data.get('foto_url'),
            id
        ))
        return jsonify({"success": True, "message": "Data berhasil diupdate"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()