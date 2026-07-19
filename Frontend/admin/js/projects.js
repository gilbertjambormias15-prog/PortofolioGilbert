let editId = null;

document.addEventListener("DOMContentLoaded", () => {
    const preview = document.getElementById("preview");
    if (preview) preview.style.display = "none";
    loadProjects();
});

async function loadProjects() {
    try {
        const res = await fetch("/api/projects");
        const data = await res.json();
        const projects = Array.isArray(data) ? data : (data.data || []);
        
        const tbody = document.getElementById("projectTable");
        if (!tbody) return;

        if (projects.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:20px;">Belum ada data</td></tr>`;
            return;
        }

        let html = "";
        projects.forEach((p, i) => {
            const img = p.gambar_url && p.gambar_url.trim() !== "" 
                ? p.gambar_url 
                : "https://via.placeholder.com/90x60?text=No+Img";
            
            const judul = p.judul || "Tanpa Judul";
            const github = p.link_project || '#';
            const demo = p.demo_link || '#';
            
            html += `<tr>
                <td>${i + 1}</td>
                <td>
                    <img src="${img}" 
                         onerror="this.src='https://via.placeholder.com/90x60?text=Error'"
                         style="width:90px;height:60px;object-fit:cover;border-radius:8px;border:2px solid #b8e0f2;">
                </td>
                <td><strong>${judul}</strong></td>
                <td><a href="${github}" target="_blank" style="color:#4682B4;">GitHub</a></td>
                <td><a href="${demo}" target="_blank" style="color:#1e90ff;">Demo</a></td>
                <td>
                    <button class="btn-edit" onclick="editProject(${p.id})"><i class="fa fa-pen"></i> Edit</button>
                    <button class="btn-delete" onclick="deleteProject(${p.id})"><i class="fa fa-trash"></i> Hapus</button>
                </td>
            </tr>`;
        });
        tbody.innerHTML = html;
    } catch (err) {
        console.error("❌ Error load projects:", err);
    }
}

async function saveProject() {
    const judul = document.getElementById("judul").value.trim();
    
    if (!judul) {
        alert("⚠️ Judul proyek wajib diisi!");
        return;
    }

    const btn = document.querySelector("button[onclick='saveProject()']");
    if (btn) {
        btn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Menyimpan...';
        btn.disabled = true;
    }

    try {
        // Ambil URL gambar langsung dari input text (TIDAK PAKAI UPLOAD FILE LAGI)
        const imageUrl = document.getElementById("gambar_url").value.trim();

        const data = {
            judul: judul,
            deskripsi: document.getElementById("deskripsi").value || "",
            gambar_url: imageUrl,
            link_project: document.getElementById("link_project").value || "",
            demo_link: document.getElementById("demo_link").value || ""
        };

        const url = editId ? `/api/projects/${editId}` : "/api/projects";
        const method = editId ? "PUT" : "POST";

        const res = await fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await res.json();

        if (res.ok && result.success) {
            alert("✅ " + (editId ? "Proyek berhasil diupdate!" : "Proyek berhasil ditambahkan!"));
            resetForm();
            loadProjects();
        } else {
            alert("❌ Gagal: " + (result.error || "Cek console"));
        }
    } catch (err) {
        console.error("❌ Error:", err);
        alert("❌ Error: " + err.message);
    } finally {
        if (btn) {
            btn.innerHTML = '<i class="fa fa-save"></i> Simpan';
            btn.disabled = false;
        }
    }
}

async function editProject(id) {
    try {
        const res = await fetch(`/api/projects/${id}`);
        const data = await res.json();
        const p = Array.isArray(data) ? data[0] : data;

        editId = id;
        const imageUrl = p.gambar_url || "";

        document.getElementById("judul").value = p.judul || "";
        document.getElementById("deskripsi").value = p.deskripsi || "";
        document.getElementById("link_project").value = p.link_project || "";
        document.getElementById("demo_link").value = p.demo_link || "";
        document.getElementById("gambar_url").value = imageUrl;

        const preview = document.getElementById("preview");
        if (preview && imageUrl) {
            preview.src = imageUrl;
            preview.style.display = "block";
        } else if (preview) {
            preview.style.display = "none";
        }
    } catch (err) {
        console.error("❌ Error edit:", err);
        alert("Gagal memuat data");
    }
}

async function deleteProject(id) {
    if (!confirm("⚠️ Yakin hapus?")) return;
    try {
        const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
        const result = await res.json();
        if (res.ok && result.success) {
            alert("✅ Project dihapus!");
            if (editId === id) resetForm();
            loadProjects();
        } else {
            alert("❌ Gagal menghapus");
        }
    } catch (err) {
        console.error("❌ Error:", err);
    }
}

function resetForm() {
    editId = null;
    document.getElementById("projectId").value = "";
    document.getElementById("judul").value = "";
    document.getElementById("deskripsi").value = "";
    document.getElementById("link_project").value = "";
    document.getElementById("demo_link").value = "";
    document.getElementById("gambar_url").value = "";
    
    const preview = document.getElementById("preview");
    if (preview) {
        preview.src = "";
        preview.style.display = "none";
    }
}

// Preview gambar otomatis saat URL diketik/dipaste
const gambarUrlInput = document.getElementById("gambar_url");
if (gambarUrlInput) {
    gambarUrlInput.addEventListener("input", function () {
        const preview = document.getElementById("preview");
        if (preview) {
            if (this.value.trim() !== "") {
                preview.src = this.value.trim();
                preview.style.display = "block";
            } else {
                preview.style.display = "none";
            }
        }
    });
}