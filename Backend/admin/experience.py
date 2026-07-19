from flask import Blueprint, request, jsonify
from model import Database

experience_bp = Blueprint('experience', __name__)

# GET ALL
@experience_bp.route('/experiences', methods=['GET'])
def get_experiences():
    db = Database()
    try:
        data = db.execute_query("SELECT * FROM experiences WHERE user_id = 1 ORDER BY id DESC", fetch=True)
        return jsonify(data if data else [])
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

# GET BY ID
@experience_bp.route('/experiences/<int:id>', methods=['GET'])
def get_experience(id):
    db = Database()
    try:
        data = db.execute_query("SELECT * FROM experiences WHERE id = %s", params=(id,), fetch=True)
        return jsonify(data[0] if data else {})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

# POST (CREATE)
@experience_bp.route('/experiences', methods=['POST'])
def create_experience():
    data = request.json
    db = Database()
    try:
        query = """INSERT INTO experiences (user_id, posisi, perusahaan, durasi, deskripsi) 
                   VALUES (1, %s, %s, %s, %s)"""
        db.execute_query(query, params=(data.get('posisi'), data.get('perusahaan'), data.get('durasi'), data.get('deskripsi')))
        return jsonify({"success": True, "message": "Data berhasil ditambahkan"}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

# PUT (UPDATE)
@experience_bp.route('/experiences/<int:id>', methods=['PUT'])
def update_experience(id):
    data = request.json
    db = Database()
    try:
        query = """UPDATE experiences SET posisi = %s, perusahaan = %s, durasi = %s, deskripsi = %s WHERE id = %s"""
        db.execute_query(query, params=(data.get('posisi'), data.get('perusahaan'), data.get('durasi'), data.get('deskripsi'), id))
        return jsonify({"success": True, "message": "Data berhasil diperbarui"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

# DELETE
@experience_bp.route('/experiences/<int:id>', methods=['DELETE'])
def delete_experience(id):
    db = Database()
    try:
        db.execute_query("DELETE FROM experiences WHERE id = %s", params=(id,))
        return jsonify({"success": True, "message": "Data berhasil dihapus"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()