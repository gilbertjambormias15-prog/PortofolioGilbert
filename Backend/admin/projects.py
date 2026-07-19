from flask import Blueprint, request, jsonify
from model import Database

projects_bp = Blueprint('projects', __name__)

@projects_bp.route('/projects', methods=['GET'])
def get_projects():
    db = Database()
    try:
        query = "SELECT * FROM projects WHERE user_id = 1 ORDER BY id DESC"
        data = db.execute_query(query, fetch=True)
        return jsonify(data if data else [])
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

@projects_bp.route('/projects/<int:id>', methods=['GET'])
def get_project(id):
    db = Database()
    try:
        query = "SELECT * FROM projects WHERE id = %s"
        data = db.execute_query(query, params=(id,), fetch=True)
        return jsonify(data[0] if data else {})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

@projects_bp.route('/projects', methods=['POST'])
def create_project():
    data = request.json
    db = Database()
    try:
        # SUDAH DITAMBAHKAN demo_link
        query = """
            INSERT INTO projects (user_id, judul, deskripsi, gambar_url, link_project, demo_link)
            VALUES (%s, %s, %s, %s, %s, %s)
        """
        db.execute_query(query, params=(
            1,  # user_id
            data.get('judul'),
            data.get('deskripsi'),
            data.get('gambar_url'),
            data.get('link_project'),
            data.get('demo_link')
        ))
        return jsonify({"success": True, "message": "Proyek berhasil ditambahkan"}), 201
    except Exception as e:
        print(f"❌ Error create project: {str(e)}")
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

@projects_bp.route('/projects/<int:id>', methods=['PUT'])
def update_project(id):
    data = request.json
    db = Database()
    try:
        # SUDAH DITAMBAHKAN demo_link
        query = """
            UPDATE projects SET 
                judul = %s,
                deskripsi = %s,
                gambar_url = %s,
                link_project = %s,
                demo_link = %s
            WHERE id = %s
        """
        db.execute_query(query, params=(
            data.get('judul'),
            data.get('deskripsi'),
            data.get('gambar_url'),
            data.get('link_project'),
            data.get('demo_link'),
            id
        ))
        return jsonify({"success": True, "message": "Proyek berhasil diperbarui"})
    except Exception as e:
        print(f"❌ Error update project: {str(e)}")
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()

@projects_bp.route('/projects/<int:id>', methods=['DELETE'])
def delete_project(id):
    db = Database()
    try:
        query = "DELETE FROM projects WHERE id = %s"
        db.execute_query(query, params=(id,))
        return jsonify({"success": True, "message": "Proyek berhasil dihapus"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()