import { cmsText } from "@/cms/apply";
import type { Locale } from "@/lib/i18n";

const en = {
  meta: {
    title: "Donate to Support Conservation",
    description:
      "Donate to Masarang Foundation to fund forest restoration, wildlife rescue at Tasikoki, sea turtle protection and environmental education in North Sulawesi.",
  },
  hero: {
    title: "Fund a specific piece of the work",
    lede: "Tell us which program your gift is for and we will report on that program to you directly.",
  },
  ways: { title: "Choose what your gift pays for" },
  donate: {
    title: "Donate by QRIS or bank transfer",
    lede: "Choose the way that suits you. In the payment note, write where you want the gift to go: Temboan, Tasikoki, or an animal category.",
    qris: {
      title: "Donate with QRIS",
      body: "Scan the code with any banking or e-wallet app that supports QRIS.",
      soon: "QRIS code to be added",
      alt: "QRIS code for donations to Yayasan Masarang",
    },
  },
  sponsor: {
    title: "Adopt an animal",
    body: "Adopt a siamang, sun bear, bird or reptile at Tasikoki from {amount} a month. Your gift feeds and cares for your animal and the others at the centre.",
    cta: "Adopt an Animal",
  },
  bank: {
    title: "Give by bank transfer",
    lede: "Transfer to the account below.",
    fields: { bank: "Bank", number: "Account number", holder: "Account holder" },
    copy: "Copy Account Details",
    copied: "Copied",
    copyFailed: "Could not copy. Select the details and copy them by hand.",
    copyText: "Bank: {bank}\nAccount number: {number}\nAccount holder: {holder}",
    tell: {
      title: "Then tell us about your gift",
      body: "A short message lets us match your transfer to the program you chose and report back to you. Send the proof of transfer on WhatsApp, or write to us by email.",
      cta: "Email Us About Your Gift",
      wa: {
        cta: "Send Proof of Transfer on WhatsApp",
        soon: "WhatsApp number to be added",
        message: "Hello, I have transferred a gift to Yayasan Masarang. Amount: Rp [amount]. For: [Temboan / Tasikoki / animal category]. Name: [your name]. Proof of transfer attached.",
      },
      subject: "My gift to Yayasan Masarang",
      message:
        "Hello, I have made a gift to Yayasan Masarang for: [Temboan / Tasikoki / animal category]",
    },
  },
  partners: {
    title: "Companies and grant-makers",
    body: "We write a full-cost budget for each program and report against it every quarter. Write to us to talk about a partnership.",
    cta: "Start a Conversation",
    subject: "Partnership with Yayasan Masarang",
  },
  back: {
    title: "What you get back",
    items: [
      {
        title: "A direct report",
        body: "We report on the program or animal you chose directly to you.",
      },
      {
        title: "Quarterly figures",
        body: "Figures for every program are published on this site each quarter.",
      },
      {
        title: "Named evidence",
        body: "Each field update names its evidence. Ask and we will show it to you.",
      },
    ],
    cta: "See the Accounts",
  },
};

const id: typeof en = {
  meta: {
    title: "Donasi untuk Konservasi Alam",
    description:
      "Berdonasi untuk Yayasan Masarang: mendanai restorasi hutan, penyelamatan satwa di Tasikoki, perlindungan penyu, dan edukasi lingkungan di Sulawesi Utara.",
  },
  hero: {
    title: "Danai bagian kerja yang Anda pilih",
    lede: "Sampaikan program pilihan Anda, dan kami akan melaporkan perkembangan program tersebut langsung kepada Anda.",
  },
  ways: { title: "Tentukan ke mana donasi Anda disalurkan" },
  donate: {
    title: "Donasi lewat QRIS atau transfer bank",
    lede: "Pilih cara yang paling nyaman. Pada catatan pembayaran, tulis ke mana donasi Anda diarahkan: Temboan, Tasikoki, atau kategori satwa.",
    qris: {
      title: "Donasi dengan QRIS",
      body: "Pindai kode dengan aplikasi bank atau dompet digital apa pun yang mendukung QRIS.",
      soon: "Kode QRIS menyusul",
      alt: "Kode QRIS untuk donasi ke Yayasan Masarang",
    },
  },
  sponsor: {
    title: "Adopsi satwa",
    body: "Adopsi siamang, beruang madu, burung, atau reptil di Tasikoki mulai {amount} per bulan. Donasi Anda membiayai pakan dan perawatan satwa pilihan Anda serta satwa lain di pusat rehabilitasi.",
    cta: "Adopsi Satwa",
  },
  bank: {
    title: "Donasi lewat transfer bank",
    lede: "Transfer ke rekening di bawah.",
    fields: { bank: "Bank", number: "Nomor rekening", holder: "Atas nama" },
    copy: "Salin Rincian Rekening",
    copied: "Tersalin",
    copyFailed: "Tidak dapat menyalin. Blok rinciannya dan salin secara manual.",
    copyText: "Bank: {bank}\nNomor rekening: {number}\nAtas nama: {holder}",
    tell: {
      title: "Lalu kabari kami tentang donasi Anda",
      body: "Pesan singkat membantu kami mencocokkan transfer Anda dengan program pilihan Anda, lalu melaporkannya kepada Anda. Kirim bukti transfer lewat WhatsApp, atau tulis kepada kami lewat email.",
      cta: "Kirim Email Tentang Donasi Anda",
      wa: {
        cta: "Kirim Bukti Transfer lewat WhatsApp",
        soon: "Nomor WhatsApp menyusul",
        message: "Halo, saya telah mentransfer donasi untuk Yayasan Masarang. Jumlah: Rp [jumlah]. Untuk: [Temboan / Tasikoki / kategori satwa]. Nama: [nama Anda]. Bukti transfer terlampir.",
      },
      subject: "Donasi saya untuk Yayasan Masarang",
      message:
        "Halo, saya telah berdonasi untuk Yayasan Masarang dengan tujuan: [Temboan / Tasikoki / kategori satwa]",
    },
  },
  partners: {
    title: "Perusahaan dan pemberi hibah",
    body: "Kami menyusun anggaran biaya penuh untuk setiap program dan melaporkannya setiap triwulan. Tulis kepada kami untuk membicarakan kemitraan.",
    cta: "Mulai Percakapan",
    subject: "Kemitraan dengan Yayasan Masarang",
  },
  back: {
    title: "Yang Anda dapatkan",
    items: [
      {
        title: "Laporan langsung",
        body: "Kami melaporkan program atau satwa pilihan Anda langsung kepada Anda.",
      },
      {
        title: "Angka triwulanan",
        body: "Angka setiap program diterbitkan di situs ini tiap triwulan.",
      },
      {
        title: "Bukti yang bisa diperiksa",
        body: "Setiap kabar lapangan menyebutkan buktinya. Minta, dan kami akan menunjukkannya kepada Anda.",
      },
    ],
    cta: "Lihat Laporan Keuangan",
  },
};

export const supportCopy: Record<Locale, typeof en> = cmsText("support", { en, id });
