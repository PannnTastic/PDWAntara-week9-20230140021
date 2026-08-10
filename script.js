/**
 * KopiKita - Basic JavaScript (Switch, For Loop, If-Else)
 */

document.addEventListener("DOMContentLoaded", function () {
    // 1. Inisialisasi Kalkulator jika berada di halaman order.html
    const orderForm = document.getElementById("orderForm");
    if (orderForm) {
        orderForm.addEventListener("change", hitungTotalPesanan);
        orderForm.addEventListener("submit", prosesPemesanan);
        hitungTotalPesanan(); // Hitung awal saat halaman dimuat
    }
});

// Fungsi Utama Menghitung Total Harga (Menggunakan switch, for, dan if-else)
function hitungTotalPesanan() {
    const menuSelect = document.getElementById("menuSelect");
    const toppingCheckboxes = document.querySelectorAll(".topping-item");
    const jumlahInput = document.getElementById("jumlahInput");
    
    const displaySubtotal = document.getElementById("displaySubtotal");
    const displayDiskon = document.getElementById("displayDiskon");
    const displayTotal = document.getElementById("displayTotal");

    if (!menuSelect || !displayTotal) return;

    let hargaDasar = 0;
    const jenisKopi = menuSelect.value;

    // A. MENGGUNAKAN SWITCH CASE: Menentukan harga dasar berdasarkan menu yang dipilih
    switch (jenisKopi) {
        case "espresso":
            hargaDasar = 18000;
            break;
        case "americano":
            hargaDasar = 22000;
            break;
        case "latte":
            hargaDasar = 28000;
            break;
        case "cappuccino":
            hargaDasar = 28000;
            break;
        case "coldbrew":
            hargaDasar = 30000;
            break;
        default:
            hargaDasar = 0;
    }

    // B. MENGGUNAKAN FOR LOOP: Menghitung total biaya tambahan dari topping yang dicentang
    let totalTopping = 0;
    for (let i = 0; i < toppingCheckboxes.length; i++) {
        if (toppingCheckboxes[i].checked) {
            totalTopping += parseInt(toppingCheckboxes[i].value);
        }
    }

    let jumlahPorsi = parseInt(jumlahInput.value) || 1;
    if (jumlahPorsi < 1) jumlahPorsi = 1;

    let subtotal = (hargaDasar + totalTopping) * jumlahPorsi;

    // C. MENGGUNAKAN IF-ELSE: Memberikan diskon 10% jika subtotal belanja > Rp 50.000
    let diskon = 0;
    if (subtotal >= 50000) {
        diskon = subtotal * 0.10; // Diskon 10%
    } else {
        diskon = 0;
    }

    let totalAkhir = subtotal - diskon;

    // Update Tampilan ke HTML
    displaySubtotal.innerText = "Rp " + subtotal.toLocaleString("id-ID");
    displayDiskon.innerText = "- Rp " + diskon.toLocaleString("id-ID");
    displayTotal.innerText = "Rp " + totalAkhir.toLocaleString("id-ID");
}

// Fungsi Menampilkan Detail Menu di Modal (Halaman index.html)
function tampilkanDetailModal(nama, harga, deskripsi) {
    document.getElementById("modalNamaKopi").innerText = nama;
    document.getElementById("modalHargaKopi").innerText = "Rp " + harga.toLocaleString("id-ID");
    document.getElementById("modalDeskripsiKopi").innerText = deskripsi;

    const modalElement = document.getElementById("detailMenuModal");
    if (modalElement) {
        const bsModal = new bootstrap.Modal(modalElement);
        bsModal.show();
    }
}

// Penanganan Kirim Form Pesanan
function prosesPemesanan(event) {
    event.preventDefault();

    const namaPemesan = document.getElementById("namaPemesan").value;
    const totalHarga = document.getElementById("displayTotal").innerText;

    if (namaPemesan.trim() === "") {
        alert("Mohon masukkan nama pemesan terlebih dahulu.");
        return;
    }

    // Tampilkan alert konfirmasi sederhana
    alert("Terima kasih " + namaPemesan + "!\nPesanan Anda telah berhasil dibuat dengan total bayar " + totalHarga + ".");

    // Reset Form
    event.target.reset();
    hitungTotalPesanan();
}
