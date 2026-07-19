from flask import Blueprint, request, jsonify
from model import Database

skills_bp = Blueprint('skills', __name__)

@skills_bp.route('/skills', methods=['GET'])
def get_skills():
    db = Database()
    try:
        data = db.execute_query("SELECT * FROM skills WHERE user_id = 1 ORDER BY id DESC", fetch=True)
        return jsonify(data if data else [])
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

@skills_bp.route('/skills/<int:id>', methods=['GET'])
def get_skill(id):
    db = Database()
    try:
        data = db.execute_query("SELECT * FROM skills WHERE id = %s", params=(id,), fetch=True)
        return jsonify(data[0] if data else {})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

@skills_bp.route('/skills', methods=['POST'])
def create_skill():
    data = request.json
    db = Database()
    try:
        query = "INSERT INTO skills (user_id, nama_skill, level_skill) VALUES (1, %s, %s)"
        db.execute_query(query, params=(data.get('nama_skill'), data.get('level_skill')))
        return jsonify({"success": True, "message": "Skill berhasil ditambahkan"}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

@skills_bp.route('/skills/<int:id>', methods=['PUT'])
def update_skill(id):
    data = request.json
    db = Database()
    try:
        query = "UPDATE skills SET nama_skill = %s, level_skill = %s WHERE id = %s"
        db.execute_query(query, params=(data.get('nama_skill'), data.get('level_skill'), id))
        return jsonify({"success": True, "message": "Skill berhasil diperbarui"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

@skills_bp.route('/skills/<int:id>', methods=['DELETE'])
def delete_skill(id):
    db = Database()
    try:
        db.execute_query("DELETE FROM skills WHERE id = %s", params=(id,))
        return jsonify({"success": True, "message": "Skill berhasil dihapus"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()