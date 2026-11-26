// Saytdagi barcha shaxsiy ma'lumotlar shu yerda. Ismingizni va boshqa
// matnlarni o'zgartirish uchun faqat shu faylni tahrirlang.

export const profile = {
  name: 'Yosh Ijodkor',
  initials: 'YI',
  age: 13,
  tagline: "Kod yozaman, o'yin yarataman va dunyoni ranglarga to'ldiraman.",
  roles: ['yosh dasturchi', "o'yin yaratuvchi", 'dizayn ixlosmandi', "doim o'rganuvchi"],
  bio: [
    "Salom! Men 13 yoshdaman va texnologiyalarga juda qiziqaman. Kompyuterda nimadir yaratish — mening eng sevimli mashg'ulotim.",
    "Scratch'dan boshlab, hozir HTML, CSS, JavaScript va Python'ni o'rganyapman. Kelajakda o'z ilovam va o'yinlarimni millionlab odamlar ishlatishini orzu qilaman.",
  ],
  stats: [
    { value: '13', label: 'yosh' },
    { value: '5+', label: 'loyiha' },
    { value: '2', label: "yillik tajriba" },
    { value: '∞', label: 'qiziqish' },
  ],
  skills: [
    { name: 'Scratch', level: 90 },
    { name: 'HTML & CSS', level: 75 },
    { name: 'JavaScript', level: 50 },
    { name: 'Python', level: 45 },
    { name: 'Raqamli rasm', level: 70 },
  ],
  interests: [
    { emoji: '🎮', title: "O'yinlar", text: "O'ynashni ham, yaratishni ham yaxshi ko'raman" },
    { emoji: '🎨', title: 'Chizish', text: 'Planshetda personajlar chizaman' },
    { emoji: '🔭', title: 'Koinot', text: 'Sayyoralar va yulduzlar haqida o\'qiyman' },
    { emoji: '⚽', title: 'Futbol', text: "Do'stlar bilan hovlida o'ynaymiz" },
  ],
  // Xavfsizlik uchun: manzil, telefon yoki maktab nomini bu yerga yozmang.
  socials: [] as { label: string; href: string }[],
}

const months = [
  'yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun',
  'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr',
]

export function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d}-${months[m - 1]}, ${y}`
}
