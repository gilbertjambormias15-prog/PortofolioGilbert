from flask import Blueprint, request, jsonify
import cloudinary
import cloudinary.uploader
from config import Config

# Buat Blueprint
upload_bp = Blueprint('upload', __name__)

# Konfigurasi Cloudinary
cloudinary.config(
    cloud_name=Config.CLOUDINARY_CLOUD_NAME,
    api_key=Config.CLOUDINARY_API_KEY,
    api_secret=Config.CLOUDINARY_API_SECRET
)

@upload_bp.route('/upload', methods=['POST'])
def upload_image():
    # 1. Cek apakah ada file dengan key "file"
    if 'file' not in request.files:
        return jsonify({"error": "Tidak ada file yang diupload"}), 400
    
    file = request.files['file']
    
    # 2. Cek apakah file memiliki nama
    if file.filename == '':
        return jsonify({"error": "Nama file kosong"}), 400

    try:
        # 3. Upload ke Cloudinary
        upload_result = cloudinary.uploader.upload(file)
        
        # 4. Kembalikan URL gambar yang berhasil diupload
        return jsonify({
            "success": True,
            "url": upload_result['secure_url']
        })
    except Exception as e:
        print(f"Cloudinary Error: {e}")
        return jsonify({"error": str(e)}), 500