const nama = "Ilham Ardiansyah"; // const adalah variabel yang tidak bisa diubah nilainya
let usia = 30;                   // let adalah variabel yang bisa diubah nilainya

const biodata = document.getElementById("biodata");

function genarateBiodata() {
    let generasi;

    if (usia > 10 && usia < 18) {
        generasi = "Generasi Remaja";
    } else if (usia > 18 && usia <= 30) {
        // Agar bisa menampilkan usia ditengah" kondisi bisa menggunakan (<= ...) atau (>= ...) 
        generasi = "Generasi Dewasa";
    } else if (usia > 30) {
        generasi = "Generasi Tua";
    } else if (usia == 10 || (usia < 10 && usia > 2)) {
         // Bisa juga menggunakan ini
         // Agar bisa menampilkan usia ditengah" kondisi bisa menggunakan (usia == ... ||)
        generasi = "Generasi Anak-anak";
    } else {
        generasi = "Generasi Bayi";
    }

    return biodata.innerHTML = generasi;
}

console.log(nama); 
console.log(usia);

genarateBiodata();
