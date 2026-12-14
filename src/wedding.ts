export const wedding = {
  groom: 'Dương Toàn',
  bride: 'Thùy Dung',
  weddingDate: '2027-02-21',
  families: {
    bride: {
      parents: { father: 'Nguyễn Bá Ngọc', mother: 'Nguyễn Thị Thủy' },
      address: { hamlet: 'Đạo Ngạn', commune: 'Cát Ngạn', province: 'Nghệ An' },
      mapUrl: 'https://maps.app.goo.gl/P7EHtvwhuH55PehC7',
      phone: '+84399936777',
    },
    groom: {
      parents: { father: 'Dương Lê Hồng', mother: 'Nguyễn Thị Hương' },
      address: { hamlet: 'Thanh Tiên', commune: 'Tam Đồng', province: 'Nghệ An' },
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
