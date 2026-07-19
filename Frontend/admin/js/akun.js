// ===============================
// API URL
// ===============================
const API_ENDPOINT = "/api/profile"; 

let profileId = null;

// ===============================
// LOAD DATA SAAT HALAMAN DIBUKA
// ===============================
document.addEventListener("DOMContentLoaded", loadProfile);

// ===============================
// AMBIL DATA PROFILE DARI DATABASE
// ===============================
async function loadProfile() {
    try {
        const response = await fetch(API_ENDPOINT);
        const data = await response.json();

        console.log("Data Profile dari API:", data);

        const profile = Array.isArray(data) ? data[0] : data;

        if (!profile || data.error) {
            console.warn("⚠️ Data profile tidak ditemukan");
            return;
        }

        profileId = profile.id;

        // Isi form dengan data dari database
        document.getElementById("nama_lengkap").value = profile.nama_lengkap || "";
        document.getElementById("nama_panggilan").value = profile.nama_panggilan || "";
        document.getElementById("email").value = profile.email || "";
        document.getElementById("telepon").value = profile.telepon || "";
        document.getElementById("tempat_lahir").value = profile.tempat_lahir || "";
        document.getElementById("tanggal_lahir").value = profile.tanggal_lahir || "";
        document.getElementById("universitas").value = profile.universitas || "";
        document.getElementById("fakultas").value = profile.fakultas || "";
        document.getElementById("prodi").value = profile.prodi || "";
        document.getElementById("semester").value = profile.semester || "";
        document.getElementById("alamat").value = profile.alamat || "";
        document.getElementById("deskripsi").value = profile.deskripsi || "";
        document.getElementById("foto_url").value = profile.foto_url || "";

        // Tampilkan preview foto
        const previewImg = document.getElementById("preview");
        if (profile.foto_url && previewImg) {
            previewImg.src = profile.foto_url;
            previewImg.style.display = "block";
        }

    } catch (error) {
        console.error("❌ Error loading profile:", error);
    }
}

// ===============================
// SIMPAN / UPDATE DATA
// ===============================
document.getElementById("profileForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const submitBtn = this.querySelector("button[type='submit']");
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Menyimpan...';
    submitBtn.disabled = true;

    const body = {
        nama_lengkap: document.getElementById("nama_lengkap").value,
        nama_panggilan: document.getElementById("nama_panggilan").value,
        email: document.getElementById("email").value,
        telepon: document.getElementById("telepon").value,
        tempat_lahir: document.getElementById("tempat_lahir").value,
        tanggal_lahir: document.getElementById("tanggal_lahir").value,
        universitas: document.getElementById("universitas").value,
        fakultas: document.getElementById("fakultas").value,
        prodi: document.getElementById("prodi").value,
        semester: document.getElementById("semester").value,
        alamat: document.getElementById("alamat").value,
        deskripsi: document.getElementById("deskripsi").value,
        foto_url: document.getElementById("foto_url").value
    };

    try {
        let response;

        if (profileId) {
            response = await fetch(`${API_ENDPOINT}/${profileId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            });
        } else {
            response = await fetch(API_ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            });
        }

        const result = await response.json();

        if (response.ok && result.success) {
            alert("✅ Data profil berhasil diperbarui!");
            loadProfile();
        } else {
            alert("❌ Gagal menyimpan: " + (result.error || "Cek console browser"));
        }

    } catch (error) {
        console.error("❌ Error saving profile:", error);
        alert("Gagal menyimpan data.");
    } finally {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
});

// ===============================
// PREVIEW FOTO REAL-TIME
// ===============================
const fotoInput = document.getElementById("foto_url");
const previewImg = document.getElementById("preview");

if (fotoInput && previewImg) {
    fotoInput.addEventListener("input", function () {
        if (this.value.trim() !== "") {
            previewImg.src = this.value;
            previewImg.style.display = "block";
        } else {
            previewImg.style.display = "none";
            previewImg.src = "";
        }
    });
}