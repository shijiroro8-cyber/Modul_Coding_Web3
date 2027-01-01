//alert//("Halo, saya anggalesmana! javascript berhasil terhubung!");
console.log("pesan rahasia: saya siap jadi web3 developer!");
const namaPemilik = "anggalesmana";
let saldoUSDC = 100;
const walletAktif = true;

console.log("Pemilik wallet: " + namaPemilik);
console.log("Saldo Awal:" + saldoUSDC + " USDC");

 saldoUSDC = saldoUSDC + 50;
console.log("Saldo Setelah Pemasukan:" + saldoUSDC + " USDC");

console.log(`Halo ${namaPemilik}, saldo anda sekarang adalah ${saldoUSDC} USDC`);
 
const hargaItem =20;
saldoUSDC = saldoUSDC - hargaItem;
console.log(`setelah membeli item seharga ${hargaItem} USDC, saldo anda sekarang adalah ${saldoUSDC} USDC`);

// === SIMULASI TRANSAKSI BELI NFT ===
const hargaNFT = 80;
const gasFee = 15;
const totalBiaya = hargaNFT + gasFee;

if (saldoUSDC >= totalBiaya) {
    saldoUSDC = saldoUSDC - totalBiaya;
    console.log(`Transaksi berhasil! Anda membeli NFT seharga ${hargaNFT} USDC dengan gas fee ${gasFee} USDC. Sisa saldo anda adalah ${saldoUSDC} USDC`);
} else {
    console.log(`Transaksi gagal! Saldo anda tidak cukup untuk membeli NFT seharga ${hargaNFT} USDC dengan gas fee ${gasFee} USDC. Sisa saldo anda adalah ${saldoUSDC} USDC`);
}

for (let i = 1; i <= 5; i++) {
    console.log(`memproses Block ke-${i}`);
}

// ==== BELAJAR FOR LOOP ====
let tabungan = 0;
const setoranBulanan = 20; // Menabung 20 USDC setiap bulan
for (let bulan = 1; bulan <= 6; bulan++) {
    tabungan += setoranBulanan;
    console.log(`Bulan ke-${bulan}: Tabungan anda sekarang adalah ${tabungan} USDC`);
}

// === BELAJAR FUNCTION & ARROW FUNCTION ===

// 1. Arrow Function konversi USDC ke Rupiah (memakai return)
const konversiUSDCtoIDR = (jumlahUSDC) => {
    const kursUSDCtoIDR = 18500; // Misal 1 USDC = 18.500 IDR
    return jumlahUSDC * kursUSDCtoIDR;
};

console.log("nilai 20 USDC dalam Rupiah adalah: " + konversiUSDCtoIDR(20) + " IDR");
console.log("nilai 50 USDC dalam Rupiah adalah: " + konversiUSDCtoIDR(50) + " IDR");

// 2. Funtion beli NFT (bisa pakai berkali-kali)
const beliNFT = (namaNFT, harga ) => {
    if (saldoUSDC >= harga) {
        saldoUSDC -= harga;
        console.log(`Transaksi berhasil! Anda membeli NFT "${namaNFT}" seharga ${harga} USDC. Sisa saldo anda adalah ${saldoUSDC} USDC`);
    } else {
        console.log(`Transaksi gagal! Saldo anda tidak cukup untuk membeli NFT "${namaNFT}" seharga ${harga} USDC. Sisa saldo anda adalah ${saldoUSDC} USDC`);
    }
};

// Panggil mesin beliNFT() 2 kali dengan NFT berbeda!
beliNFT("CryptoPunk #3100", 10); //  Saldo 35 -> cukup! sisa saldo 25 USDC
beliNFT("Bored Ape #1234", 50); //  Saldo 25 -> tidak cukup! sisa saldo 25 USDC

/// === BELAJAR ARRAY (DAFTAR KOIN) ===
const daftarKoin = ["BTC", "ETH", "USDC", "SOL", "BNB", "XRP", "DOGE"];
console.log("Koin pertamama (index 0): " + daftarKoin[0]);
console.log("Koin kedua (index 1): " + daftarKoin[1]);
console.log("jumlah koin awal:" + daftarKoin.length);

// Menambahkan koin baru ke daftarKoin
daftarKoin.push("ADA");
console.log("Daftar koin setelah menambahkan ADA: " + daftarKoin);
console.log("jumlah koin sekarang:" + daftarKoin.length);

// === BELAJJAR OBJECT, .MAP() & .FILTER() ===

// 1. Object tunggal (profil 1 wallet)
const wallet1 = {
    namaPemilik: "anggalesmana",
    jaringan: "solana",
    aktif: true,
};
console.log("jaringan aktif:", wallet1.jaringan);

// 2. Array of Object (Daftar portofolio kripto)
const daftarPortofolio = [
    { namaKoin: "BTC", jumlah: 1, hargaBeli: 20000 },
    { namaKoin: "ETH", jumlah: 5, hargaBeli: 3000 },
    { namaKoin: "USDC", jumlah: 1000, hargaBeli: 1 },
    { namaKoin: "SOL", jumlah: 500, hargaBeli: 5},
];

