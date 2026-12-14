import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  vi: {
    translation: {
      nav: { schedule: 'Lịch trình', story: 'Câu chuyện', album: 'Album', venue: 'Địa điểm' },
      home: 'Trang chủ đám cưới',
      mainNavigation: 'Điều hướng chính',
      sectionOverline: { schedule: 'Ngày trọng đại', story: 'Hành trình của chúng tôi', album: 'Kỷ niệm', venue: 'Chung vui cùng chúng tôi' },
      languageSelector: 'Chọn ngôn ngữ',
      invitation: { overline: 'Một ngày thật đặc biệt', prompt: 'Một lời mời dành cho bạn', open: 'Mở thiệp mời', title: 'Thiệp mời', note: 'Rất mong được gặp bạn trong ngày vui của chúng tôi' },
      hero: { eyebrow: 'Chúng tôi sắp kết hôn', message: 'Trân trọng kính mời bạn cùng sẻ chia niềm vui trong ngày đặc biệt của chúng tôi.', cta: 'Xem lịch trình' },
      scheduleTitle: 'Lịch trình', scheduleLead: 'Một ngày trọn vẹn cùng gia đình và bạn bè.',
      events: { engagement: 'Lễ ăn hỏi', ceremony: 'Lễ thành hôn' },
      families: { bride: 'Tư gia nhà gái', groom: 'Tư gia nhà trai' },
      parents: 'Ông {{father}}, bà {{mother}}',
      address: 'Xóm {{hamlet}}, Xã {{commune}}, Tỉnh {{province}}',
      storyTitle: 'Câu chuyện chúng tôi',
      story: 'Chúng tôi rất vui được chia sẻ những khoảnh khắc ý nghĩa này cùng gia đình và bạn bè.',
      albumTitle: 'Album ảnh', albumLead: 'Những khoảnh khắc nhỏ tạo nên cả một hành trình.',
      venueTitle: 'Địa điểm', venueLead: 'Rất mong được đón tiếp bạn trong ngày trọng đại.',
      directions: 'Chỉ đường',
      call: 'Gọi điện',
      callFamily: 'Gọi điện đến {{family}}',
      gift: { title: 'Hộp quà', message: 'Sự hiện diện và lời chúc của bạn là niềm vui của chúng tôi.', qrAlt: 'Mã QR hộp quà cưới Vietcombank' },
      footer: 'Cảm ơn bạn đã là một phần trong ngày của chúng tôi.',
      music: {
        title: 'Nhạc ngày cưới',
        ready: 'Chạm hoặc nhấn phím để phát nhạc.',
        playing: 'Đang phát nhạc.',
        paused: 'Đã tạm dừng.',
        blocked: 'Trình duyệt đã chặn phát nhạc. Hãy nhấn nút phát để thử lại.',
        error: 'Không thể tải tệp nhạc. Vui lòng kiểm tra tệp MP3.',
        play: 'Phát nhạc',
        pause: 'Tạm dừng nhạc'
      },
      close: 'Đóng',
      previous: 'Ảnh trước',
      next: 'Ảnh tiếp theo'
    }
  },
  en: {
    translation: {
      nav: { schedule: 'Schedule', story: 'Our story', album: 'Gallery', venue: 'Venue' },
      home: 'Wedding home',
      mainNavigation: 'Main navigation',
      sectionOverline: { schedule: 'Save the date', story: 'Our journey', album: 'Memories', venue: 'Join us' },
      languageSelector: 'Choose a language',
      invitation: { overline: 'A very special day', prompt: 'An invitation for you', open: 'Open invitation', title: 'Wedding Invitation', note: 'Looking forward to celebrating with you on our special day' },
      hero: { eyebrow: 'We are getting married', message: 'We would be honoured to have you share this special day with us.', cta: 'View schedule' },
      scheduleTitle: 'The schedule', scheduleLead: 'A beautiful day with family and friends.',
      events: { engagement: 'Engagement ceremony', ceremony: 'Wedding ceremony' },
      families: { bride: "Bride's family home", groom: "Groom's family home" },
      parents: 'Mr {{father}} and Ms {{mother}}',
      address: '{{hamlet}} Hamlet, {{commune}} Commune, {{province}} Province',
      storyTitle: 'Our story',
      story: 'We are delighted to share these meaningful moments with our family and friends.',
      albumTitle: 'Photo gallery', albumLead: 'The little moments that make up our journey together.',
      venueTitle: 'The venues', venueLead: 'We look forward to welcoming you on our special day.',
      directions: 'Get directions',
      call: 'Call',
      callFamily: 'Call {{family}}',
      gift: { title: 'Wedding gifts', message: 'Your presence and kind wishes mean so much to us.', qrAlt: 'Vietcombank wedding gift QR code' },
      footer: 'Thank you for being part of our day.',
      music: {
        title: 'Wedding music',
        ready: 'Tap or press a key to start the music.',
        playing: 'Music is playing.',
        paused: 'Music is paused.',
        blocked: 'Playback was blocked. Press play to try again.',
        error: 'Could not load the music. Please check the MP3 file.',
        play: 'Play music',
        pause: 'Pause music'
      },
      close: 'Close',
      previous: 'Previous photo',
      next: 'Next photo'
    }
  },
  fr: {
    translation: {
      nav: { schedule: 'Programme', story: 'Notre histoire', album: 'Album', venue: 'Lieu' },
      home: 'Accueil du mariage',
      mainNavigation: 'Navigation principale',
      sectionOverline: { schedule: 'À vos agendas', story: 'Notre parcours', album: 'Souvenirs', venue: 'Célébrez avec nous' },
      languageSelector: 'Choisir une langue',
      invitation: { overline: 'Un jour très spécial', prompt: 'Une invitation pour vous', open: "Ouvrir l’invitation", title: 'Vous êtes invités', note: 'Nous serions heureux de célébrer ce jour spécial avec vous' },
      hero: { eyebrow: 'Nous allons nous marier', message: 'Nous serions honorés que vous partagiez cette journée si spéciale avec nous.', cta: 'Voir le programme' },
      scheduleTitle: 'Le programme', scheduleLead: 'Une belle journée entourés de nos proches.',
      events: { engagement: 'Cérémonie de fiançailles', ceremony: 'Cérémonie de mariage' },
      families: { bride: 'Domicile de la famille de la mariée', groom: 'Domicile de la famille du marié' },
      parents: 'M. {{father}} et Mme {{mother}}',
      address: 'Hameau de {{hamlet}}, commune de {{commune}}, province de {{province}}',
      storyTitle: 'Notre histoire',
      story: 'Nous sommes heureux de partager ces moments précieux avec nos familles et nos amis.',
      albumTitle: 'Album photo', albumLead: 'Les petits instants qui composent notre histoire.',
      venueTitle: 'Les lieux', venueLead: 'Nous serons ravis de vous accueillir pour notre grand jour.',
      directions: 'Itinéraire',
      call: 'Appeler',
      callFamily: 'Appeler : {{family}}',
      gift: { title: 'Cadeaux de mariage', message: 'Votre présence et vos vœux nous comblent de joie.', qrAlt: 'Code QR Vietcombank pour les cadeaux de mariage' },
      footer: 'Merci de partager cette journée avec nous.',
      music: {
        title: 'Musique du mariage',
        ready: 'Touchez l’écran ou appuyez sur une touche pour lancer la musique.',
        playing: 'Musique en cours de lecture.',
        paused: 'Musique en pause.',
        blocked: 'La lecture a été bloquée. Appuyez sur lecture pour réessayer.',
        error: 'Impossible de charger la musique. Veuillez vérifier le fichier MP3.',
        play: 'Lire la musique',
        pause: 'Mettre la musique en pause'
      },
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
i18n.on('languageChanged', (locale) => {
  document.documentElement.lang = locale
})
