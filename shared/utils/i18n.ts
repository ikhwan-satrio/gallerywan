export type Language = "en" | "id";

const en = {
  gallery: {
    archiveLabel: "Private album",
    volume: "Volume 01 · Collection",
    titleLead: "Our",
    titleAccent: "Memories",
    intro: "A quiet place for the days worth keeping.",
    photographs: "Photos",
    firstFrame: "First photo",
    latestFrame: "Latest",
    addMemory: "Add a photo",
    collection: "Collection",
    frameOne: "photo",
    frameMany: "photos",
    loading: "Loading photos…",
    loadError: "Could not load photos.",
    retry: "Retry",
    emptyEyebrow: "No photos yet",
    emptyTitle: "Nothing here yet.",
    emptyBody: "Add the first photo to start the album.",
    undated: "No date",
    untitled: "Untitled",
    numberPrefix: "No.",
    memoryAlt: (date: string) => `Photo from ${date}`,
    toBeContinued: "more to come",
    madeWithLove: "Private · just for us",
    metadataTitle: "Our Memories",
    metadataDescription: "A private photo album.",
    metadataKeywords: ["private photo album", "photo journal", "memories"],
  },
  login: {
    eyebrow: "Private album",
    welcomeLead: "Welcome",
    welcomeAccent: "back.",
    description: "Enter the password to add photos.",
    secretWord: "Password",
    loading: "Checking access…",
    loadError: "Could not check sign-in status.",
    submit: "Sign in",
    submitting: "Signing in…",
    errorPassword: "Wrong password. Try again.",
    errorConfig: "Sign-in is not configured.",
    errorSession: "Could not sign in.",
    configTitle: "Sign-in is not configured.",
    configBody: "Set ALBUM_PASSWORD and AUTH_SECRET, then restart the app.",
    seeAlbum: "View the album",
    metadataTitle: "Sign in: Our Memories",
    metadataDescription: "Sign in to add photos to the private album.",
    metadataKeywords: ["private album login"],
  },
  upload: {
    metadataTitle: "Add a Photo: Our Memories",
    metadataDescription: "Add a photo to the private album.",
    metadataKeywords: ["add photo", "private photo album"],
    signOut: "Sign out",
    archiveLabel: "Private album",
    titleLead: "Add a",
    titleAccent: "photo",
    intro: "Pick a photo to add to the album.",
    nextMemory: "new photo",
    formTitle: "New photo",
    fileLabel: "Photo",
    choosePhoto: "Choose a photo",
    changePhoto: "Choose another",
    fileHint: "JPG or PNG · up to 2 MB",
    uploading: "Saving…",
    backToAlbum: "Back to album",
    saved: "Photo saved.",
    viewAlbum: "View album",
    reset: "Clear",
    submit: "Save photo",
    errors: {
      signIn: "Sign in to upload a photo.",
      noFormData: "Form data not found.",
      invalidFile: "Invalid or empty file.",
      required: "Choose a file to upload.",
      failed: "Upload failed. Try again.",
    },
  },
};

export type Dictionary = typeof en;

