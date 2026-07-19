async function uploadImage(file) {
    const formData = new FormData();

    // PERBAIKAN 1: Ganti "image" menjadi "file"
    // Ini HARUS sama persis dengan request.files['file'] di backend Flask
    formData.append("file", file);

    try {
        // PERBAIKAN 2: Gunakan path relatif "/api/upload"
        // Ini mencegah error "undefined/upload" jika variabel API_URL tidak terdefinisi
        const response = await fetch("/api/upload", {
            method: "POST",
            body: formData
        });

        const result = await response.json();
        
        // Kembalikan hasil agar bisa dicek di fungsi pemanggilnya
        return result;

    } catch (error) {
        console.error("❌ Error saat upload gambar:", error);
        return { error: "Gagal terhubung ke server untuk upload gambar" };
    }
}