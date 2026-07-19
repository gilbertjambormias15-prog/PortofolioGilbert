from flask import Blueprint, jsonify
from model import Database

profil_bp = Blueprint('profil', __name__)

@profil_bp.route('/portfolio', methods=['GET'])
def get_portfolio():
    print("=== MEMULAI REQUEST /api/portfolio ===")
    db = Database()

    try:
        # 1. Ambil Profile (sesuai ERD baru: tabel 'profiles')
        profile = db.execute_query("SELECT * FROM profiles WHERE user_id = 1 LIMIT 1", fetch=True)
        
        # 2. Ambil Skills
        skills = db.execute_query("SELECT * FROM skills WHERE user_id = 1", fetch=True)
        
        # 3. Ambil Experiences
        experiences = db.execute_query("SELECT * FROM experiences WHERE user_id = 1 ORDER BY id DESC", fetch=True)
        
        # 4. Ambil Projects
        projects = db.execute_query("SELECT * FROM projects WHERE user_id = 1 ORDER BY id DESC", fetch=True)

        # Format data agar cocok dengan yang diharapkan JavaScript
        profile_data = {}
        if profile:
            p = profile[0]
            profile_data = {
                "nama": p.get('nama_lengkap', 'Gilbert Jambormias'),
                "email": p.get('email', ''),
                "telepon": p.get('telepon', ''),
                "alamat": p.get('alamat', ''),
                "deskripsi": f"Mahasiswa {p.get('prodi', 'Sistem Informasi')} semester {p.get('semester', '4')} di {p.get('universitas', 'UKSW')}. Passionate di bidang teknologi dan seni.",
                "foto": p.get('foto_url', 'https://via.placeholder.com/350x350/4682B4/FFFFFF?text=Profile'),
                "universitas": p.get('universitas', ''),
                "program_studi": p.get('prodi', ''),
                "semester": p.get('semester', '')
            }

        response = {
            "profile": profile_data,
            "skills": skills if skills else [],
            "experiences": experiences if experiences else [],
            "projects": projects if projects else []
        }

        print("=== DATA BERHASIL DIKIRIM ===")
        return jsonify(response)

    except Exception as e:
        print(f"=== ERROR TERJADI ===")
        print(f"Error: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500
    finally:
        db.close()