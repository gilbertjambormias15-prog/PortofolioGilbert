let editId = null;

// Jalankan saat halaman siap
document.addEventListener("DOMContentLoaded", () => {
    loadSkills();
});

// ==========================
// 1. LOAD DATA SKILLS
// ==========================
async function loadSkills() {
    try {
        const response = await fetch("/api/skills");
        const data = await response.json();
        
        const skills = Array.isArray(data) ? data : (data.data || []);
        let html = "";

        if (skills.length === 0) {
            html = `<tr><td colspan="4" style="text-align:center; padding: 20px;">Belum ada data skill. Klik "Tambah Skill".</td></tr>`;
        } else {
            skills.forEach((item, index) => {
                html += `
                    <tr>
                        <td>${index + 1}</td>
                        <td><strong>${item.nama_skill || '-'}</strong></td>
                        <td>
                            <span style="background:#e0f6ff; color:#1a3a52; padding:4px 10px; border-radius:8px; font-weight:600;">
                                ${item.level_skill || 0}%
                            </span>
                        </td>
                        <td class="action">
                            <button class="btn-edit" onclick="editSkill(${item.id})">
                                <i class="fa fa-pen"></i> Edit
                            </button>
                            <button class="btn-delete" onclick="deleteSkill(${item.id})">
                                <i class="fa fa-trash"></i> Hapus
                            </button>
                        </td>
                    </tr>
                `;
            });
        }

        const tableBody = document.getElementById("skillTable");
        if (tableBody) {
            tableBody.innerHTML = html;
        }

    } catch (error) {
        console.error("❌ Error loading skills:", error);
        alert("Gagal mengambil data skill dari server.");
    }
}

// ==========================
// 2. MODAL CONTROLS
// ==========================
function openModal() {
    editId = null;
    document.getElementById("modalTitle").innerText = "Tambah Skill Baru";
    document.getElementById("skillId").value = "";
    document.getElementById("skillName").value = "";
    document.getElementById("proficiency").value = "";
    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    editId = null;
    document.getElementById("modal").style.display = "none";
}

// Tutup modal jika klik di area gelap (luar box)
window.onclick = function(event) {
    const modal = document.getElementById("modal");
    if (event.target === modal) {
        closeModal();
    }
}

// ==========================
// 3. SIMPAN DATA (CREATE / UPDATE)
// ==========================
async function saveSkill() {
    const nama_skill = document.getElementById("skillName").value.trim();
    const level_skill = document.getElementById("proficiency").value.trim();

    // Validasi
    if (nama_skill === "" || level_skill === "") {
        alert("⚠️ Nama skill dan level proficiency wajib diisi!");
        return;
    }

    // Validasi angka
    const levelNumber = parseInt(level_skill);
    if (isNaN(levelNumber) || levelNumber < 0 || levelNumber > 100) {
        alert("⚠️ Level proficiency harus berupa ANGKA antara 0 sampai 100!");
        return;
    }

    const body = {
        nama_skill: nama_skill,
        level_skill: levelNumber
    };

    const submitBtn = document.querySelector("#modal .actions button:first-child");
    const originalText = submitBtn.innerText;
    submitBtn.innerText = "Menyimpan...";
    submitBtn.disabled = true;

    try {
        let response;
        if (editId == null) {
            // CREATE (Tambah Baru)
            response = await fetch("/api/skills", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            });
        } else {
            // UPDATE (Edit Data Lama)
            response = await fetch(`/api/skills/${editId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            });
        }

        const result = await response.json();

        if (response.ok && result.success) {
            alert(editId == null ? "✅ Skill berhasil ditambahkan!" : "✅ Skill berhasil diperbarui!");
            closeModal();
            loadSkills(); // Refresh tabel
        } else {
            alert("❌ Gagal menyimpan: " + (result.error || "Cek console browser"));
        }

    } catch (error) {
        console.error("❌ Error saving skill:", error);
        alert("Gagal menyimpan data. Periksa koneksi jaringan.");
    } finally {
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
    }
}

// ==========================
// 4. EDIT SKILL
// ==========================
async function editSkill(id) {
    try {
        const response = await fetch(`/api/skills/${id}`);
        const data = await response.json();
        
        const skill = Array.isArray(data) ? data[0] : data;

        editId = id;
        document.getElementById("modalTitle").innerText = "Edit Skill";
        document.getElementById("skillId").value = skill.id;
        document.getElementById("skillName").value = skill.nama_skill || "";
        document.getElementById("proficiency").value = skill.level_skill || "";
        
        document.getElementById("modal").style.display = "flex";

    } catch (error) {
        console.error("❌ Error fetching skill for edit:", error);
        alert("Gagal mengambil data untuk diedit.");
    }
}

// ==========================
// 5. DELETE SKILL
// ==========================
async function deleteSkill(id) {
    if (!confirm("⚠️ Yakin ingin menghapus skill ini?")) {
        return;
    }

    try {
        const response = await fetch(`/api/skills/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (response.ok && result.success) {
            alert("✅ Skill berhasil dihapus!");
            loadSkills(); // Refresh tabel
        } else {
            alert("❌ Gagal menghapus: " + (result.error || "Cek console"));
        }

    } catch (error) {
        console.error("❌ Error deleting skill:", error);
        alert("Gagal menghapus skill. Periksa koneksi jaringan.");
    }
}