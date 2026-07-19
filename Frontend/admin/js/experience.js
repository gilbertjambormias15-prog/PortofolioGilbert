let editId = null;

// Load data saat halaman dibuka
document.addEventListener("DOMContentLoaded", () => {
    loadExperience();
});

// LOAD ALL EXPERIENCES
async function loadExperience() {
    try {
        const res = await fetch("/api/experiences");
        const data = await res.json();
        
        const experiences = Array.isArray(data) ? data : (data.data || []);
        let html = "";

        if (experiences.length === 0) {
            html = `<tr><td colspan="5" style="text-align:center; padding: 20px;">Belum ada data pengalaman.</td></tr>`;
        } else {
            experiences.forEach((item, index) => {
                html += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${item.durasi || '-'}</td>
                    <td><strong>${item.posisi || '-'}</strong></td>
                    <td>${item.perusahaan || '-'}</td>
                    <td class="action">
                        <button class="btn-edit" onclick="editExperience(${item.id})">
                            <i class="fa-solid fa-pen"></i> Edit
                        </button>
                        <button class="btn-delete" onclick="deleteExperience(${item.id})">
                            <i class="fa-solid fa-trash"></i> Hapus
                        </button>
                    </td>
                </tr>
                `;
            });
        }

        const tableBody = document.getElementById("experienceTable");
        if (tableBody) {
            tableBody.innerHTML = html;
        }

    } catch (err) {
        console.error("❌ Error loading experience:", err);
    }
}

// SAVE EXPERIENCE (CREATE/UPDATE)
async function saveExperience() {
    const data = {
        durasi: document.getElementById("durasi").value,
        posisi: document.getElementById("posisi").value,
        perusahaan: document.getElementById("perusahaan").value,
        deskripsi: document.getElementById("deskripsi").value
    };

    // Validasi
    if (!data.durasi || !data.posisi || !data.perusahaan) {
        alert("⚠️ Harap lengkapi semua field yang wajib diisi!");
        return;
    }

    try {
        let res;
        if (editId == null) {
            // CREATE
            res = await fetch("/api/experiences", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });
        } else {
            // UPDATE
            res = await fetch(`/api/experiences/${editId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });
        }

        const result = await res.json();

        if (res.ok && result.success) {
            alert(editId == null ? "✅ Data berhasil ditambahkan!" : "✅ Data berhasil diperbarui!");
            resetForm();
            loadExperience();
        } else {
            alert("❌ Gagal menyimpan: " + (result.error || "Cek console"));
        }
    } catch (err) {
        console.error("❌ Error saving experience:", err);
        alert("Terjadi kesalahan jaringan.");
    }
}

// EDIT EXPERIENCE
async function editExperience(id) {
    try {
        const res = await fetch(`/api/experiences/${id}`);
        const data = await res.json();
        
        const item = Array.isArray(data) ? data[0] : data;

        editId = id;
        document.getElementById("durasi").value = item.durasi || "";
        document.getElementById("posisi").value = item.posisi || "";
        document.getElementById("perusahaan").value = item.perusahaan || "";
        document.getElementById("deskripsi").value = item.deskripsi || "";
        
        // Scroll ke form
        document.getElementById("durasi").scrollIntoView({ behavior: "smooth", block: "center" });
        
    } catch (err) {
        console.error("❌ Error fetching experience:", err);
        alert("Gagal memuat data untuk diedit.");
    }
}

// DELETE EXPERIENCE
async function deleteExperience(id) {
    if (!confirm("⚠️ Yakin ingin menghapus data ini?")) return;

    try {
        const res = await fetch(`/api/experiences/${id}`, {
            method: "DELETE"
        });

        const result = await res.json();

        if (res.ok && result.success) {
            alert("✅ Data berhasil dihapus!");
            if (editId === id) resetForm();
            loadExperience();
        } else {
            alert("❌ Gagal menghapus: " + (result.error || "Cek console"));
        }
    } catch (err) {
        console.error("❌ Error deleting experience:", err);
        alert("Terjadi kesalahan jaringan.");
    }
}

// RESET FORM
function resetForm() {
    editId = null;
    document.getElementById("durasi").value = "";
    document.getElementById("posisi").value = "";
    document.getElementById("perusahaan").value = "";
    document.getElementById("deskripsi").value = "";
}