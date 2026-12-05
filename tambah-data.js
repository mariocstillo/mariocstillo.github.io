/*

  PANDUAN SINGKAT UNTUK MENAMBAH DATA (CARI DATA SETELAH TANDA "START")
  -----------------------------------
  1. File ini adalah satu-satunya tempat untuk menambah data website.
  2. Ganti isi teks di dalam tanda kutip, lalu simpan file ini.
  3. upload gambar anda di folder  "upload".
     Contoh path gambar: 'upload/nama-file.jpg'
  4. nama file tersebut dapat dipakai atau dipanggil di berbagai halaman, jika link vidio anda cukup menempelkan saja.

  PENANDA =
                 "TAMBAH DATA DI ATAS SINI".

   #anda dapat mememanfaatkan fitur cari dengan keyword "tambah data" untuk menemukan bagian yang ingin diubah.
   */


const testimonialData = [];
const behindLensImages = [];
const creativeImages = [];
const serviceData = [
  {
    title: 'Editing',
    description: 'Motion Graphics, VFX, Speedramp, Dokumenter, Style, Reels Content Instagram, Real Estate promotion.',
    imageUrl: 'upload/editing.png',
    slug: 'video-editing'
  },
  {
    title: 'Videography Projects',
    description: 'Dari konsep hingga eksekusi visual, kami siap mewujudkan visi kreatifmu.',
    imageUrl: 'upload/jumbotron2.jpg',
    slug: 'videography-projects'
  },
  {
    title: 'Photography Sessions',
    description: 'Wisuda, Wedding, Event, Family Gathering, Real estate.',
    imageUrl: 'upload/fotography.jpg',
    slug: 'photography-sessions'
  }
];

const videoEditingData = [];
const videographyData = [];
const photoData = [];

function addTestimonial(initials, name, role, quote) {
  testimonialData.push({ initials, name, role, quote });
}

function addBehindLensImage(source, alt) {
  behindLensImages.push({ source, alt });
}

function addCreativeImage(source, alt) {
  creativeImages.push({ source, alt });
}

function addVideo(target, title, link, description = '') {
  target.push({ title, link, description });
}

function addPhoto(title, source, alt, description = '') {
  photoData.push({ title, source, alt, description });
}


// START
// UNTUK MEMOFIDIFIKASI HALAMAN, SILAHKAN TAMBAH DATA DI BAGIAN DIBAWAH SESUAI DENGAN PETUNJUK DI ATAS. JANGAN MENGUBAH BAGIAN LAINNYA.



// ====================================================DIBAWAH INI ADALAH BEHIND THE LENS===================================================================

/* A. GAMBAR CAROUSEL BEHIND THE LENS DI HALAMAN UTAMA*/

addBehindLensImage('upload/masasih.jpg', 'Pengalaman proyek visual Mario');
addBehindLensImage('upload/iyakah.jpg', 'Dokumentasi proyek fotografi Mario');


// TAMBAH DATA DI ATAS SINI - BEHIND THE LENS




// ====================================================DIBAWAH INI ADALAH TESTIMONIAL===================================================================

/* B. TESTIMONIAL / KOMENTAR KLIEN*/

addTestimonial('AR', 'Andi Ramadhan', 'Koordinator Event Kampus',
  'Dokumentasi acara dies natalis kami terasa hidup. Momen penting dan suasana acaranya berhasil ditangkap dengan baik.');
addTestimonial('NS', 'Nisa Safitri', 'Pemilik Brand Kuliner',
  'Foto produk yang dibuat terlihat lebih menggugah dan membantu kami menyiapkan konten promosi untuk media sosial.');
addTestimonial('FA', 'Fajar Akbar', 'Ketua Panitia Seminar',
  'Proses koordinasinya mudah dan hasil video after movie kami selesai sesuai jadwal dengan alur cerita yang jelas.');
addTestimonial('RM', 'Rina Maharani', 'Marketing UMKM',
  'Mario memahami kebutuhan brand kami dan memberikan arahan saat proses pengambilan gambar sehingga hasilnya lebih terarah.');

addTestimonial('JL', 'ZULHAM ABIDIN', 'Anggota Komunitas Fotografi',
  'Proses koordinasinya mudah dan hasil video after movie kami selesai sesuai jadwal');



