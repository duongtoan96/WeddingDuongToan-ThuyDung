import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  vi: {
    translation: {
      nav: { schedule: 'Lịch trình', story: 'Câu chuyện', album: 'Album', venue: 'Địa điểm' },
      hero: { eyebrow: 'Chúng tôi sắp kết hôn', date: '21 · 02 · 2027', titleOne: 'Dương Toàn', titleTwo: 'Thùy Dung', message: 'Trân trọng kính mời bạn cùng sẻ chia niềm vui trong ngày đặc biệt của chúng tôi.', cta: 'Xem lịch trình' },
      scheduleTitle: 'Lịch trình', scheduleLead: 'Một ngày trọn vẹn cùng gia đình và bạn bè.',
      events: {
        ceremony: { title: 'Lễ thành hôn', venue: 'Nhà thờ Đức Bà', address: '01 Công xã Paris, Quận 1, TP. Hồ Chí Minh', note: 'Mời quý khách có mặt trước 30 phút.' },
        reception: { title: 'Tiệc chiêu đãi', venue: 'White Palace - Pearl Hall', address: '194 Hoàng Văn Thụ, Phường 9, Quận Phú Nhuận, TP. Hồ Chí Minh', note: 'Ăn trưa và giao lưu cùng chúng tôi.' }
      },
      storyTitle: 'Câu chuyện chúng tôi',
      story: 'Từ một buổi cà phê ngẫu nhiên đến những chuyến đi dài, chúng tôi đã học cách làm ấm nhau qua từng cơn gió. Hôm nay, chúng tôi mong được viết tiếp câu chuyện này bên những người mình yêu thương.',
      albumTitle: 'Album ảnh', albumLead: 'Những khoảnh khắc nhỏ tạo nên cả một hành trình.',
      venueTitle: 'Địa điểm', venueLead: 'Rất mong được đón tiếp bạn trong ngày trọng đại.',
      directions: 'Chỉ đường',
      guestTitle: 'Thông tin khách mời',
      dressCode: 'Trang phục',
      dress: 'Trang nhã, ấm áp',
      contact: 'Liên hệ',
      footer: 'Cảm ơn bạn đã là một phần trong ngày của chúng tôi.',
      close: 'Đóng',
      previous: 'Ảnh trước',
      next: 'Ảnh tiếp theo'
    }
  },
  en: {
    translation: {
      nav: { schedule: 'Schedule', story: 'Our story', album: 'Gallery', venue: 'Venue' },
      hero: { eyebrow: 'We are getting married', date: 'February 21, 2027', titleOne: 'Duong Toan', titleTwo: 'Thuy Dung', message: 'We would be honoured to have you share this special day with us.', cta: 'View schedule' },
      scheduleTitle: 'The schedule', scheduleLead: 'A beautiful day with family and friends.',
      events: {
        ceremony: { title: 'Wedding ceremony', venue: 'Notre-Dame Cathedral', address: '01 Cong xa Paris, District 1, Ho Chi Minh City', note: 'Please arrive 30 minutes early.' },
        reception: { title: 'Wedding reception', venue: 'White Palace - Pearl Hall', address: '194 Hoang Van Thu, Ward 9, Phu Nhuan District, Ho Chi Minh City', note: 'Lunch and celebration with us.' }
      },
      storyTitle: 'Our story',
      story: 'From an unexpected coffee meeting to long journeys together, we have learned to make each other feel at home. Today, we look forward to continuing our story alongside the people we love.',
      albumTitle: 'Photo gallery', albumLead: 'Small moments that make a shared journey.',
      venueTitle: 'The venue', venueLead: 'We look forward to welcoming you on our special day.',
      directions: 'Get directions',
      guestTitle: 'Guest information',
      dressCode: 'Dress code',
      dress: 'Elegant and warm',
      contact: 'Contact',
      footer: 'Thank you for being part of our day.',
      close: 'Close',
      previous: 'Previous photo',
      next: 'Next photo'
    }
  },
  fr: {
    translation: {
      nav: { schedule: 'Programme', story: 'Notre histoire', album: 'Album', venue: 'Lieu' },
      hero: { eyebrow: 'Nous allons nous marier', date: '21 · 02 · 2027', titleOne: 'Dương Toàn', titleTwo: 'Thùy Dung', message: 'Nous serions honorés que vous partagiez cette journée si spéciale avec nous.', cta: 'Voir le programme' },
      scheduleTitle: 'Le programme', scheduleLead: 'Une belle journée entourés de nos proches.',
      events: {
        ceremony: { title: 'Cérémonie de mariage', venue: 'Cathédrale Notre-Dame', address: '01 Cong xa Paris, arrondissement 1, Hô-Chi-Minh-Ville', note: 'Veuillez arriver 30 minutes avant.' },
        reception: { title: 'Réception de mariage', venue: 'White Palace - Pearl Hall', address: '194 Hoang Van Thu, quartier 9, arrondissement de Phu Nhuan, Hô-Chi-Minh-Ville', note: 'Déjeuner et fête en notre compagnie.' }
      },
      storyTitle: 'Notre histoire',
      story: "D'un café improvisé à de longs voyages ensemble, nous avons appris à nous sentir chez nous avec l'autre. Aujourd'hui, nous avons hâte de poursuivre notre histoire auprès des personnes que nous aimons.",
      albumTitle: 'Album photo', albumLead: "Les petits instants qui composent un long voyage.",
      venueTitle: 'Le lieu', venueLead: 'Nous avons hâte de vous accueillir pour notre jour spécial.',
      directions: 'Itinéraire',
      guestTitle: 'Informations invités',
      dressCode: 'Tenue',
      dress: 'Élégante et chaleureuse',
      contact: 'Contact',
      footer: 'Merci de faire partie de ce jour.',
      close: 'Fermer',
      previous: 'Photo précédente',
      next: 'Photo suivante'
    }
  }
}

const savedLocale = localStorage.getItem('wedding-locale')
const browserLocale = navigator.language.slice(0, 2)
const initialLocale = savedLocale && ['vi', 'en', 'fr'].includes(savedLocale)
  ? savedLocale
  : ['vi', 'en', 'fr'].includes(browserLocale) ? browserLocale : 'vi'

i18n.use(initReactI18next).init({
  resources,
  lng: initialLocale,
  fallbackLng: 'vi',
  interpolation: { escapeValue: false },
})

document.documentElement.lang = initialLocale