const id: Dictionary = {
  gallery: {
    archiveLabel: "Album pribadi",
    volume: "Volume 01 · Koleksi",
    titleLead: "Kenangan",
    titleAccent: "Kita",
    intro: "Tempat tenang untuk hari-hari yang ingin kita simpan.",
    photographs: "Foto",
    firstFrame: "Foto pertama",
    latestFrame: "Terbaru",
    addMemory: "Tambah foto",
    collection: "Koleksi",
    frameOne: "foto",
    frameMany: "foto",
    loading: "Memuat foto…",
    loadError: "Gagal memuat foto.",
    retry: "Coba lagi",
    emptyEyebrow: "Belum ada foto",
    emptyTitle: "Album ini masih kosong.",
    emptyBody: "Tambahkan foto pertama untuk mulai mengisi album.",
    undated: "Tanpa tanggal",
    untitled: "Tanpa judul",
    numberPrefix: "No.",
    memoryAlt: (date) => `Foto dari ${date}`,
    toBeContinued: "bersambung",
    madeWithLove: "Pribadi · hanya untuk kita",
    metadataTitle: "Kenangan Kita",
    metadataDescription: "Album foto pribadi.",
    metadataKeywords: ["album foto pribadi", "jurnal foto", "kenangan"],
  },
  login: {
    eyebrow: "Album pribadi",
    welcomeLead: "Selamat datang",
    welcomeAccent: "kembali.",
    description: "Masukkan kata sandi untuk menambah foto.",
    secretWord: "Kata sandi",
    loading: "Memeriksa akses…",
    loadError: "Gagal memeriksa status masuk.",
    submit: "Masuk",
    submitting: "Memasuk…",
    errorPassword: "Kata sandi salah. Coba lagi.",
    errorConfig: "Masuk belum dikonfigurasi.",
    errorSession: "Gagal masuk.",
    configTitle: "Masuk belum dikonfigurasi.",
    configBody: "Setel ALBUM_PASSWORD dan AUTH_SECRET, lalu restart aplikasi.",
    seeAlbum: "Lihat album",
    metadataTitle: "Masuk: Kenangan Kita",
    metadataDescription: "Masuk untuk menambah foto ke album pribadi.",
    metadataKeywords: ["masuk album pribadi"],
  },
  upload: {
    metadataTitle: "Tambah Foto: Kenangan Kita",
    metadataDescription: "Tambah foto ke album pribadi.",
    metadataKeywords: ["tambah foto", "album foto pribadi"],
    signOut: "Keluar",
    archiveLabel: "Album pribadi",
    titleLead: "Tambah",
    titleAccent: "foto",
    intro: "Pilih foto untuk ditambahkan ke album.",
    nextMemory: "foto baru",
    formTitle: "Foto baru",
    fileLabel: "Foto",
    choosePhoto: "Pilih foto",
    changePhoto: "Pilih foto lain",
    fileHint: "JPG atau PNG · maksimal 2 MB",
    uploading: "Menyimpan…",
    backToAlbum: "Kembali ke album",
    saved: "Foto tersimpan.",
    viewAlbum: "Lihat album",
    reset: "Hapus",
    submit: "Simpan foto",
    errors: {
      signIn: "Masuk dulu untuk mengunggah foto.",
      noFormData: "Form data tidak ditemukan.",
      invalidFile: "File tidak valid atau kosong.",
      required: "Pilih file untuk diunggah.",
      failed: "Gagal mengunggah. Coba lagi.",
    },
  },
};

const dictionaries: Record<Language, Dictionary> = { en, id };

export function getLanguage(locale: string): Language {
  return locale.toLowerCase().startsWith("id") ? "id" : "en";
}

export function getDictionary(language: Language): Dictionary {
  return dictionaries[language];
}

export function resolveLocale(acceptLanguage: string | null | undefined): string {
  const candidates = (acceptLanguage ?? "")
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const quality = params.find((param) => param.trim().startsWith("q="));
      const q = quality ? Number(quality.split("=")[1]) : 1;

      return { tag: (tag ?? "").trim(), q: Number.isFinite(q) ? q : 1 };
    })
    .filter((candidate) => candidate.q > 0)
    .sort((a, b) => b.q - a.q);

  for (const { tag } of candidates) {
    const language = tag.toLowerCase().split("-")[0];
    if ((language === "id" || language === "en") && isLocaleTag(tag)) {
      return tag;
    }
  }

  return "en";
}

function isLocaleTag(value: string) {
  return /^[a-z]{2,3}(-[a-z0-9]{2,8})*$/i.test(value);
}

export function formatDate(value: Date | string, locale: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat(locale, {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function formatShortDate(value: Date | string, locale: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat(locale, {
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatNumber(value: number, locale: string) {
  return new Intl.NumberFormat(locale).format(value);
}
