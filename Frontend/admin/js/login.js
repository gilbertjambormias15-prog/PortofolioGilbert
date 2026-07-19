const form = document.getElementById("loginForm");

if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();
        const submitBtn = form.querySelector("button[type='submit']");

        // 1. Ubah tombol jadi loading agar user tahu sistem sedang memproses
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Memproses...';
        submitBtn.disabled = true;

        try {
            // Gunakan path relatif /api/login (lebih aman dari error undefined)
            const response = await fetch("/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            const data = await response.json();

            if (response.ok) {
                // Simpan token jika ada (untuk sesi admin)
                if (data.token) {
                    localStorage.setItem("token", data.token);
                    localStorage.setItem("role", data.role);
                }

                alert("✅ Login berhasil! Selamat datang, Admin.");
                
                // Redirect ke dashboard
                window.location.href = "dashboard.html";

            } else {
                // Jika password/username salah
                alert("❌ " + (data.message || "Username atau password salah"));
            }

        } catch (error) {
            console.error("Login Error:", error);
            alert("❌ Tidak dapat terhubung ke server. Pastikan aplikasi Flask sedang berjalan.");
        } finally {
            // 3. Kembalikan tombol ke kondisi semula
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}