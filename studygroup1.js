console.log("--- Tiket Masuk Zoo ---")
let pengunjung = [{nama: "HidupJoko", umur: 4}, {nama: "Gibrown", umur: 35}, {nama: "Prabows", umur: 65}, {nama: "Budi", umur: 10}]; // <--- ; opsional

// Memnentukan harga tiket normal
let hargaTiket = 50000;

// Looping
for (let i = 0; i < pengunjung.length; i++) {
    let namaPengunjung = pengunjung[i].nama; // <--- mengambil nama urutan ke-i
    let umur = pengunjung[i].umur;
    let pesan = "";

    // Percabangan
    if (umur < 5) {
        pesan = "Free! Untuk balita";
    } else if (umur < 12) {
        pesan = "Diskon 50% harga tiket: " + (hargaTiket / 2); // 50% jadi di bagi 2
    } else if (umur >= 60) {
        pesan = "Diskon 30% harga tiket: " + (hargaTiket * 0.7); // 30% jdi di kalikan 0.7
    } else {
        pesan = "Harga normal: " + hargaTiket;
    }

    // Menampilkan tiket ke console
    console.log("Nama pengunjung    :", namaPengunjung);
    console.log("Umur               :", umur + " tahun");
    console.log("Keterangan         :", pesan);

}