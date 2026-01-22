// Sayfanın tamamen yüklenmesini bekliyoruz (Mühendislik standardı)
document.addEventListener('DOMContentLoaded', () => {
    const cryptoGrid = document.getElementById('crypto-grid');
    const refreshBtn = document.getElementById('refresh-btn');
    const modal = document.getElementById('payment-modal');
    const closeBtn = document.querySelector('.close-btn');
    const selectedCoinText = document.getElementById('selected-coin');

    // 1. API VERİSİNİ ÇEKEN FONKSİYON
    async function fetchPrices() {
        try {
            const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,ripple&vs_currencies=usd&include_24hr_change=true');
            const data = await response.json();
            displayData(data);
        } catch (error) {
            console.error("Hata:", error);
            cryptoGrid.innerHTML = `<p style="color:red">Veri alınamadı.</p>`;
        }
    }

    // 2. VERİLERİ EKRANA BASAN FONKSİYON
    function displayData(data) {
        cryptoGrid.innerHTML = ''; 
        Object.entries(data).forEach(([coin, info]) => {
            const card = document.createElement('div');
            card.className = 'crypto-card';
            card.innerHTML = `
                <h3>${coin.toUpperCase()}</h3>
                <p style="font-size: 1.5rem; font-weight: bold;">$${info.usd.toLocaleString()}</p>
                <p style="color: ${info.usd_24h_change > 0 ? '#4ade80' : '#f87171'}">
                    24s Değişim: %${info.usd_24h_change.toFixed(2)}
                </p>
                <button class="buy-btn" data-coin="${coin}" data-price="${info.usd}">Satın Al</button>
            `;
            cryptoGrid.appendChild(card);
        });

        // Butonlara tıklama özelliğini burada, kartlar oluştuktan sonra bağlıyoruz
        const buyButtons = document.querySelectorAll('.buy-btn');
        buyButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const coinName = btn.getAttribute('data-coin');
                const coinPrice = btn.getAttribute('data-price');
                openModal(coinName, coinPrice);
            });
        });
    }

    // 3. MODAL KONTROLLERİ
    function openModal(coin, price) {
        if (modal && selectedCoinText) {
            selectedCoinText.innerText = `Seçilen: ${coin.toUpperCase()} - Fiyat: $${parseFloat(price).toLocaleString()}`;
            modal.style.display = "block";
            console.log("Modal açıldı!"); // Test için konsola yazar
        }
    }

    if (closeBtn) {
        closeBtn.onclick = () => modal.style.display = "none";
    }

    window.onclick = (event) => {
        if (event.target == modal) modal.style.display = "none";
    }

    refreshBtn.addEventListener('click', fetchPrices);
    fetchPrices(); // İlk açılışta verileri çek
});