import { cmsText } from "@/cms/apply";
import type { Locale } from "@/lib/i18n";

/** Halaman Adopsi Satwa (pilot Sahabat Satwa Tasikoki). Sumber: dokumen "Narasi Website", Des 2026. Angka harga ada di src/data/adoption.ts. */
const en = {
  meta: {
    title: "Adopt an Animal at Tasikoki: Sahabat Satwa Tasikoki",
    description:
      "Be a friend to a rescued animal. Adopt a siamang, sun bear, bird or reptile at Tasikoki Wildlife Centre in North Sulawesi and follow its care, with packages from Rp400,000.",
  },
  hero: {
    title: "Sahabat Satwa Tasikoki",
    lede: "Be a friend to a rescued animal. Adopt one of the animals at Tasikoki Wildlife Centre and follow their care, with packages from {price}.",
    adopt: "Adopt Now",
    meet: "Meet the Animals",
  },
  what: {
    title: "What is a symbolic adoption?",
    body: "Tasikoki Wildlife Centre cares for 248 animals, most of them rescued from the illegal wildlife trade. A symbolic adoption is a donation toward the food, veterinary care and enrichment of the animal you choose and the others at the centre. Your animal stays at Tasikoki, under the authority of BKSDA North Sulawesi. Wild animals are not pets. Visits to see your animal need prior approval from the Tasikoki team. Adopters must be 18 or older, or have consent from a parent or guardian.",
  },
  how: {
    title: "How it works",
    steps: [
      {
        title: "Choose where you live",
        body: "Indonesia (Tunas, Dahan or Rimba, paid in rupiah) or outside Indonesia (Rimba International, 12 months).",
      },
      {
        title: "Choose an animal and a package",
        body: "The packages offered depend on the animal you choose.",
      },
      {
        title: "Pay and send your proof",
        body: "Pay by Bank Mandiri transfer, QRIS or cash at Tasikoki; from abroad, by international (SWIFT) transfer. Then send your proof of payment to {email}.",
      },
      {
        title: "Receive your certificate",
        body: "Your digital certificate arrives within 3 working days, then updates on your animal.",
      },
    ],
  },
  meet: {
    title: "Meet the animals",
    lede: "Ten animals and species to choose from, in four groups. Birds are adopted by species, not by individual.",
    groups: {
      primates: "Primates",
      sunbears: "Sun bears",
      birds: "Birds",
      reptiles: "Reptiles",
    },
    card: {
      from: "From {price}",
      packages: "Packages",
      adopt: "Adopt {name}",
      pending: "Profile coming soon",
      pair: "Two bears, one adoption",
      iucn: "IUCN status",
      arrived: "At Tasikoki since",
      noPhoto: "Photo to come",
    },
    sixMonths: "Sun bears and reptiles need a minimum care period of six months, so they can be adopted with Dahan or Rimba only.",
    transfer:
      "Our animals are rescued, state-owned animals in Tasikoki's care. If an animal is transferred, released or its health changes, we will let you know and offer another animal from the same group for the rest of your adoption.",
  },
  packages: {
    title: "Packages and prices",
    lede: "Prices are in rupiah. Rimba lasts 12 months and gives the lowest monthly cost.",
    group: "Group",
    names: { tunas: "Tunas", dahan: "Dahan", rimba: "Rimba", intl: "Rimba International" },
    intlNote: "12 months, digital, USD",
    bestValue: "Best value",
    perMonth: "{price} a month",
    notOffered: "Not offered",
    caption: "Adoption package prices by animal group",
  },
  receive: {
    title: "What you receive",
    items: {
      tunas: ["Certificate", "Animal photo and profile", "Quarterly newsletter"],
      dahan: ["Everything in Tunas", "T-shirt", "Monthly updates on your animal"],
      rimba: ["Everything in Dahan", "Masarang newsletter", "Yearly video from the keepers"],
      intl: [
        "Digital certificate",
        "Animal photo and profile",
        "Monthly updates from the keepers",
        "Quarterly and Masarang newsletters by email",
        "Your name on the recognition board at Tasikoki (if you agree)",
        "T-shirt to collect when you visit",
      ],
    },
    all: "All packages: your name on the adoption page or at Tasikoki, if you agree. In Indonesia, the T-shirt (Dahan and Rimba) is shipped to your address (sizes S–XXL).",
  },
  gift: {
    title: "Give it as a gift",
    body: "Adopt an animal in someone else's name. The certificate is issued in the recipient's name and sent on the date you choose (or straight away), with your personal message. You remain the main contact for the adoption. Just answer \"Yes\" to \"Is this adoption a gift for someone?\" in the form.",
    cta: "Give as a Gift",
  },
  end: {
    title: "Ready to adopt?",
    adopt: "Adopt Now",
    terms: "Terms and Conditions",
    termsNote: "PDF, Indonesian and English",
    questions: "Questions?",
  },
};

