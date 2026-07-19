from flask import Blueprint, jsonify, request
from model import Database

profiles_bp = Blueprint('profiles', __name__)

# ==========================
# GET PROFILE (untuk frontend akun.html)
# ==========================
@profiles_bp.route('/profile', methods=['GET'])
def get_profile():
    db = Database()
    try:
        query = "SELECT * FROM profiles WHERE user_id = 1 LIMIT 1"
        result = db.execute_query(query, fetch=True)
        
        # Kembalikan satu object, bukan array
        if result and len(result) > 0:
            return jsonify(result[0])
        else:
            return jsonify({"error": "Profile tidak ditemukan"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

# ==========================
# GET ALL PROFILES (untuk admin list)
# ==========================
@profiles_bp.route('/profiles', methods=['GET'])
def get_all_profiles():
    db = Database()
    try:
        query = "SELECT * FROM profiles ORDER BY id DESC"
        result = db.execute_query(query, fetch=True)
        return jsonify(result if result else [])
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

# ==========================
# CREATE PROFILE
# ==========================
@profiles_bp.route('/profile', methods=['POST'])
def create_profile():
    data = request.json
    db = Database()
    try:
        query = """
            INSERT INTO profiles 
            (user_id, nama_lengkap, nama_panggilan, email, telepon, 
             tempat_lahir, tanggal_lahir, universitas, fakultas, prodi, 
             semester, alamat, deskripsi, foto_url)
            VALUES (1, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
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
            data.get('foto_url')
        ))
        return jsonify({"success": True, "message": "Profil berhasil ditambahkan"}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

# ==========================
# UPDATE PROFILE
# ==========================
@profiles_bp.route('/profile/<int:id>', methods=['PUT'])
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
        return jsonify({"success": True, "message": "Profil berhasil diperbarui"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

# ==========================
# DELETE PROFILE
# ==========================
@profiles_bp.route('/profile/<int:id>', methods=['DELETE'])
def delete_profile(id):
    db = Database()
    try:
        query = "DELETE FROM profiles WHERE id = %s"
        db.execute_query(query, params=(id,))
        return jsonify({"success": True, "message": "Profil berhasil dihapus"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()