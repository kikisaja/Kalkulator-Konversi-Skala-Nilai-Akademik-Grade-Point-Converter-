// --- AMBIL ELEMEN DOM ---
const inputScore = document.getElementById("input-score");
const valLetter = document.getElementById("val-letter");
const valGpa = document.getElementById("val-gpa");
const valPredicate = document.getElementById("val-predicate");
const predicateBanner = document.getElementById("predicate-banner");

// --- FUNGSI KONVERSI NILAI AKADEMIK ---
function convertGrade() {
    const scoreVal = inputScore.value;

    // Jika input kosong
    if (scoreVal === "") {
        valLetter.textContent = "-";
        valGpa.textContent = "0.00";
        valPredicate.textContent = "Masukkan nilai terlebih dahulu ✨";
        predicateBanner.style.backgroundColor = "#e0f2fe";
        return;
    }

    const score = parseFloat(scoreVal);

    // Validasi rentang nilai 0 - 100
    if (score < 0 || score > 100) {
        valLetter.textContent = "❌";
        valGpa.textContent = "0.00";
        valPredicate.textContent = "Nilai harus berada di antara 0 sampai 100!";
        predicateBanner.style.backgroundColor = "#fecdd3";
        return;
    }

    let letter = "";
    let gpa = 0.0;
    let predicate = "";
    let bannerColor = "#e0f2fe";

    // Logika Konversi Standar Akademik
    if (score >= 85) {
        letter = "A";
        gpa = 4.00;
        predicate = "Luar Biasa (Pujian) 🌟";
        bannerColor = "#bbf7d0"; // Hijau
    } else if (score >= 75) {
        letter = "B";
        gpa = 3.00;
        predicate = "Baik (Memuaskan) 👍";
        bannerColor = "#bfdbfe"; // Biru
    } else if (score >= 65) {
        letter = "C";
        gpa = 2.00;
        predicate = "Cukup (Lulus) 👌";
        bannerColor = "#fef08a"; // Kuning
    } else if (score >= 50) {
        letter = "D";
        gpa = 1.00;
        predicate = "Kurang (Perlu Perbaikan) ⚠️";
        bannerColor = "#fed7aa"; // Oranye
    } else {
        letter = "E";
        gpa = 0.00;
        predicate = "Gagal (Tidak Lulus) ❌";
        bannerColor = "#fecdd3"; // Merah muda
    }

    // Tampilkan ke DOM
    valLetter.textContent = letter;
    valGpa.textContent = gpa.toFixed(2);
    valPredicate.textContent = predicate;
    predicateBanner.style.backgroundColor = bannerColor;
}

// --- EVENT LISTENER ---
inputScore.addEventListener("input", convertGrade);
