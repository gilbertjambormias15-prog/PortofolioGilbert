// ====================================
// DASHBOARD.JS
// ====================================

document.addEventListener("DOMContentLoaded", () => {
    loadDashboard();
    loadLatest();
});

// ====================================
// LOAD STATISTIK DASHBOARD
// ====================================
async function loadDashboard() {
    try {
        // Pastikan endpoint ini ada di backend, atau gunakan /api/portfolio dan hitung length-nya
        const res = await fetch("/api/dashboard"); 
        
        // Jika backend belum punya route /api/dashboard khusus, kita bisa pakai fallback:
        // const res = await fetch("/api/portfolio"); 
        
        const data = await res.json();
        console.log("Dashboard Data:", data);

        // Jika backend mengembalikan angka langsung
        if (data.experiences !== undefined) {
            document.getElementById("total-experiences").innerText = data.experiences || 0;
            document.getElementById("total-projects").innerText = data.projects || 0;
            document.getElementById("total-skills").innerText = data.skills || 0;
        } 
        // Fallback jika backend mengembalikan array (hitung panjang array)
        else if (data.data) {
            document.getElementById("total-experiences").innerText = data.data.experiences?.length || 0;
            document.getElementById("total-projects").innerText = data.data.projects?.length || 0;
            document.getElementById("total-skills").innerText = data.data.skills?.length || 0;
        }

    } catch (err) {
        console.error("❌ Error loading dashboard stats:", err);
        // Fallback nilai 0 jika error
        document.getElementById("total-experiences").innerText = "0";
        document.getElementById("total-projects").innerText = "0";
        document.getElementById("total-skills").innerText = "0";
    }
}

// ====================================
// LOAD DATA TERBARU DI TABEL
// ====================================
async function loadLatest() {
    const tbody = document.getElementById("latest-data");
    if (!tbody) return; // Mencegah error jika elemen tidak ada

    tbody.innerHTML = '<tr><td colspan="3" style="text-align:center;">Memuat data...</td></tr>';

    try {
        let htmlContent = "";

        // 1. AMBIL EXPERIENCE TERBARU
        const expRes = await fetch("/api/experiences");
        const expData = await expRes.json();
        const experiences = Array.isArray(expData) ? expData : (expData.data || []);

        experiences.slice(0, 3).forEach(item => {
            htmlContent += `
                <tr>
                    <td><span style="background:#e0f6ff; color:#1a3a52; padding:4px 8px; border-radius:6px; font-size:12px; font-weight:600;">Experience</span></td>
                    <td><strong>${item.posisi || 'Tanpa Posisi'}</strong></td>
                    <td>${item.perusahaan || '-'}</td>
                </tr>
            `;
        });

        // 2. AMBIL PROJECT TERBARU
        const proRes = await fetch("/api/projects");
        const projectsData = await proRes.json();
        const projects = Array.isArray(projectsData) ? projectsData : (projectsData.data || []);

        projects.slice(0, 3).forEach(item => {
            // Gunakan nama_pryek atau judul sesuai database
            const namaProject = item.nama_pryek || item.judul || 'Tanpa Judul';
            htmlContent += `
                <tr>
                    <td><span style="background:#f0f9ff; color:#4682B4; padding:4px 8px; border-radius:6px; font-size:12px; font-weight:600;">Project</span></td>
                    <td><strong>${namaProject}</strong></td>
                    <td>${item.deskripsi ? item.deskripsi.substring(0, 30) + '...' : '-'}</td>
                </tr>
            `;
        });

        // 3. AMBIL SKILL TERBARU
        const skillRes = await fetch("/api/skills");
        const skillsData = await skillRes.json();
        const skills = Array.isArray(skillsData) ? skillsData : (skillsData.data || []);

        skills.slice(0, 3).forEach(item => {
            htmlContent += `
                <tr>
                    <td><span style="background:#e0f6ff; color:#1a3a52; padding:4px 8px; border-radius:6px; font-size:12px; font-weight:600;">Skill</span></td>
                    <td><strong>${item.nama_skill || 'Tanpa Nama'}</strong></td>
                    <td>Level: ${item.level_skill || '-'}</td>
                </tr>
            `;
        });

        // Masukkan semua ke tbody
        tbody.innerHTML = htmlContent || '<tr><td colspan="3" style="text-align:center;">Belum ada data.</td></tr>';

    } catch (err) {
        console.error("❌ Error loading latest data:", err);
        tbody.innerHTML = '<tr><td colspan="3" style="text-align:center; color:red;">Gagal memuat data.</td></tr>';
    }
}