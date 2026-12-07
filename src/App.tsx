import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronLeft, ChevronRight, Heart, MapPin, X } from 'lucide-react'

const photos = [
  { file: 'photo-1.svg', vi: 'Khoảnh khắc hôn nhau', en: 'A kiss together', fr: 'Un baiser ensemble' },
  { file: 'photo-2.svg', vi: 'Bên nhau dưới ánh nắng', en: 'Together in the sunlight', fr: 'Ensemble sous le soleil' },
  { file: 'photo-3.svg', vi: 'Chuyến đi của chúng tôi', en: 'A moment from our journey', fr: 'Un moment de notre voyage' },
  { file: 'photo-4.svg', vi: 'Khoảnh khắc tự nhiên', en: 'A candid moment', fr: 'Un moment spontané' },
  { file: 'photo-5.svg', vi: 'Vùng đồng quê yên bình', en: 'Peaceful countryside', fr: 'Campagne paisible' },
  { file: 'photo-6.svg', vi: 'Kỷ niệm trước ngày cưới', en: 'Before our wedding day', fr: 'Avant notre jour de mariage' },
]

const locales = [
  { code: 'vi', label: 'VI' },
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
]

function App() {
  const { t, i18n } = useTranslation()
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null)

  const changeLanguage = (locale: string) => {
    i18n.changeLanguage(locale)
    localStorage.setItem('wedding-locale', locale)
  }

  useEffect(() => {
    document.documentElement.lang = i18n.language
  }, [i18n.language])

  useEffect(() => {
    if (selectedPhoto === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPhoto(null)
      if (event.key === 'ArrowLeft') setSelectedPhoto((selectedPhoto - 1 + photos.length) % photos.length)
      if (event.key === 'ArrowRight') setSelectedPhoto((selectedPhoto + 1) % photos.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedPhoto])

  const photoLabel = (photo: typeof photos[number]) => photo[i18n.language as 'vi' | 'en' | 'fr']

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Wedding home">DT <Heart size={12} fill="currentColor" /> TD</a>
        <nav aria-label="Main navigation">
          <a href="#schedule">{t('nav.schedule')}</a>
          <a href="#story">{t('nav.story')}</a>
          <a href="#album">{t('nav.album')}</a>
        </nav>
        <div className="languages" aria-label="Language selector">
          {locales.map((locale) => (
            <button
              key={locale.code}
              type="button"
              className={i18n.language === locale.code ? 'active' : ''}
              aria-current={i18n.language === locale.code ? 'true' : undefined}
              onClick={() => changeLanguage(locale.code)}
            >
              {locale.label}
            </button>
          ))}
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <img className="hero-photo" src="./images/photo-1.svg" alt={photoLabel(photos[0])} />
          <div className="hero-card">
            <p className="eyebrow">{t('hero.eyebrow')}</p>
            <p className="date">{t('hero.date')}</p>
            <h1><span>{t('hero.titleOne')}</span><em>&</em><span>{t('hero.titleTwo')}</span></h1>
            <p className="hero-message">{t('hero.message')}</p>
            <a className="primary-button" href="#schedule">{t('hero.cta')}</a>
          </div>
        </section>

        <section className="section schedule" id="schedule">
          <div className="section-heading">
            <p className="eyebrow">Save the date</p>
            <h2>{t('scheduleTitle')}</h2>
            <p>{t('scheduleLead')}</p>
          </div>
          <div className="timeline">
            {(['ceremony', 'reception'] as const).map((event, index) => (
              <article className="timeline-item" key={event}>
                <div className="timeline-time"><strong>{index === 0 ? '09:00' : '11:30'}</strong><span>{index === 0 ? 'AM' : 'AM'}</span></div>
                <div className="timeline-marker"><span>{index + 1}</span></div>
                <div className="timeline-content">
                  <p className="event-type">{index === 0 ? '01' : '02'} / {t(`events.${event}.title`)}</p>
                  <h3>{t(`events.${event}.title`)}</h3>
                  <p className="venue-name">{t(`events.${event}.venue`)}</p>
                  <p className="address"><MapPin size={16} /> {t(`events.${event}.address`)}</p>
                  <p className="event-note">{t(`events.${event}.note`)}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section story" id="story">
          <img className="story-photo" src="./images/photo-3.svg" alt={photoLabel(photos[2])} />
          <div className="story-copy">
            <p className="eyebrow">Our journey</p>
            <h2>{t('storyTitle')}</h2>
            <p>{t('story')}</p>
          </div>
        </section>

        <section className="section album" id="album">
          <div className="section-heading">
            <p className="eyebrow">Memories</p>
            <h2>{t('albumTitle')}</h2>
            <p>{t('albumLead')}</p>
          </div>
          <div className="gallery">
            {photos.map((photo, index) => (
              <button type="button" className={`gallery-item item-${index + 1}`} key={photo.file} onClick={() => setSelectedPhoto(index)} aria-label={photoLabel(photo)}>
                <img src={`./images/${photo.file}`} alt={photoLabel(photo)} loading={index > 2 ? 'lazy' : 'eager'} />
              </button>
            ))}
          </div>
        </section>

        <section className="section venue" id="venue">
          <div className="venue-copy">
            <p className="eyebrow">Join us</p>
            <h2>{t('venueTitle')}</h2>
            <p>{t('venueLead')}</p>
            <h3>{t('events.reception.venue')}</h3>
            <p>{t('events.reception.address')}</p>
            <a className="secondary-button" href="https://maps.google.com/" target="_blank" rel="noreferrer">{t('directions')}</a>
          </div>
          <div className="map-card" aria-label="Venue location">
            <div className="map-grid"></div>
            <div className="map-pin"><MapPin size={28} fill="currentColor" /></div>
          </div>
        </section>

        <section className="guest-info">
          <h2>{t('guestTitle')}</h2>
          <div><span>{t('dressCode')}</span><strong>{t('dress')}</strong></div>
          <div><span>{t('contact')}</span><strong>+84 90 123 4567</strong></div>
        </section>
      </main>

      <footer>
        <p>Dương Toàn <Heart size={13} fill="currentColor" /> Thùy Dung</p>
        <span>{t('footer')}</span>
      </footer>

      {selectedPhoto !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={photoLabel(photos[selectedPhoto])} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedPhoto(null) }}>
          <button type="button" className="lightbox-close" onClick={() => setSelectedPhoto(null)} aria-label={t('close')}><X /></button>
          <button type="button" className="lightbox-arrow left" onClick={() => setSelectedPhoto((selectedPhoto - 1 + photos.length) % photos.length)} aria-label={t('previous')}><ChevronLeft /></button>
          <img src={`./images/${photos[selectedPhoto].file}`} alt={photoLabel(photos[selectedPhoto])} />
          <button type="button" className="lightbox-arrow right" onClick={() => setSelectedPhoto((selectedPhoto + 1) % photos.length)} aria-label={t('next')}><ChevronRight /></button>
        </div>
      )}
    </>
  )
}

export default App
