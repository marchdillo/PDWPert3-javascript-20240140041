// Menampilkan tanggal saat ini di console (opsional)
console.log(Date());

// Fungsi untuk mendapatkan tanggal dan menampilkannya di elemen ID "tanggal"
function tampil() {
    let tanggal = new Date();
    document.getElementById("tanggal").innerHTML = "Tanggal saat ini: " + tanggal;
    
    // Alert tambahan sesuai instruksi gambar
    alert("Ini adalah button untuk menampilkan tanggal");
}

// Fungsi untuk menampilkan pop up perkenalan
function show() {
    alert("nama: march dillo kemal hakim\nnim: 20240140041\nkelas: A");
}