const id: typeof en = {
  meta: {
    title: "Adopsi Satwa di Tasikoki: Sahabat Satwa Tasikoki",
    description:
      "Jadilah sahabat bagi satwa yang diselamatkan. Adopsi siamang, beruang madu, burung, atau reptil di Tasikoki Wildlife Centre, Sulawesi Utara, dan ikuti perawatannya, dengan paket mulai Rp400.000.",
  },
  hero: {
    title: "Sahabat Satwa Tasikoki",
    lede: "Jadilah sahabat bagi satwa yang diselamatkan. Adopsi salah satu satwa di Tasikoki Wildlife Centre dan ikuti perawatannya, dengan paket mulai {price}.",
    adopt: "Adopsi Sekarang",
    meet: "Kenali Satwanya",
  },
  what: {
    title: "Apa itu adopsi simbolis?",
    body: "Tasikoki Wildlife Centre merawat 248 satwa, sebagian besar diselamatkan dari perdagangan satwa liar ilegal. Adopsi simbolis adalah donasi untuk pakan, perawatan dokter hewan, dan pengayaan bagi satwa pilihan Anda serta satwa lain di pusat rehabilitasi. Satwa tetap berada di Tasikoki, di bawah kewenangan BKSDA Sulawesi Utara. Satwa liar bukan hewan peliharaan. Kunjungan untuk melihat satwa memerlukan izin terlebih dahulu dari tim Tasikoki. Pengadopsi harus berusia 18 tahun ke atas atau mendapat izin orang tua/wali.",
  },
  how: {
    title: "Cara kerja",
    steps: [
      {
        title: "Pilih domisili",
        body: "Indonesia (paket Tunas, Dahan, atau Rimba, dibayar dalam rupiah) atau luar Indonesia (paket Rimba International, 12 bulan).",
      },
      {
        title: "Pilih satwa dan paket",
        body: "Paket yang tersedia mengikuti satwa yang dipilih.",
      },
      {
        title: "Bayar dan kirim bukti",
        body: "Bayar lewat transfer Bank Mandiri, QRIS, atau tunai di Tasikoki; dari luar negeri lewat transfer internasional (SWIFT). Lalu kirim bukti pembayaran ke {email}.",
      },
      {
        title: "Terima sertifikat",
        body: "Sertifikat digital Anda tiba paling lambat 3 hari kerja, lalu kabar tentang satwa Anda.",
      },
    ],
  },
  meet: {
    title: "Kenali satwanya",
    lede: "Sepuluh satwa dan jenis untuk dipilih, dalam empat kelompok. Burung diadopsi per jenis, tanpa nama individu.",
    groups: {
      primates: "Primata",
      sunbears: "Beruang madu",
      birds: "Burung",
      reptiles: "Reptil",
    },
    card: {
      from: "Mulai {price}",
      packages: "Paket",
      adopt: "Adopsi {name}",
      pending: "Profil menyusul",
      pair: "Dua beruang, satu adopsi",
      iucn: "Status IUCN",
      arrived: "Di Tasikoki sejak",
      noPhoto: "Foto menyusul",
    },
    sixMonths: "Beruang madu dan reptil memerlukan masa perawatan minimal enam bulan, sehingga hanya bisa diadopsi lewat paket Dahan atau Rimba.",
    transfer:
      "Satwa di Tasikoki adalah satwa hasil penyelamatan milik negara yang dititipkan perawatannya di Tasikoki. Jika satwa dipindahkan, dilepasliarkan, atau kondisi kesehatannya berubah, kami akan mengabari Anda dan menawarkan satwa lain dari kelompok yang sama untuk sisa masa adopsi.",
  },
  packages: {
    title: "Paket dan harga",
    lede: "Harga dalam rupiah. Rimba berlaku 12 bulan dan memberi biaya per bulan paling rendah.",
    group: "Kelompok",
    names: { tunas: "Tunas", dahan: "Dahan", rimba: "Rimba", intl: "Rimba International" },
    intlNote: "12 bulan, digital, USD",
    bestValue: "Paling hemat",
    perMonth: "{price} per bulan",
    notOffered: "Tidak tersedia",
    caption: "Harga paket adopsi menurut kelompok satwa",
  },
  receive: {
    title: "Yang Anda terima",
    items: {
      tunas: ["Sertifikat", "Foto dan profil satwa", "Buletin triwulanan"],
      dahan: ["Semua manfaat Tunas", "T-shirt", "Kabar bulanan tentang satwa Anda"],
      rimba: ["Semua manfaat Dahan", "Buletin Yayasan Masarang", "Video tahunan dari perawat satwa"],
      intl: [
        "Sertifikat digital",
        "Foto dan profil satwa",
        "Kabar bulanan dari perawat satwa",
        "Buletin triwulanan dan buletin Masarang lewat email",
        "Nama Anda di papan apresiasi Tasikoki (jika bersedia)",
        "T-shirt diambil saat berkunjung",
      ],
    },
    all: "Semua paket: nama Anda di halaman adopsi atau di Tasikoki, jika bersedia. Di Indonesia, T-shirt (paket Dahan dan Rimba) dikirim ke alamat Anda (ukuran S–XXL).",
  },
  gift: {
    title: "Jadikan hadiah",
    body: "Adopsi satwa atas nama orang lain. Sertifikat diterbitkan atas nama penerima dan dikirim pada tanggal yang Anda pilih (atau langsung), lengkap dengan pesan pribadi Anda. Anda tetap menjadi kontak utama untuk adopsi ini. Cukup pilih \"Ya\" pada pertanyaan \"Apakah adopsi ini merupakan hadiah untuk seseorang?\" di formulir.",
    cta: "Adopsi sebagai Hadiah",
  },
  end: {
    title: "Siap mengadopsi?",
    adopt: "Adopsi Sekarang",
    terms: "Syarat dan Ketentuan",
    termsNote: "PDF, bahasa Indonesia dan Inggris",
    questions: "Ada pertanyaan?",
  },
};

export const adoptPlanCopy: Record<Locale, typeof en> = cmsText("adoptplan", { en, id });
export type AdoptPlanCopy = typeof en;
