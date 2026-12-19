document.addEventListener('DOMContentLoaded', () => {
    const serverIp = 'hausnetwork.r.enzonic.dev';
    const API_BASE_URL = 'https://stars-cuisine-workshop-hindu.trycloudflare.com/';

    // Toggle Menu Mobile
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // Cek Status Server Haus Network secara otomatis (di index.html)
    const statusBadge = document.getElementById('statusBadge');
    if (statusBadge) {
        fetch(`https://api.mcsrvstat.us/3/${serverIp}`)
            .then(res => res.json())
            .then(data => {
                if (data && data.online) {
                    const online = data.players ? data.players.online : 0;
                    const max = data.players ? data.players.max : 2000;
                    statusBadge.textContent = `SERVER ONLINE • ${online}/${max} PEMAIN AKTIF`;
                } else {
                    statusBadge.textContent = 'SERVER OFFLINE / MAINTENANCE';
                }
            })
            .catch(() => {
                statusBadge.textContent = 'HAUS NETWORK • JAVA & BEDROCK';
            });
    }

    // Fitur Salin IP Server (di index.html)
    const copyIpBtn = document.getElementById('copyIpBtn');
    if (copyIpBtn) {
        copyIpBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(serverIp).then(() => {
                const originalText = copyIpBtn.textContent;
                copyIpBtn.textContent = 'Tersalin!';
                copyIpBtn.style.backgroundColor = '#D62828';

                setTimeout(() => {
                    copyIpBtn.textContent = originalText;
                    copyIpBtn.style.backgroundColor = '#2A9D8F';
                }, 2000);
            });
        });
    }

    // Submit Vote & Langsung Kirim Reward via RCON Backend (di vote.html)
    const voteRewardForm = document.getElementById('voteRewardForm');
    const voteNotice = document.getElementById('voteNotice');
    const submitVoteBtn = document.getElementById('submitVoteBtn');

    if (voteRewardForm) {
        voteRewardForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const username = document.getElementById('voteUsername').value.trim();

            submitVoteBtn.disabled = true;
            submitVoteBtn.textContent = 'Mengirim Reward ke Server...';
            voteNotice.style.display = 'none';

            try {
                const response = await fetch(`${API_BASE_URL}/api/claim-vote`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username })
                });

                const result = await response.json();

                voteNotice.style.display = 'block';
                voteNotice.style.color = '#F5F5F5';
                voteNotice.style.backgroundColor = result.success ? '#2A9D8F' : '#D62828';
                voteNotice.textContent = result.message;
            } catch (error) {
                voteNotice.style.display = 'block';
                voteNotice.style.color = '#F5F5F5';
                voteNotice.style.backgroundColor = '#D62828';
                voteNotice.textContent = 'Gagal menghubungi API backend (http://node.bimxyz.my.id:3042). Pastikan server Node.js aktif.';
            } finally {
                submitVoteBtn.disabled = false;
                submitVoteBtn.textContent = 'Submit & Kirim Reward ke Game';
            }
        });
    }

    // Notifikasi Pilih Paket Store (di store.html)
    const storeNotice = document.getElementById('storeNotice');
    document.querySelectorAll('.buy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (!storeNotice) return;
            const item = btn.dataset.item;
            const price = btn.dataset.price;

            storeNotice.style.display = 'block';
            storeNotice.style.backgroundColor = '#6F4E37';
            storeNotice.style.color = '#F5F5F5';
            storeNotice.textContent = `Paket dipilih: ${item} (${price}) untuk server ${serverIp}. Silakan lanjutkan konfirmasi pembayaran ke admin #HAUS GANG.`;
        });
    });
});
