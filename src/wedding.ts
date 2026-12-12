export const wedding = {
  groom: 'Dương Toàn',
  bride: 'Thùy Dung',
  weddingDate: '2027-02-21',
  families: {
    bride: {
      parents: 'Ông Nguyễn Bá Ngọc, bà Nguyễn Thị Thủy',
      address: 'Xóm Đạo Ngạn, Xã Cát Ngạn, Tỉnh Nghệ An',
      mapUrl: 'https://maps.app.goo.gl/P7EHtvwhuH55PehC7',
      phone: '+84399936777',
    },
    groom: {
      parents: 'Ông Dương Lê Hồng, bà Nguyễn Thị Hương',
      address: 'Xóm Thanh Tiên, Xã Tam Đồng, Tỉnh Nghệ An',
      mapUrl: 'https://maps.app.goo.gl/tnW7bnyWrRvid5oKA',
      phone: '+84328322858',
    },
  },
  events: [
    { id: 'engagement', date: '2027-02-15', time: '11:00', family: 'bride' },
    { id: 'ceremony', date: '2027-02-21', time: '11:00', family: 'groom' },
  ],
  gift: {
    bank: 'Vietcombank',
    account: '1029357691',
    accountHolder: 'DUONG LE TOAN',
    qrImage: `${import.meta.env.BASE_URL}images/wedding-gift-qr.jpeg`,
  },
} as const

export function formatWeddingDate(date: string, locale: string) {
  const [year, month, day] = date.split('-').map(Number)
  return new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)))
}
