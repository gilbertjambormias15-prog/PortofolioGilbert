from flask import Blueprint, jsonify
from model import Database

dashboard_bp = Blueprint('dashboard', __name__)

@dashboard_bp.route('/dashboard', methods=['GET'])
def get_dashboard_stats():
    db = Database()
    try:
        # Hitung jumlah data di masing-masing tabel untuk user_id = 1
        exp_count = db.execute_query("SELECT COUNT(*) as count FROM experiences WHERE user_id = 1", fetch=True)
        pro_count = db.execute_query("SELECT COUNT(*) as count FROM projects WHERE user_id = 1", fetch=True)
        skill_count = db.execute_query("SELECT COUNT(*) as count FROM skills WHERE user_id = 1", fetch=True)

        return jsonify({
            "experiences": exp_count[0]['count'] if exp_count else 0,
            "projects": pro_count[0]['count'] if pro_count else 0,
            "skills": skill_count[0]['count'] if skill_count else 0
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()