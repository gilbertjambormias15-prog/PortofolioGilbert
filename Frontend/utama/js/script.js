window.addEventListener("DOMContentLoaded", () => {
    loadPortfolio();
    navbarEffect();
    smoothScroll();
    contactForm();
});

async function loadPortfolio() {
    try {
        console.log("Mengambil data dari API...");
        const response = await fetch("/api/portfolio");
        const data = await response.json();
        
        console.log("✅ DATA DITERIMA:", data); // Cek di Console (F12)

        if (data.error) {
            console.error("Error dari API:", data.error);
            return;
        }

        tampilHero(data.profile);
        tampilAbout(data.profile);
        tampilSkills(data.skills);
        tampilExperiences(data.experiences);
        tampilProjects(data.projects);

    } catch (error) {
        console.error("❌ Gagal memuat data:", error);
    }
}

function tampilHero(profile) {
    document.getElementById("hero-content").innerHTML = `
        <h1>Hi, I'm <span style="color: #1e90ff !important;">${profile.nama || 'Gilbert'}</span></h1>
        <p>${profile.deskripsi || 'Mahasiswa yang passionate di bidang teknologi dan seni.'}</p>
    `;
    document.getElementById("profile-photo").src = profile.foto || 'https://via.placeholder.com/350';
}

function tampilAbout(profile) {
    document.getElementById("about-photo").src = profile.foto || 'https://via.placeholder.com/350';
    document.getElementById("about-name").textContent = profile.nama || 'Gilbert Jambormias';
    document.getElementById("about-desc").textContent = profile.deskripsi || 'Deskripsi tidak tersedia.';
    document.getElementById("about-email").textContent = profile.email || '-';
    document.getElementById("about-phone").textContent = profile.telepon || '-';
    document.getElementById("about-address").textContent = profile.alamat || '-';
    
    const pendidikan = `${profile.universitas || 'Universitas'} - ${profile.program_studi || 'Prodi'} (Semester ${profile.semester || '-'})`;
    document.getElementById("about-education").textContent = pendidikan;
}

function tampilSkills(skills) {
    const container = document.getElementById("skills-container");
    if (!skills || skills.length === 0) {
        container.innerHTML = "<p>Belum ada data skill.</p>";
        return;
    }
    container.innerHTML = skills.map(skill => `
        <div class="card">
            <h3><i class="${skill.icon_class || 'fas fa-code'}"></i> ${skill.nama_skill}</h3>
            <p>Level: ${skill.level_skill}%</p>
        </div>
    `).join("");
}

function tampilExperiences(experiences) {
    const container = document.getElementById("experiences-container");
    if (!experiences || experiences.length === 0) {
        container.innerHTML = "<p>Belum ada pengalaman.</p>";
        return;
    }
    container.innerHTML = experiences.map(exp => `
        <div class="card">
            <h2>${exp.posisi}</h2>
            <h4>${exp.perusahaan}</h4>
            <br>
            <small><i class="fas fa-calendar"></i> ${exp.durasi}</small>
            <br><br>
            <p>${exp.deskripsi}</p>
        </div>
    `).join("");
}

function tampilProjects(projects) {
    const container = document.getElementById("projects-container");
    if (!container) return; // Mencegah error jika tidak di halaman utama
    
    if (!projects || projects.length === 0) {
        container.innerHTML = "<p style='text-align:center;'>Belum ada proyek.</p>";
        return;
    }
    
    container.innerHTML = projects.map(project => {
        const imgUrl = project.gambar_url && project.gambar_url.trim() !== "" 
            ? project.gambar_url 
            : "https://via.placeholder.com/400x220/4682B4/FFFFFF?text=" + encodeURIComponent(project.judul || "Project");
        
        return `
        <div class="card">
            <img src="${imgUrl}" alt="${project.judul}" onerror="this.src='https://via.placeholder.com/400x220/4682B4/FFFFFF?text=Error'">
            <h3>${project.judul}</h3>
            <br>
            <p>${project.deskripsi}</p>
            <br>
            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                ${project.link_project ? `<a href="${project.link_project}" target="_blank" class="btn" style="padding: 8px 15px; font-size: 14px; text-decoration: none;">GitHub</a>` : ''}
                ${project.demo_link ? `<a href="${project.demo_link}" target="_blank" class="btn" style="padding: 8px 15px; font-size: 14px; background: #1e90ff; text-decoration: none;">Live Demo</a>` : ''}
            </div>
        </div>
    `}).join("");
}