// TAMBAH DATA DI ATAS SINI - TESTIMONIAL









// =========================================================DIBAWAH INI ADALAH Ready to bring your vision to life?==============================================================

/* C. GAMBAR CREATIVE STORIES DI HALAMAN UTAMA (Ready to bring your vision to life)*/

    addCreativeImage('upload/jumbotron3.jpg', 'Dokumentasi proyek videografi Mario');

    addCreativeImage('upload/jumbotron2.jpg', 'Dokumentasi proyek videografi Mario');


// TAMBAH DATA DI ATAS SINI - CREATIVE STORIES










// ===========================================================DIBAWAH INI ADALAH HALAMAN VIDEO EDITING============================================================

/* D. VIDEO PADA HALAMAN VIDEO EDITING*/

    addVideo(
      // keterangan nya tidak perlu diubah
      videoEditingData,
      "Profil S2 KPI UIN Alauddin Makassar",
      "https://youtu.be/GTCqeAZhLdU?si=wf3OK1quHORgM52A",
      "Program Magister Komunikasi dan Penyiaran Islam UIN Alauddin Makassar. Program ini dirancang untuk mencetak lulusan yang kritis, komunikatif, dan berintegritas dalam membangun peradaban Islam melalui media dan komunikasi. Saksikan profil lengkapnya di video ini!.",
    );

addVideo(
      videoEditingData,
      "Beyond 9 to 5",
      "https://youtu.be/KZpSNU53-NE",
      "Competition Editing Stock Bank Season 5",
    );

 addVideo(
      videoEditingData,
      "Motion Graphic Gojek",
      "https://youtu.be/mfipVL1n2HQ",
      "",
    );

addVideo(
      videoEditingData,
      "Hyrox X Makeover",
      "https://youtube.com/shorts/sDK6O0fcVV0?feature=share",
      "",
    );

addVideo(
      videoEditingData,
      "Motion Graphic Advanced",
      "https://youtu.be/8mWJh8cZqFE",
      "Program Mimpi Anak Indonesia",
    );
</script>

<div id="hasil-kategori-video"></div>

<script>
  (function () {
    const target = document.getElementById("hasil-kategori-video");
    if (!target || !Array.isArray(videoEditingData)) return;

    const deskripsiKategori = {
      "Event": "I will make your event video interesting"
    };

    const kelompok = {};
    videoEditingData.forEach((v) => {
      const kat = v.category || "Event";
      if (!kelompok[kat]) kelompok[kat] = [];
      kelompok[kat].push(v);
    });

    target.innerHTML = Object.keys(kelompok).map((kat) => `
      <div style="max-width:680px; margin:0 auto 40px; text-align:center;">
        <h3 style="font-family:Georgia,serif; font-size:22px; margin-bottom:6px;">${kat}</h3>
        <p style="font-family:Georgia,serif; font-size:15px; color:#555; margin-bottom:20px;">${deskripsiKategori[kat] || ""}</p>
        ${kelompok[kat].map((v) => {
          const match = (v.url || "").match(/(?:youtu\.be\/|shorts\/|v=)([A-Za-z0-9_-]{11})/);
          const id = match ? match[1] : "";
          return id ? `
            <div style="margin-bottom:20px;">
              <iframe width="100%" height="360" src="https://www.youtube.com/embed/${id}" loading="lazy" allowfullscreen style="border:0;"></iframe>
            </div>
          ` : "";
        }).join("")}
      </div>
    `).join("");
  })();
</script>


// TAMBAH DATA DI ATAS SINI - VIDEO EDITING




// ========================================================DIBAWAH INI ADALAH HALAMAN VIDEOGRAPHY PROJECTS===============================================================

/* E. VIDEO PADA HALAMAN VIDEOGRAPHY PROJECTS*/
    

// TAMBAH DATA DI ATAS SINI - VIDEOGRAPHY PROJECTS

// ===============================================DIBAWAH INI ADALAH HALAMAN PHOTOGRAPHY SESSIONS========================================================================

/* F. FOTO PADA HALAMAN PHOTOGRAPHY SESSIONS*/

    


// TAMBAH DATA DI ATAS SINI - PHOTOGRAPHY SESSIONS