//.map() -> hitung nilai USD tiap aset (jumlah * hargaUSD)
const nilaiPortofolio = daftarPortofolio.map((aset) => {
    return `Aset ${aset.simbol}: $${aset.jumlah * aset.hargaBeli}`;
});
console.log("Nilai tiap aset:", nilaiPortofolio);

//.filter() -> saring hanya koin yang hargaUSD-nya > 1000
const koinMahal = daftarPortofolio.filter((aset) => aset.hargaBeli > 1000);
console.log("Aset dengan harga beli > $1000:", koinMahal.length);

// === BELAJAR DOM & EVENT LISTENER (MENGHIDUPKAN FORMULIR) ===
const formKontak = document.querySelector("#formKontak");
const inputNama = document.querySelector("#nama");
const inputEmail = document.querySelector("#email");
const inputPesan = document.querySelector("#pesan");
const statusPesan = document.querySelector("#statusPesan");

formKontak.addEventListener("submit", async (e) => {
    e.preventDefault(); // Mencegah browser refresh otomatis!

    const nama = inputNama.value;
    const email = inputEmail.value;
    const pesan = inputPesan.value;

    if (nama === "" || email === "" || pesan === "") {
        statusPesan.textContent = "Silakan isi semua field.";
        statusPesan.style.color = "red";
        return;
    }

    statusPesan.textContent = "Mengirim pesan...";
    statusPesan.style.color = "#1e3a8a";

    try {
        const res = await fetch("https://formspree.io/f/xqpbjnqz", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({ nama, email, pesan })
        });

        if (res.ok) {
            statusPesan.textContent = `Terima kasih, ${nama}! Pesan Anda sudah terkirim ke email Angga.`;
            statusPesan.style.color = "green";
            formKontak.reset();
        } else {
            statusPesan.textContent = "Gagal mengirim pesan, coba lagi nanti.";
            statusPesan.style.color = "red";
        }
    } catch (error) {
        statusPesan.textContent = "Terjadi gangguan koneksi, coba lagi.";
        statusPesan.style.color = "red";
    }
});

// === BULAN 2: ASYNC / AWAIT & FETCH API === (HARGA KRIPTO LIVE
const teksBTC = document.querySelector("#harga-btc");
const teksETH = document.querySelector("#harga-eth");
const teksSOL = document.querySelector("#harga-sol");
const tombolRefresh = document.querySelector("#refreshHarga");

let hargalive = {
    BTC: 0,
    ETH: 0,
    SOL: 0,
};

async function ambilHargaKripto() {
    teksBTC.textContent = "memuat...";
    teksETH.textContent = "memuat...";
    teksSOL.textContent = "memuat...";
    
    try {
        const response = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd");
        const data = await response.json();
    
        // Tampilan ke layar + format koma ribuan .tolocalestring()
        teksBTC.textContent = "$" + data.bitcoin.usd.toLocaleString();
        teksETH.textContent = "$" + data.ethereum.usd.toLocaleString();
        teksSOL.textContent = "$" + data.solana.usd.toLocaleString();
        hargalive = {
            BTC: data.bitcoin.usd,
            ETH: data.ethereum.usd,
            SOL: data.solana.usd
        };
        hitungTotalPortofolio();
    } catch (error) {
        teksBTC.textContent = "gagal memuat (cek internet / coba lagi)";
        console.log("eroro API:", error);
    }
}

// jalankan otomatos saat website dibuka
ambilHargaKripto();

// jalankan saat tombol refresh diklik
tombolRefresh.addEventListener("click", ambilHargaKripto);

// === kalkulator portofolio kripto + local storage ===
const inputBTC = document.querySelector("#jumlah-btc");
const inputETH = document.querySelector("#jumlah-eth");
const inputSOL = document.querySelector("#jumlah-sol");
const btnHitung = document.querySelector("#btnHitung");
const totalUSD = document.querySelector("#totalUSD");
const totalIDR = document.querySelector("#totalIDR");

// 1. muat data lama dari local storage saat halaman pertama dibuka
const dataTersimpan = JSON.parse(localStorage.getItem("portofolioanggalesmana"));
if (dataTersimpan) {
    inputBTC.value = dataTersimpan.BTC;
    inputETH.value = dataTersimpan.ETH;
    inputSOL.value = dataTersimpan.SOL;
}

// 2. fungsi menghitung total USD & IDR + simpan ke local storage
function hitungTotalPortofolio() {
    const jumlahBTC = parseFloat(inputBTC.value) || 0;
    const jumlahETH = parseFloat(inputETH.value) || 0;
    const jumlahSOL = parseFloat(inputSOL.value) || 0;

    //Simpan ke memori browser (local storage)
    localStorage.setItem("portofolioanggalesmana", JSON.stringify({ BTC: jumlahBTC, ETH: jumlahETH, SOL: jumlahSOL }));

    const total = (jumlahBTC * hargalive.BTC) + (jumlahETH * hargalive.ETH) + (jumlahSOL * hargalive.SOL);
    const nilaiIDR = total * 18500; // misal 1 USD = 18.500 IDR

    totalUSD.textContent = "$" + total.toLocaleString("en-US", { maximumFractionDigits: 2 });
    totalIDR.textContent = "Rp" + Math.round(nilaiIDR).toLocaleString("id-ID");
}

btnHitung.addEventListener("click", hitungTotalPortofolio);

